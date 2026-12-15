import { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const notify = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3500);
  }, []);

  const remove = (id) =>
    setNotifications((prev) => prev.filter((n) => n.id !== id));

  const icons = {
    success: <CheckCircle2 size={15} className="text-emerald-400" />,
    info: <Info size={15} className="text-blue-400" />,
    error: <AlertCircle size={15} className="text-red-400" />,
  };

  const colors = {
    success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200',
    info: 'border-blue-500/30 bg-blue-500/10 text-blue-200',
    error: 'border-red-500/30 bg-red-500/10 text-red-200',
  };

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}

      {/* Toast Container */}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-72">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border backdrop-blur-md shadow-xl text-xs font-medium animate-slide-in ${
              colors[n.type]
            }`}
          >
            {icons[n.type]}
            <span className="flex-1">{n.message}</span>
            <button onClick={() => remove(n.id)} className="opacity-70 hover:opacity-100">
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

export const useNotify = () => useContext(NotificationContext);