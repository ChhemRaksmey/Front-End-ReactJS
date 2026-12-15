import { useState } from "react";
import { useAuth } from "../context/AuthContext";

import { formatDate } from '../utils/format';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [items, setItems] = useState([{ id: 1, name: "First item" }]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  // Search state
  const [search, setSearch] = useState("");

  // Filter logic (custom JS)
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  const addItem = () => {
    if (!input.trim()) return;
    setItems([...items, { id: Date.now(), name: input }]);
    setInput("");
  };

  const saveEdit = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, name: editingText } : item,
      ),
    );
    setEditingId(null);
  };

  const deleteItem = (id) => {
    if (window.confirm("Are you sure you want to delete this?")) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <header style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Welcome, {user.username} 👋</h1>
        <button onClick={logout}>Logout</button>
      </header>

      <div style={{ marginTop: 20 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="New item..."
        />
        <button onClick={addItem}>Add</button>
      </div>

      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredItems.map((item) => (
          <li key={item.id} style={{ marginBottom: 8 }}>
            {editingId === item.id ? (
              <>
                <input
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                />
                <button onClick={() => saveEdit(item.id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {item.name}{" "}
                <button
                  onClick={() => {
                    setEditingId(item.id);
                    setEditingText(item.name);
                  }}
                >
                  Edit
                </button>
                <button onClick={() => deleteItem(item.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
