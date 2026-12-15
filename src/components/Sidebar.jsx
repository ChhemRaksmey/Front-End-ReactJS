import SidebarItem from './SidebarItem';
import {
  LayoutDashboard,
  ChartNoAxesCombined,
  PanelsTopLeft,
  Settings,
  Sparkles,
} from 'lucide-react';

const MENU = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    children: [
      { label: 'Overview', path: '/dashboard' },
      { label: 'Consumer Enquiry', path: '/dashboard/consumer-enquiry' },
      { label: 'Items (CRUD)', path: '/dashboard/items' },
      { label: 'Users', path: '/dashboard/users' },
    ],
  },
  {
    label: 'Analytics',
    icon: ChartNoAxesCombined,
    children: [
      { label: 'Reports', path: '/dashboard/analytics' },
    ],
  },
  {
    label: 'UI Components',
    icon: PanelsTopLeft,
    path: '/dashboard/components',
  },
  {
    label: 'Settings',
    icon: Settings,
    path: '/dashboard/settings',
  },
];

export default function Sidebar({ collapsed, mobileOpen, setMobileOpen }) {
  return (
    <>
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-slate-950/65 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-50 h-screen
          dashboard-surface border-r
          flex flex-col transition-[width,transform] duration-300 ease-in-out overflow-hidden shrink-0
          ${mobileOpen ? 'translate-x-0 w-60' : '-translate-x-full lg:translate-x-0'}
          ${collapsed ? 'lg:w-[76px]' : 'lg:w-60'}
        `}
      >
        <div
          className={`h-16 flex items-center border-b border-slate-800/80 shrink-0 ${
            collapsed ? 'lg:justify-center lg:px-0 px-4' : 'px-4 gap-3'
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-950/30 shrink-0">
            <Sparkles size={19} strokeWidth={2.2} />
          </div>
          <div className={`${collapsed ? 'lg:hidden' : ''} min-w-0`}>
            <p className="font-semibold text-[15px] text-white tracking-tight">
              CoolAdmin
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">Workspace</p>
          </div>
        </div>

        <nav
          className={`flex-1 py-4 flex flex-col gap-1 overflow-y-auto overflow-x-hidden ${
            collapsed ? 'lg:px-3 px-3' : 'px-3'
          }`}
        >
          {!collapsed && (
            <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Navigation
            </p>
          )}
          {MENU.map((item) => (
            <SidebarItem
              key={item.label}
              item={item}
              collapsed={collapsed}
              onNavigate={() => setMobileOpen(false)}
            />
          ))}
        </nav>
      </aside>
    </>
  );
}