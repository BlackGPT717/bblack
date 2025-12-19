import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  conversations: defineTable({
    userId: v.id("users"),
    title: v.string(),
    lastMessageAt: v.number(),
    shareId: v.optional(v.string()), // معرف فريد للمشاركة
    isShared: v.optional(v.boolean()), // هل المحادثة مشاركة أم لا
  })
    .index("by_user", ["userId"])
    .index("by_share_id", ["shareId"]),
  
  messages: defineTable({
    conversationId: v.id("conversations"),
    content: v.string(),
    role: v.union(v.literal("user"), v.literal("assistant")),
    timestamp: v.number(),
  }).index("by_conversation", ["conversationId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
