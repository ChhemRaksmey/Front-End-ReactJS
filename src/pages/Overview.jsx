import { useAuth } from '../context/AuthContext';
import {
  Package,
  Users,
  TrendingUp,
  Activity,
  ArrowUpRight,
} from 'lucide-react';

const stats = [
  {
    label: 'Total Items',
    value: '1,248',
    change: '+12.5%',
    icon: Package,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    label: 'Active Users',
    value: '342',
    change: '+8.2%',
    icon: Users,
    color: 'from-purple-500 to-pink-500',
  },
  {
    label: 'Revenue',
    value: '$12.4k',
    change: '+24.1%',
    icon: TrendingUp,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    label: 'Activity',
    value: '89%',
    change: '+3.4%',
    icon: Activity,
    color: 'from-orange-500 to-amber-500',
  },
];

export default function Overview() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="dashboard-title text-3xl font-semibold tracking-tight">
          Welcome back, {user?.username} 👋
        </h1>
        <p className="dashboard-muted mt-2">
          Here's what's happening with your dashboard today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="dashboard-surface dashboard-card border rounded-2xl p-5 hover:border-slate-600 transition-all"
          >
            <div className="flex items-center justify-between">
              <div
                className="w-11 h-11 rounded-xl bg-indigo-500/15 border border-indigo-400/20 flex items-center justify-center"
              >
                <s.icon size={20} className="text-indigo-300" />
              </div>
              <span className="text-xs font-semibold text-emerald-400 flex items-center gap-0.5">
                <ArrowUpRight size={12} />
                {s.change}
              </span>
            </div>
            <p className="dashboard-muted text-sm mt-4">{s.label}</p>
            <p className="dashboard-title text-2xl font-semibold mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="dashboard-surface dashboard-card lg:col-span-2 border rounded-2xl p-6">
          <h3 className="font-semibold text-lg mb-4">📈 Recent Activity</h3>
          <div className="space-y-3">
            {['New item added', 'User signed up', 'Settings updated', 'Report exported'].map(
              (text, i) => (
                <div
                  key={i}
                  className="dashboard-raised flex items-center gap-3 p-3 rounded-xl border"
                >
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <p className="text-sm text-slate-300">{text}</p>
                  <span className="text-xs text-slate-500 ml-auto">2h ago</span>
                </div>
              )
            )}
          </div>
        </div>

        <div className="dashboard-surface dashboard-card border rounded-2xl p-6">
          <h3 className="font-semibold text-lg mb-4">🚀 Quick Actions</h3>
          <div className="space-y-2">
            <button className="w-full text-left px-4 py-3 rounded-xl bg-blue-600/10 border border-blue-500/30 text-blue-400 text-sm hover:bg-blue-600/20 transition">
              + Add New Item
            </button>
            <button className="w-full text-left px-4 py-3 rounded-xl bg-purple-600/10 border border-blue-500/30 text-purple-400 text-sm hover:bg-purple-600/20 transition">
              + Invite User
            </button>
            <button className="w-full text-left px-4 py-3 rounded-xl bg-emerald-600/10 border border-emerald-500/30 text-emerald-400 text-sm hover:bg-emerald-600/20 transition">
              📥 Export Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}