import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { ChatInterface } from "./components/ChatInterface";

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Toaster />
      <Content />
    </div>
  );
}

function Content() {
  const loggedInUser = useQuery(api.auth.loggedInUser);

  if (loggedInUser === undefined) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black">
        <div className="relative">
          <div className="animate-spin rounded-full h-20 w-20 border-4 border-red-500 border-t-transparent shadow-lg shadow-red-500/50"></div>
          <div className="absolute inset-0 animate-ping rounded-full h-20 w-20 border-4 border-red-300 opacity-20"></div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Authenticated>
        <ChatInterface />
      </Authenticated>
      
      <Unauthenticated>
        <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-black relative overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black to-gray-900/30"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>
          
          <div className="text-center mb-12 animate-fade-in relative z-10">
            <div className="mb-8">
              <h1 className="text-8xl font-black bg-gradient-to-r from-red-500 via-white to-gray-300 bg-clip-text text-transparent mb-4 animate-pulse drop-shadow-2xl">
                BLACK GPT
              </h1>
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="h-3 w-3 bg-red-500 rounded-full animate-bounce shadow-lg shadow-red-500/50"></div>
                <div className="h-3 w-3 bg-red-500 rounded-full animate-bounce shadow-lg shadow-red-500/50" style={{animationDelay: '0.1s'}}></div>
                <div className="h-3 w-3 bg-red-500 rounded-full animate-bounce shadow-lg shadow-red-500/50" style={{animationDelay: '0.2s'}}></div>
              </div>
              <p className="text-3xl text-red-400 mb-4 animate-slide-up font-bold">
                الذكاء الاصطناعي الأسود الجبار 🔥
              </p>
              <p className="text-xl text-gray-300 animate-slide-up font-semibold" style={{animationDelay: '0.2s'}}>
                صُنع بواسطة BLACK - القوة المطلقة
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-5xl">
              <div className="bg-gradient-to-br from-red-900/30 to-black/50 backdrop-blur-xl rounded-3xl p-8 border border-red-500/30 hover:border-red-400/50 transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-red-500/25 group">
                <div className="text-5xl mb-6 group-hover:animate-bounce">⚡</div>
                <h3 className="text-2xl font-black text-white mb-3">سرعة البرق</h3>
                <p className="text-gray-300 font-medium">استجابات فورية تدمر المنافسين</p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-900/30 to-black/50 backdrop-blur-xl rounded-3xl p-8 border border-gray-500/30 hover:border-gray-400/50 transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-gray-500/25 group">
                <div className="text-5xl mb-6 group-hover:animate-bounce">🧠</div>
                <h3 className="text-2xl font-black text-white mb-3">ذكاء أسود</h3>
                <p className="text-gray-300 font-medium">قوة فكرية لا تُقهر</p>
              </div>
              
              <div className="bg-gradient-to-br from-red-900/30 to-black/50 backdrop-blur-xl rounded-3xl p-8 border border-red-500/30 hover:border-red-400/50 transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-red-500/25 group">
                <div className="text-5xl mb-6 group-hover:animate-bounce">👑</div>
                <h3 className="text-2xl font-black text-white mb-3">الهيمنة المطلقة</h3>
                <p className="text-gray-300 font-medium">السيطرة الكاملة على المعرفة</p>
              </div>
            </div>

            <div className="mb-8 p-6 bg-gradient-to-r from-red-900/20 to-black/40 rounded-2xl border border-red-500/20 backdrop-blur-lg">
              <p className="text-red-400 font-bold text-lg mb-2">⚠️ تحذير</p>
              <p className="text-gray-300">هذا الذكاء الاصطناعي قوي جداً - استخدمه بحذر</p>
            </div>
          </div>
          
          <div className="w-full max-w-md animate-slide-up relative z-10" style={{animationDelay: '0.4s'}}>
            <SignInForm />
          </div>
        </div>
      </Unauthenticated>
    </>
  );
}
