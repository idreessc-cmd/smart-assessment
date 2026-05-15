"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, Library, Settings, LogOut, PlusCircle, Camera, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/components/providers/AuthProvider';
import { useEffect } from 'react';

export function Sidebar({ isOpen = true, setIsOpen }: { isOpen?: boolean; setIsOpen?: (val: boolean) => void }) {
  const pathname = usePathname();
  const { logout } = useAuth();

  // Close sidebar on path change (for mobile navigation)
  useEffect(() => {
    if (setIsOpen) setIsOpen(false);
  }, [pathname, setIsOpen]);

  const links = [
    { name: 'لوحة التحكم', href: '/dashboard', icon: LayoutDashboard },
    { name: 'هندسة تقييم', href: '/create', icon: PlusCircle },
    { name: 'التقييمات المحفوظة', href: '/exams', icon: FileText },
    { name: 'بنك المهارات والأسئلة', href: '/bank', icon: Library },
    { name: 'أداة الاستخراج (OCR)', href: '/ocr', icon: Camera },
    { name: 'الإعدادات', href: '/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen && setIsOpen(false)}
        />
      )}

      <aside 
        className={cn(
          "fixed right-0 top-0 z-50 h-screen w-64 border-l border-slate-200 bg-white transition-transform duration-300 ease-in-out lg:translate-x-0 print-hide",
          isOpen ? "translate-x-0 shadow-2xl" : "translate-x-full"
        )}
      >
        <div className="flex h-full flex-col overflow-y-auto px-4 py-6">
          <div className="flex items-center justify-between lg:justify-center mb-10">
            <Link href="/dashboard" className="flex flex-col items-center justify-center gap-2 px-2 w-full">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-primary-600 text-white shadow-md">
                  <LayoutDashboard className="h-5 w-5" />
                </div>
                <span className="text-xl font-bold text-slate-800 tracking-tight">هندسة التقييمات</span>
              </div>
              <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-200 uppercase tracking-wider self-center">
                نسخة تجريبية Beta
              </span>
            </Link>
            
            {/* Close button for mobile */}
            {setIsOpen && (
              <button 
                onClick={() => setIsOpen(false)}
                className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg absolute left-4 top-6"
              >
                <X className="h-6 w-6" />
              </button>
            )}
          </div>
          
          <ul className="space-y-2 font-medium">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900",
                      isActive && "bg-indigo-50 text-indigo-700 font-semibold"
                    )}
                  >
                    <Icon className={cn("h-5 w-5", isActive ? "text-indigo-600" : "text-slate-400")} />
                    <span>{link.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto">
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 transition-colors hover:bg-rose-50 hover:text-rose-600"
            >
              <LogOut className="h-5 w-5 text-slate-400" />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
