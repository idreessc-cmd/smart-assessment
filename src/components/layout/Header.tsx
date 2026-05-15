"use client";
import { Bell, User } from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { toast } from "sonner";

export function Header() {
  const { user } = useAuth();

  const handleNotifications = () => {
    toast.info("لا توجد إشعارات جديدة حالياً");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur-md print-hide">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-slate-800 hidden md:block">
          مرحباً بك، {user?.displayName || 'أستاذ'} 👋
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <button onClick={handleNotifications} className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
        </button>
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1 pr-3">
          <span className="text-sm font-medium text-slate-700">{user?.displayName || 'مستخدم'}</span>
          {user?.photoURL ? (
            <img src={user.photoURL} alt="Profile" className="h-8 w-8 rounded-full border border-slate-200" />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
              <User className="h-4 w-4" />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
