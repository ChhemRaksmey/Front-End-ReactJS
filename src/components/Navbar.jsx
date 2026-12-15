import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNotify } from '../context/NotificationContext';

export default function Navbar({ setMobileOpen, collapsed, setCollapsed }) {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const { notify } = useNotify();

  const [profileOpen, setProfileOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New user registered', time: '2 min ago', read: false },
    { id: 2, title: 'Server backup completed', time: '1 hour ago', read: false },
    { id: 3, title: 'New item added to inventory', time: '3 hours ago', read: true },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const bellRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (bellRef.current && !bellRef.current.contains(e.target)) setBellOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    notify('All notifications marked as read', 'success');
  };

  const clearAll = () => {
    setNotifications([]);
    notify('Notifications cleared', 'info');
  };

  return (
    <header className="dashboard-surface h-16 border-b flex items-center justify-between px-4 sticky top-0 z-30 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? 'Show sidebar' : 'Hide sidebar'}
          className="hidden lg:flex items-center justify-center w-9 h-9 rounded-lg dashboard-raised border text-slate-300 hover:text-white hover:border-slate-600 transition"
        >
          <i className={`fa-solid ${collapsed ? 'fa-bars' : 'fa-bars-staggered'} text-[14px]`} />
        </button>

        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg dashboard-raised border text-slate-300 hover:text-white"
        >
          <i className="fa-solid fa-bars text-[14px]" />
        </button>

        <div className="hidden md:flex items-center gap-2 dashboard-raised border rounded-lg px-3 py-2 w-64">
          <i className="fa-solid fa-magnifying-glass text-slate-500 text-[12px]" />
          <input
            placeholder="Search..."
            className="bg-transparent text-[12px] text-white placeholder-slate-500 outline-none flex-1"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggle}
          className="p-2 rounded-lg dashboard-raised border text-slate-300 hover:text-white hover:border-slate-600 transition"
        >
          <i className={`fa-solid ${dark ? 'fa-sun' : 'fa-moon'} text-[14px]`} />
        </button>

        <div className="relative" ref={bellRef}>
          <button
            onClick={() => setBellOpen(!bellOpen)}
            className="relative p-2 rounded-lg dashboard-raised border text-slate-300 hover:text-white hover:border-slate-600 transition"
          >
            <i className="fa-solid fa-bell text-[14px]" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[15px] h-[15px] px-1 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {bellOpen && (
            <div className="dashboard-surface absolute right-0 mt-2 w-72 border rounded-xl shadow-2xl overflow-hidden z-50">
              <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-slate-800">
                <p className="text-[12px] font-semibold text-white">
                  Notifications {unreadCount > 0 && `(${unreadCount})`}
                </p>
                <div className="flex gap-2">
                  <button onClick={markAllRead} className="text-[10px] text-blue-400 hover:text-blue-300">
                    Read all
                  </button>
                  <button onClick={clearAll} className="text-[10px] text-red-400 hover:text-red-300">
                    Clear
                  </button>
                </div>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="py-6 text-center text-[11px] text-slate-500">No notifications</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        setNotifications((prev) =>
                          prev.map((x) => (x.id === n.id ? { ...x, read: true } : x))
                        );
                        notify(n.title, 'info');
                      }}
                      className={`px-3.5 py-2.5 border-b border-slate-800/60 cursor-pointer hover:bg-slate-800/40 ${
                        !n.read ? 'bg-blue-500/5' : ''
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span className={`mt-1 w-1.5 h-1.5 rounded-full ${n.read ? 'bg-slate-600' : 'bg-blue-500'}`} />
                        <div>
                          <p className={`text-[11.5px] ${n.read ? 'text-slate-400' : 'text-white font-medium'}`}>
                            {n.title}
                          </p>
                          <p className="text-[10px] text-slate-500 mt-0.5">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1 pr-2.5 rounded-lg dashboard-raised border hover:border-slate-600 transition"
          >
            <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center text-white text-[11px] font-bold">
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <span className="text-[12px] text-white hidden sm:block">{user?.username}</span>
          </button>

          {profileOpen && (
            <div className="dashboard-surface absolute right-0 mt-2 w-44 border rounded-xl shadow-2xl overflow-hidden z-50">
              <div className="px-3.5 py-2.5 border-b border-slate-800">
                <p className="text-[12px] font-semibold text-white">{user?.username}</p>
                <p className="text-[10px] text-slate-400">Administrator</p>
              </div>
              <button className="w-full flex items-center gap-2 px-3.5 py-2 text-[12px] text-slate-300 hover:bg-slate-800">
                <i className="fa-solid fa-user text-[12px]" /> Profile
              </button>
              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-3.5 py-2 text-[12px] text-red-400 hover:bg-red-500/10"
              >
                <i className="fa-solid fa-right-from-bracket text-[12px]" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}