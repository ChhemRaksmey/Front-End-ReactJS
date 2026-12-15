import { useState, useRef, useEffect } from 'react';
import { useNotify } from '../context/NotificationContext';
import {
  Upload,
  X,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  Loader2,
  Calendar,
  Clock,
  Save,
  Trash2,
  Plus,
  FileText,
  Image as ImageIcon,
  AlertCircle,
  Info,
  CheckCircle2,
} from 'lucide-react';

/* ---------- 1. Searchable Single Select ---------- */
function SearchSelect({ label, options, value, onChange, placeholder = 'Select...' }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    const h = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const filtered = options.filter((o) =>
    o.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative" ref={ref}>
      <label className="block text-[12px] text-slate-400 mb-1">{label}</label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-800/60 border border-slate-700 text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <span className={value ? 'text-white' : 'text-slate-500'}>
          {value || placeholder}
        </span>
        <ChevronDown
          size={14}
          className={`text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute z-30 mt-1.5 w-full bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden">
          <div className="p-1.5 border-b border-slate-700">
            <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700">
              <Search size={13} className="text-slate-500" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="bg-transparent text-[12px] text-white placeholder-slate-500 outline-none flex-1"
              />
            </div>
          </div>
          <div className="max-h-44 overflow-y-auto p-1">
            {filtered.length === 0 ? (
              <p className="text-[11px] text-slate-500 px-3 py-2">No results</p>
            ) : (
              filtered.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                    setQuery('');
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[12px] text-left transition ${
                    value === opt ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {opt}
                  {value === opt && <Check size={12} />}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- 2. Multi Select (Tag Box Style) ---------- */
function MultiSelectTags({ label, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const h = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const available = options.filter((o) => !value.includes(o));

  const add = (opt) => {
    onChange([...value, opt]);
    setOpen(false);
  };
  const remove = (opt) => onChange(value.filter((v) => v !== opt));

  return (
    <div className="relative" ref={ref}>
      <label className="block text-[12px] text-slate-400 mb-1">{label}</label>

      <div
        onClick={() => setOpen(!open)}
        className="flex flex-wrap gap-1.5 p-1.5 rounded-lg bg-slate-800/60 border border-slate-700 min-h-[38px] cursor-pointer focus-within:ring-2 focus-within:ring-blue-500"
      >
        {value.map((v) => (
          <span
            key={v}
            className="flex items-center gap-1 text-[11px] px-2 py-1 rounded-md bg-blue-500/15 text-blue-300 border border-blue-500/30"
          >
            {v}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                remove(v);
              }}
              className="hover:text-white"
            >
              <X size={11} />
            </button>
          </span>
        ))}
        {value.length === 0 && (
          <span className="text-[12px] text-slate-500 px-1 py-0.5">Select options...</span>
        )}
      </div>

      {open && (
        <div className="absolute z-30 mt-1.5 w-full bg-slate-800 border border-slate-700 rounded-xl shadow-2xl max-h-44 overflow-y-auto p-1">
          {available.length === 0 ? (
            <p className="text-[11px] text-slate-500 px-2.5 py-2">All selected</p>
          ) : (
            available.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => add(opt)}
                className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[12px] text-left text-slate-300 hover:bg-slate-700"
              >
                {opt}
                <Plus size={12} className="text-slate-500" />
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

/* ---------- 3. Calendar Date Picker ---------- */
function DatePicker({ label, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(value ? new Date(value) : new Date());
  const ref = useRef(null);

  useEffect(() => {
    const h = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const firstDay = new Date(view.getFullYear(), view.getMonth(), 1).getDay();
  const monthName = view.toLocaleString('default', { month: 'long', year: 'numeric' });

  const pick = (day) => {
    const d = new Date(view.getFullYear(), view.getMonth(), day);
    onChange(d.toISOString().split('T')[0]);
    setOpen(false);
  };

  const changeMonth = (delta) =>
    setView(new Date(view.getFullYear(), view.getMonth() + delta, 1));

  return (
    <div className="relative" ref={ref}>
      <label className="block text-[12px] text-slate-400 mb-1">
        <Calendar size={12} className="inline mr-1" /> {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-800/60 border border-slate-700 text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <span className={value ? 'text-white' : 'text-slate-500'}>
          {value || 'Pick a date'}
        </span>
        <Calendar size={14} className="text-slate-400" />
      </button>

      {open && (
        <div className="absolute z-30 mt-1.5 w-64 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-3">
          <div className="flex items-center justify-between mb-2">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              className="p-1 rounded-lg hover:bg-slate-700 text-slate-400"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="text-[12px] font-semibold text-white">{monthName}</span>
            <button
              type="button"
              onClick={() => changeMonth(1)}
              className="p-1 rounded-lg hover:bg-slate-700 text-slate-400"
            >
              <ChevronRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-slate-500 mb-1">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const iso = new Date(view.getFullYear(), view.getMonth(), day)
                .toISOString()
                .split('T')[0];
              const isSelected = value === iso;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => pick(day)}
                  className={`text-[11px] h-7 rounded-lg transition ${
                    isSelected
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- 4. Time Picker ---------- */
function TimePicker({ label, value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const h = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const [hour, minute] = value ? value.split(':') : ['', ''];

  const setTime = (h, m) => {
    onChange(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
  };

  return (
    <div className="relative" ref={ref}>
      <label className="block text-[12px] text-slate-400 mb-1">
        <Clock size={12} className="inline mr-1" /> {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-800/60 border border-slate-700 text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <span className={value ? 'text-white' : 'text-slate-500'}>
          {value || 'Pick time'}
        </span>
        <Clock size={14} className="text-slate-400" />
      </button>

      {open && (
        <div className="absolute z-30 mt-1.5 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-[10px] text-slate-500 mb-1 text-center">Hour</p>
              <div className="grid grid-cols-4 gap-1 max-h-40 overflow-y-auto">
                {Array.from({ length: 24 }).map((_, h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setTime(h, minute || 0)}
                    className={`text-[11px] h-6 rounded-md ${
                      Number(hour) === h
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {String(h).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 mb-1 text-center">Min</p>
              <div className="grid grid-cols-4 gap-1 max-h-40 overflow-y-auto">
                {Array.from({ length: 60 }).map((_, m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setTime(hour || 0, m)}
                    className={`text-[11px] h-6 rounded-md ${
                      Number(minute) === m
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {String(m).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Main Page ---------- */
export default function ComponentsDemo() {
  const { notify } = useNotify();

  const [text, setText] = useState('');
  const [number, setNumber] = useState(0);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [singleSelect, setSingleSelect] = useState('');
  const [multiSelect, setMultiSelect] = useState([]);
  const [tags, setTags] = useState(['React', 'Tailwind']);
  const [tagInput, setTagInput] = useState('');
  const [switchOn, setSwitchOn] = useState(true);
  const [radio, setRadio] = useState('option1');
  const [checkbox, setCheckbox] = useState(false);
  const [files, setFiles] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState(0);
  const [activeTab, setActiveTab] = useState('details');

  const fileInputRef = useRef(null);

  const addTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleFiles = (fileList) => {
    const arr = Array.from(fileList).map((f) => ({
      name: f.name,
      size: (f.size / 1024).toFixed(1) + ' KB',
      type: f.type,
      id: Date.now() + Math.random(),
    }));
    setFiles((prev) => [...prev, ...arr]);
    notify(`${arr.length} file(s) added`, 'success');
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files?.length) handleFiles(e.dataTransfer.files);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      notify('Form submitted successfully! ✅', 'success');
    }, 1500);
  };

  const inputCls =
    'w-full px-3 py-2 rounded-lg bg-slate-800/60 border border-slate-700 text-white placeholder-slate-500 text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500';
  const labelCls = 'block text-[12px] text-slate-400 mb-1';

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">UI Components Playground</h1>
          <p className="text-slate-400 text-[12px] mt-0.5">
            All inputs & components in one place
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => notify('This is an info message', 'info')}
            className="text-[11px] px-2.5 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-300 hover:bg-blue-500/20"
          >
            Info
          </button>
          <button
            onClick={() => notify('Saved successfully!', 'success')}
            className="text-[11px] px-2.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20"
          >
            Success
          </button>
          <button
            onClick={() => notify('Something went wrong!', 'error')}
            className="text-[11px] px-2.5 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20"
          >
            Error
          </button>
        </div>
      </div>

      {/* Tabs Card */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="flex border-b border-slate-800">
          {[
            { id: 'details', label: 'Form Inputs' },
            { id: 'components', label: 'Components' },
            { id: 'table', label: 'Table' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-[12px] font-medium transition border-b-2 ${
                activeTab === tab.id
                  ? 'border-blue-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-5">
          {/* TAB 1 */}
          {activeTab === 'details' && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Text Input</label>
                  <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter text..."
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>Number Input</label>
                  <input
                    type="number"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    className={inputCls}
                  />
                </div>

                <DatePicker label="Date Picker" value={date} onChange={setDate} />
                <TimePicker label="Time Picker" value={time} onChange={setTime} />

                <SearchSelect
                  label="Single Select (searchable)"
                  options={['Cambodia', 'Thailand', 'Vietnam', 'Singapore', 'Malaysia', 'Japan']}
                  value={singleSelect}
                  onChange={setSingleSelect}
                  placeholder="Choose a country..."
                />

                <MultiSelectTags
                  label="Multi Select"
                  options={['React', 'Vue', 'Angular', 'Svelte', 'Next.js']}
                  value={multiSelect}
                  onChange={setMultiSelect}
                />

                <div className="md:col-span-2">
                  <label className={labelCls}>Input Tags (press Enter to add)</label>
                  <div className="flex flex-wrap gap-1.5 p-1.5 rounded-lg bg-slate-800/60 border border-slate-700 min-h-[38px] focus-within:ring-2 focus-within:ring-blue-500">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="flex items-center gap-1 text-[11px] px-2 py-1 rounded-md bg-blue-500/15 text-blue-300 border border-blue-500/30"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => setTags(tags.filter((t) => t !== tag))}
                          className="hover:text-white"
                        >
                          <X size={11} />
                        </button>
                      </span>
                    ))}
                    <input
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={addTag}
                      placeholder="Type and press Enter..."
                      className="bg-transparent text-[12px] text-white placeholder-slate-500 outline-none flex-1 min-w-[100px]"
                    />
                  </div>
                </div>
              </div>

              {/* Switch / Radio / Checkbox */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
                <div>
                  <label className={labelCls}>Switch</label>
                  <button
                    type="button"
                    onClick={() => setSwitchOn(!switchOn)}
                    className={`relative w-10 h-5 rounded-full transition ${
                      switchOn ? 'bg-blue-600' : 'bg-slate-700'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                        switchOn ? 'left-[22px]' : 'left-0.5'
                      }`}
                    />
                  </button>
                  <span className="text-[11px] text-slate-400 ml-2">
                    {switchOn ? 'On' : 'Off'}
                  </span>
                </div>

                <div>
                  <label className={labelCls}>Radio Group</label>
                  <div className="flex flex-col gap-2">
                    {['option1', 'option2', 'option3'].map((opt) => (
                      <label
                        key={opt}
                        className="flex items-center gap-2 text-[12px] text-slate-300 cursor-pointer select-none"
                      >
                        <input
                          type="radio"
                          className="sr-only"
                          checked={radio === opt}
                          onChange={() => setRadio(opt)}
                        />
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center transition ${
                            radio === opt
                              ? 'border-blue-500 bg-blue-500'
                              : 'border-slate-600 bg-slate-900'
                          }`}
                        >
                          {radio === opt && (
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                          )}
                        </span>
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Checkbox</label>
                  <label className="flex items-center gap-2 text-[12px] text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={checkbox}
                      onChange={(e) => setCheckbox(e.target.checked)}
                    />
                    <span
                      className={`w-4 h-4 rounded border flex items-center justify-center transition ${
                        checkbox
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-slate-600 bg-slate-900'
                      }`}
                    >
                      {checkbox && <Check size={11} className="text-white" />}
                    </span>
                    I agree to the terms
                  </label>
                </div>
              </div>

              {/* File Upload */}
              <div>
                <label className={labelCls}>File Upload (drag & drop)</label>
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={onDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition ${
                    dragOver
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-slate-700 bg-slate-800/30 hover:border-slate-600'
                  }`}
                >
                  <Upload size={26} className="mx-auto text-slate-500" />
                  <p className="text-[12px] text-slate-300 mt-2">
                    Drag & drop files here, or{' '}
                    <span className="text-blue-400 font-medium">browse</span>
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    PNG, JPG, PDF up to 10MB
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    className="hidden"
                    onChange={(e) => handleFiles(e.target.files)}
                  />
                </div>

                {files.length > 0 && (
                  <ul className="mt-2.5 space-y-1.5">
                    {files.map((f) => (
                      <li
                        key={f.id}
                        className="flex items-center justify-between bg-slate-800/50 border border-slate-700/60 rounded-lg px-3 py-2"
                      >
                        <div className="flex items-center gap-2">
                          {f.type.startsWith('image/') ? (
                            <ImageIcon size={15} className="text-purple-400" />
                          ) : (
                            <FileText size={15} className="text-blue-400" />
                          )}
                          <div>
                            <p className="text-[12px] text-white">{f.name}</p>
                            <p className="text-[10px] text-slate-500">{f.size}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setFiles(files.filter((x) => x.id !== f.id))
                          }
                          className="p-1 rounded-md hover:bg-red-500/10 text-red-400"
                        >
                          <Trash2 size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold px-4 py-2 rounded-lg text-[12px] transition"
                >
                  {loading ? (
                    <>
                      <Loader2 size={14} className="animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      <Save size={14} /> Submit
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-4 py-2 rounded-lg text-[12px] transition"
                >
                  Open Modal
                </button>
                <button
                  type="button"
                  className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold px-4 py-2 rounded-lg text-[12px] transition"
                >
                  <Plus size={14} /> Secondary
                </button>
                <button
                  type="button"
                  className="flex items-center gap-1.5 bg-red-600/10 hover:bg-red-600/20 border border-red-500/30 text-red-400 font-semibold px-4 py-2 rounded-lg text-[12px] transition"
                >
                  <Trash2 size={14} /> Danger
                </button>
              </div>
            </form>
          )}

          {/* TAB 2 */}
          {activeTab === 'components' && (
            <div className="space-y-5">
              <div>
                <h3 className="font-semibold text-[13px] text-white mb-2.5">Cards</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    { title: 'Starter', price: '$0', color: 'from-slate-500 to-slate-600' },
                    { title: 'Pro', price: '$19', color: 'from-blue-500 to-purple-600' },
                    { title: 'Enterprise', price: '$99', color: 'from-emerald-500 to-teal-600' },
                  ].map((c) => (
                    <div
                      key={c.title}
                      className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-4 hover:-translate-y-0.5 transition"
                    >
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${c.color} mb-3`} />
                      <h4 className="font-semibold text-white text-[13px]">{c.title}</h4>
                      <p className="text-xl font-bold text-white mt-0.5">
                        {c.price}
                        <span className="text-[11px] text-slate-400">/mo</span>
                      </p>
                      <button className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white text-[12px] font-semibold py-1.5 rounded-lg transition">
                        Choose
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-[13px] text-white mb-2.5">Accordion</h3>
                <div className="space-y-1.5">
                  {[
                    { q: 'What is React?', a: 'React is a JavaScript library for building user interfaces with reusable components.' },
                    { q: 'What is Tailwind CSS?', a: 'Tailwind is a utility-first CSS framework for rapidly building custom designs.' },
                    { q: 'How does routing work?', a: 'React Router maps URL paths to components, supporting nested routes and dynamic params.' },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="bg-slate-800/40 border border-slate-700/60 rounded-lg overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenAccordion(openAccordion === i ? -1 : i)}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 text-[12px] font-medium text-white hover:bg-slate-800/60 transition"
                      >
                        {item.q}
                        <ChevronDown
                          size={14}
                          className={`transition-transform ${openAccordion === i ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {openAccordion === i && (
                        <div className="px-3.5 pb-3 text-[12px] text-slate-400">
                          {item.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-[13px] text-white mb-2.5">Alerts</h3>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-300 rounded-lg px-3.5 py-2.5 text-[12px]">
                    <Info size={14} /> This is an info alert message.
                  </div>
                  <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-lg px-3.5 py-2.5 text-[12px]">
                    <CheckCircle2 size={14} /> Success! Your changes were saved.
                  </div>
                  <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-300 rounded-lg px-3.5 py-2.5 text-[12px]">
                    <AlertCircle size={14} /> Error! Something went wrong.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3 */}
          {activeTab === 'table' && (
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 text-left">
                    <th className="py-2.5 px-3 font-medium">#</th>
                    <th className="py-2.5 px-3 font-medium">Name</th>
                    <th className="py-2.5 px-3 font-medium">Email</th>
                    <th className="py-2.5 px-3 font-medium">Role</th>
                    <th className="py-2.5 px-3 font-medium">Status</th>
                    <th className="py-2.5 px-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Admin', email: 'admin@example.com', role: 'Admin', status: 'Active' },
                    { name: 'John Doe', email: 'john@example.com', role: 'Editor', status: 'Active' },
                    { name: 'Jane Smith', email: 'jane@example.com', role: 'Viewer', status: 'Offline' },
                    { name: 'Mike Lee', email: 'mike@example.com', role: 'Editor', status: 'Active' },
                  ].map((u, i) => (
                    <tr
                      key={i}
                      className="border-b border-slate-800/60 hover:bg-slate-800/30 transition"
                    >
                      <td className="py-2.5 px-3 text-slate-400">{i + 1}</td>
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-[10px] font-bold">
                            {u.name[0]}
                          </div>
                          <span className="text-white font-medium">{u.name}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-slate-400">{u.email}</td>
                      <td className="py-2.5 px-3">
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          {u.role}
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-md border ${
                            u.status === 'Active'
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                              : 'bg-slate-500/10 text-slate-400 border-slate-500/20'
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => notify(`Viewing ${u.name}`, 'info')}
                          className="p-1 rounded-md hover:bg-slate-700 text-slate-400 hover:text-white"
                        >
                          <Plus size={13} />
                        </button>
                        <button
                          onClick={() => notify(`Deleted ${u.name}`, 'error')}
                          className="p-1 rounded-md hover:bg-red-500/10 text-red-400 ml-1"
                        >
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-700 rounded-xl w-full max-w-sm shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
              <h3 className="font-semibold text-white text-[13px]">Confirm Action</h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-md hover:bg-slate-800 text-slate-400"
              >
                <X size={15} />
              </button>
            </div>
            <div className="p-4">
              <p className="text-[12px] text-slate-400">
                Are you sure you want to proceed with this action? This cannot be undone.
              </p>
              <div className="flex gap-2 mt-5 justify-end">
                <button
                  onClick={() => setModalOpen(false)}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[12px] font-medium transition"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setModalOpen(false);
                    notify('Action confirmed!', 'success');
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[12px] font-semibold transition"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}