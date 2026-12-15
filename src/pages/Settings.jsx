import { Save } from 'lucide-react';

export default function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-slate-400 text-sm mt-1">Manage your account</p>
      </div>

      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 max-w-2xl">
        <h3 className="font-semibold mb-4">Profile</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">
              Display Name
            </label>
            <input
              type="text"
              defaultValue="admin"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-800/60 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Email</label>
            <input
              type="email"
              defaultValue="admin@example.com"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-800/60 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl transition">
            <Save size={16} /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}