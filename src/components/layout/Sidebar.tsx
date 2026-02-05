import { cn } from '@/lib/utils';
import { NAV_ITEMS } from '@/features/dashboard/data/mockData';
import { Link, useLocation } from 'react-router-dom';

export function Sidebar({ className, onItemClick }: { className?: string; onItemClick?: () => void }) {
  const location = useLocation();

  return (
    <aside className={cn("w-64 bg-[#1e293b] text-white flex flex-col", className)}>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-red-600 rounded-md flex items-center justify-center font-bold">T</div>
          <span className="text-xl font-bold tracking-tight">TAHWUL</span>
        </div>

        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            // Determine active state: exact match for root, startsWith for others
            const isActive = item.href === '/' 
              ? location.pathname === '/' 
              : location.pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                to={item.href}
                onClick={onItemClick}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[#334155] text-white"
                    : "text-slate-400 hover:bg-[#334155]/50 hover:text-white"
                )}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
