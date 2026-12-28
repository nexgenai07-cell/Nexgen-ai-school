/**
 * Sidebar view.
 */

import { useCallback } from 'react';
import { NavLink } from 'react-router-dom';
import { GraduationCap, LogOut } from 'lucide-react';

/**
 * Renders the sidebar component.
 */
const Sidebar = ({ 
  title = "Smart School", 
  subtitle = "Admin Panel", 
  items = [], 
  onLogout,
  onCloseMobile // Add this prop for mobile close
}) => {
  const handleItemClick = useCallback(() => {
    onCloseMobile?.();
  }, [onCloseMobile]);

  if (!items || items.length === 0) {
    return (
      <div className="flex h-full flex-col bg-gradient-to-b from-[#111827] via-[#0f172a] to-[#080d16] text-white w-64 border-r border-white/5 shadow-2xl">
        <div className="flex items-center border-b border-white/5 px-4 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-lg bg-blue-500/20">
              <GraduationCap size={20} className="text-blue-500" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold tracking-tight text-white leading-tight truncate">
                {title}
              </p>
              <p className="text-[11px] text-white/40 font-medium leading-tight mt-0.5 truncate">
                {subtitle}
              </p>
            </div>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center p-4">
          <p className="text-white/40 text-sm text-center">No menu items available</p>
        </div>
        <div className="px-2.5 pb-4 pt-2 border-t border-white/5">
          <button
            onClick={onLogout}
            className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-white/40 hover:bg-rose-500/10 hover:text-rose-500 transition-all duration-200"
          >
            <LogOut size={17} className="shrink-0" />
            <span className="text-sm font-medium leading-none">Logout</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      

      <div className="flex h-screen w-64 flex-col border-r border-white/5 bg-gradient-to-b from-[#111827] via-[#0f172a] to-[#080d16] text-white sm:w-72 lg:w-64">
        {/* Header*/}
        <div className="flex items-center border-b border-white/5 px-4 py-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-lg bg-blue-500/20">
              <GraduationCap size={20} className="text-blue-500" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold tracking-tight text-white leading-tight truncate">
                {title}
              </p>
              <p className="text-[11px] text-white/40 font-medium leading-tight mt-0.5 truncate">
                {subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation*/}
        <nav className="sidebar-scroll flex-1 overflow-y-auto px-2.5 py-3">
          <ul className="space-y-0.5 sm:space-y-1">
            {items.map((item, idx) => {
              if (item.type === "divider") {
                return (
                  <li key={`divider-${idx}`} className="px-3 pt-3 sm:pt-4 pb-1.5 first:pt-1">
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-white/25">
                      {item.label}
                    </span>
                  </li>
                );
              }

              const Icon = item.icon;

              return (
                <li key={item.path || item.label}>
                  <NavLink
                    to={item.path}
                    onClick={handleItemClick}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-2.5 sm:gap-3 rounded-xl px-2.5 sm:px-3 py-2 sm:py-2.5 transition-all duration-200 text-xs sm:text-sm ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'text-white/50 hover:text-white/90 hover:bg-white/5'
                      }`
                    }
                  >
                    <Icon size={15} className="sm:w-[17px] sm:h-[17px] shrink-0" />
                    <span className="font-medium leading-none truncate">
                      {item.label}
                    </span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Logout*/}
        <div className="px-2.5 pb-3 sm:pb-4 pt-2 border-t border-white/5 shrink-0">
          <button
            onClick={onLogout}
            className="group flex w-full items-center gap-2.5 sm:gap-3 rounded-xl px-2.5 sm:px-3 py-2 sm:py-2.5 text-white/40 hover:bg-rose-500/10 hover:text-rose-500 transition-all duration-200"
          >
            <LogOut size={15} className="sm:w-[17px] sm:h-[17px] shrink-0" />
            <span className="text-xs sm:text-sm font-medium leading-none">Logout</span>
          </button>
        </div>
      </div>

    </>
  );
};

export default Sidebar;