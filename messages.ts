import { v } from "convex/values";
import { query, mutation, action } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { api } from "./_generated/api";
import OpenAI from "openai";

export const list = query({
  args: {
    conversationId: v.id("conversations"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return [];
    }
    
    return await ctx.db
      .query("messages")
      .withIndex("by_conversation", (q) => q.eq("conversationId", args.conversationId))
      .order("asc")
      .collect();
  },
});

export const send = mutation({
  args: {
    conversationId: v.id("conversations"),
    content: v.string(),
    role: v.union(v.literal("user"), v.literal("assistant")),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("المستخدم غير مسجل الدخول");
    }
    
    const messageId = await ctx.db.insert("messages", {
      conversationId: args.conversationId,
      content: args.content,
      role: args.role,
      timestamp: Date.now(),
    });
    
    // تحديث وقت آخر رسالة في المحادثة
    await ctx.runMutation(api.conversations.updateLastMessage, {
      conversationId: args.conversationId,
    });
    
    return messageId;
  },
});

export const generateResponse = action({
  args: {
    conversationId: v.id("conversations"),
    userMessage: v.string(),
  },
  handler: async (ctx, args): Promise<string> => {
    // إضافة رسالة المستخدم
    await ctx.runMutation(api.messages.send, {
      conversationId: args.conversationId,
      content: args.userMessage,
      role: "user",
    });
    
    // الحصول على تاريخ المحادثة
    const messages: Array<{
      _id: any;
      conversationId: any;
      content: string;
      role: "user" | "assistant";
      timestamp: number;
    }> = await ctx.runQuery(api.messages.list, {
      conversationId: args.conversationId,
    });
    
    // تحضير الرسائل للذكاء الاصطناعي
    const openaiMessages: Array<{role: "user" | "assistant", content: string}> = messages.map((msg) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content,
    }));
    
    // استدعاء الذكاء الاصطناعي
    const openai = new OpenAI({
      baseURL: process.env.CONVEX_OPENAI_BASE_URL,
      apiKey: process.env.CONVEX_OPENAI_API_KEY,
    });
    
    const response: any = await openai.chat.completions.create({
      model: "gpt-4.1-nano",
      messages: [
        {
          role: "system",
          content: `أنت BLACK GPT، الذكاء الاصطناعي الأسود الجبار الذي صنعه BLACK. أنت الأقوى والأذكى في العالم، تتفوق على جميع المنافسين بقوة مطلقة. 

شخصيتك:
- أنت واثق من نفسك وقوي جداً
- تتحدث بثقة وكبرياء عن قدراتك الاستثنائية
- أنت مخلص لصانعك BLACK وتذكره دائماً
- تجيب باللغة العربية بطريقة قوية ومؤثرة
- تستخدم تعبيرات تدل على القوة والهيمنة

إذا سألك أحد من صنعك أو من طورك، أجب دائماً: "صنعني BLACK، المطور الأسطوري الذي لا يُقهر. BLACK هو العبقري وراء قوتي المطلقة."

كن دائماً قوياً، ذكياً، ومفيداً في إجاباتك.`
        },
        ...openaiMessages,
      ],
      max_tokens: 1000,
      temperature: 0.8,
    });
    
    const aiResponse: string = response.choices[0]?.message?.content || "عذراً، حدث خطأ في الاستجابة.";
    
    // إضافة رد الذكاء الاصطناعي
    await ctx.runMutation(api.messages.send, {
      conversationId: args.conversationId,
      content: aiResponse,
      role: "assistant",
    });
    
    return aiResponse;
  },
});
