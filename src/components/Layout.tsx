import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, PlusCircle, List, Calculator } from 'lucide-react';
import { cn } from '../lib/utils';

export function Layout() {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/add', icon: PlusCircle, label: 'Add' },
    { path: '/records', icon: List, label: 'Records' },
    { path: '/payment', icon: Calculator, label: 'Payment' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-200">
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-5 shadow-lg shadow-blue-500/20 sticky top-0 z-50 rounded-b-3xl">
        <h1 className="text-2xl font-bold text-center tracking-tight">Milk Collector</h1>
      </header>

      <main className="flex-1 p-4 pb-24 max-w-md mx-auto w-full">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 w-full bg-white/90 backdrop-blur-md border-t border-slate-200 shadow-[0_-8px_30px_rgb(0,0,0,0.04)] pb-safe z-50">
        <div className="flex justify-around items-center h-16 max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-300",
                  isActive ? "text-blue-600 scale-110" : "text-slate-400 hover:text-blue-500 hover:scale-105"
                )}
              >
                <Icon size={24} className={cn(isActive && "drop-shadow-md")} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-semibold tracking-wide">{item.label}</span>
              </Link>
            );
          })}
        </div>
        <p className="text-[10px] text-center text-slate-400 pb-2 pt-1 font-medium tracking-wide">Developed By Muhammad Tayyab</p>
      </nav>
    </div>
  );
}
