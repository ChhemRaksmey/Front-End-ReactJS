import { Users as UsersIcon } from 'lucide-react';

export default function Users() {
  const users = [
    { name: 'Admin', email: 'admin@example.com', role: 'Admin', status: 'Active' },
    { name: 'John Doe', email: 'john@example.com', role: 'Editor', status: 'Active' },
    { name: 'Jane Smith', email: 'jane@example.com', role: 'Viewer', status: 'Offline' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="text-slate-400 text-sm mt-1">Manage team members</p>
      </div>

      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
        <div className="space-y-3">
          {users.map((u, i) => (
            <div
              key={i}
              className="flex items-center justify-between bg-slate-800/40 border border-slate-700/50 rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                  {u.name[0]}
                </div>
                <div>
                  <p className="text-white font-medium">{u.name}</p>
                  <p className="text-xs text-slate-400">{u.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {u.role}
                </span>
                <span
                  className={`text-xs px-2.5 py-1 rounded-lg border ${
                    u.status === 'Active'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : 'bg-slate-500/10 text-slate-400 border-slate-500/20'
                  }`}
                >
                  {u.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}