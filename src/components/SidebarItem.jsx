import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

export default function SidebarItem({ item, collapsed, onNavigate }) {
  const { label, icon: Icon, path, children } = item;
  const location = useLocation();

  const hasChildren = children && children.length > 0;

  // Exact match for /dashboard (Overview), prefix match for sub-routes
  const isChildActive = hasChildren
    ? children.some((c) =>
        c.path === '/dashboard'
          ? location.pathname === '/dashboard'
          : location.pathname === c.path ||
            location.pathname.startsWith(c.path + '/')
      )
    : false;

  const isLinkActive = path
    ? path === '/dashboard'
      ? location.pathname === '/dashboard'
      : location.pathname.startsWith(path)
    : false;

  const [open, setOpen] = useState(isChildActive);

  useEffect(() => {
    if (isChildActive) setOpen(true);
  }, [isChildActive]);

  /* ---------- Parent with submenu ---------- */
  if (hasChildren) {
    return (
      <div className="mb-0.5">
        <button
          onClick={() => setOpen(!open)}
          title={collapsed ? label : ''}
          className={`relative w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium transition-all ${
            isChildActive
              ? 'bg-indigo-500/10 text-indigo-300'
              : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
          } ${collapsed ? 'lg:justify-center lg:px-2' : ''}`}
        >
          {isChildActive && (
            <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] bg-indigo-400 rounded-r" />
          )}

          <span className="flex items-center gap-2.5">
            <Icon size={17} className="shrink-0" />
            {!collapsed && <span>{label}</span>}
          </span>

          {!collapsed && (
            <ChevronDown
              size={14}
              className={`text-slate-500 transition-transform duration-200 ${
                open ? 'rotate-180' : ''
              }`}
            />
          )}
        </button>

        {open && !collapsed && (
          <div className="relative mt-1 ml-4 pl-3 border-l border-slate-800 flex flex-col gap-0.5">
            {children.map((child) => (
              <NavLink
                key={child.path}
                to={child.path}
                end={child.path === '/dashboard'}   // 👈 KEY FIX
                onClick={onNavigate}
                className={({ isActive }) =>
                  `relative flex items-center gap-2 px-3 py-2 rounded-lg text-[12.5px] transition-colors ${
                    isActive
                      ? 'bg-indigo-500/15 text-indigo-200 font-medium'
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute -left-[13px] top-1.5 bottom-1.5 w-[2px] bg-indigo-400" />
                    )}
                    {child.label}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* ---------- Single link ---------- */
  return (
    <NavLink
      to={path}
      end={path === '/dashboard' || path === '/'}
      onClick={onNavigate}
      title={collapsed ? label : ''}
      className={({ isActive }) =>
        `relative flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium transition-all mb-0.5 ${
          isActive
            ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
            : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
        } ${collapsed ? 'lg:justify-center lg:px-2' : ''}`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] bg-indigo-300 rounded-r" />
          )}
          <Icon size={17} className="shrink-0" />
          {!collapsed && <span>{label}</span>}
        </>
      )}
    </NavLink>
  );
}