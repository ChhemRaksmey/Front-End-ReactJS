import { BarChart3 } from 'lucide-react';

export default function Analytics() {
  const bars = [40, 70, 55, 90, 65, 80, 45];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics Reports</h1>
        <p className="text-slate-400 text-sm mt-1">Weekly performance</p>
      </div>

      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="text-blue-400" size={20} />
          <h3 className="font-semibold">Weekly Traffic</h3>
        </div>

        <div className="flex items-end gap-4 h-64">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div
                className="w-full rounded-t-xl bg-gradient-to-t from-blue-600 to-purple-500 transition-all hover:opacity-80"
                style={{ height: `${h}%` }}
              ></div>
              <span className="text-xs text-slate-400">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}