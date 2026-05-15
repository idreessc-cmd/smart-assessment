"use client";
import { Bell, User, Menu } from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { toast } from "sonner";

export function Header({ toggleSidebar }: { toggleSidebar?: () => void }) {
  const { user } = useAuth();

  const handleNotifications = () => {
    toast.info("لا توجد إشعارات جديدة حالياً");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-4 sm:px-6 backdrop-blur-md print-hide">
      <div className="flex items-center gap-3 sm:gap-4">
        {toggleSidebar && (
          <button 
            onClick={toggleSidebar} 
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <Menu className="h-6 w-6" />
          </button>
        )}
        <h1 className="text-lg sm:text-xl font-bold text-slate-800">
          مرحباً بك، {user?.displayName?.split(' ')[0] || 'أستاذ'} 👋
        </h1>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <button onClick={handleNotifications} className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition">
          <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
          <span className="absolute right-1.5 top-1.5 sm:right-2 sm:top-2 h-2 w-2 rounded-full bg-red-500"></span>
        </button>
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1 pr-2 sm:pr-3">
          <span className="text-xs sm:text-sm font-medium text-slate-700 hidden sm:inline-block">{user?.displayName || 'مستخدم'}</span>
          {user?.photoURL ? (
            <img src={user.photoURL} alt="Profile" className="h-7 w-7 sm:h-8 sm:w-8 rounded-full border border-slate-200" />
          ) : (
            <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
              <User className="h-3 w-3 sm:h-4 sm:w-4" />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
