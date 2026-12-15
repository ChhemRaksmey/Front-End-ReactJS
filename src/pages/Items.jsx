import { useState } from 'react';
import { Plus, Pencil, Trash2, Check, X, Package } from 'lucide-react';

export default function Items() {
  const [items, setItems] = useState([
    { id: 1, name: 'First item' },
    { id: 2, name: 'Second item' },
  ]);
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const addItem = () => {
    if (!input.trim()) return;
    setItems([...items, { id: Date.now(), name: input }]);
    setInput('');
  };

  const saveEdit = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, name: editingText } : item
      )
    );
    setEditingId(null);
  };

  const deleteItem = (id) => {
    if (window.confirm('Delete this item?')) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Items</h1>
          <p className="text-slate-400 text-sm mt-1">
            Manage your items with full CRUD
          </p>
        </div>
      </div>

      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
        {/* Add */}
        <div className="flex gap-3 mb-6">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter new item..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800/60 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addItem}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 rounded-xl transition"
          >
            <Plus size={18} /> Add
          </button>
        </div>

        {/* List */}
        {items.length === 0 ? (
          <div className="text-center py-12">
            <Package size={40} className="mx-auto text-slate-600" />
            <p className="text-slate-500 mt-3">No items yet. Add one above!</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {items.map((item) => (
              <li
                key={item.id}
                className="group flex items-center justify-between bg-slate-800/40 border border-slate-700/50 rounded-xl px-4 py-3 hover:border-slate-600 transition"
              >
                {editingId === item.id ? (
                  <>
                    <input
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      className="flex-1 mr-3 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => saveEdit(item.id)}
                        className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white"
                      >
                        <Check size={16} />
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="p-2 rounded-lg bg-slate-600 hover:bg-slate-500 text-white"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="text-slate-200 font-medium">
                      {item.name}
                    </span>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                      <button
                        onClick={() => {
                          setEditingId(item.id);
                          setEditingText(item.name);
                        }}
                        className="p-2 rounded-lg bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}