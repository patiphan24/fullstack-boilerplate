'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { fetchItems, addItem } from '@/store/itemsSlice';

export default function HomePage() {
  const dispatch = useDispatch<AppDispatch>();
  const { list, status } = useSelector((state: RootState) => state.items);
  const [input, setInput] = useState('');
  const [adding, setAdding] = useState(false);

  // Fetch items on mount
  useEffect(() => {
    dispatch(fetchItems());
  }, [dispatch]);

  const handleAdd = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setAdding(true);
    await dispatch(addItem(trimmed));
    setInput('');
    setAdding(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <main className="min-h-screen flex items-start justify-center pt-24 px-4">
      <div className="w-full max-w-lg">

        {/* Header */}
        <div className="mb-10">
          <span className="text-xs font-semibold tracking-widest uppercase text-[var(--accent)] mb-2 block">
            Full-Stack Boilerplate
          </span>
          <h1 className="text-4xl font-semibold text-[var(--text)]">Item List</h1>
          <p className="text-[var(--muted)] mt-2 text-sm">
            Next.js · Express · PostgreSQL · Docker
          </p>
        </div>

        {/* Add Item Form */}
        <div className="flex gap-3 mb-8">
          <input
            id="new-item-input"
            type="text"
            placeholder="Add a new item…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={adding}
            className="
              flex-1 bg-[var(--surface)] border border-[var(--border)]
              rounded-lg px-4 py-3 text-sm text-[var(--text)]
              placeholder:text-[var(--muted)] outline-none
              focus:border-[var(--accent)] transition-colors duration-200
              disabled:opacity-50
            "
          />
          <button
            id="add-item-btn"
            onClick={handleAdd}
            disabled={adding || !input.trim()}
            className="
              bg-[var(--accent)] hover:bg-[var(--accent-hover)]
              text-white text-sm font-medium px-5 py-3 rounded-lg
              transition-colors duration-200
              disabled:opacity-40 disabled:cursor-not-allowed
            "
          >
            {adding ? 'Adding…' : 'Add'}
          </button>
        </div>

        {/* Items List */}
        <div
          className="
            bg-[var(--surface)] border border-[var(--border)]
            rounded-xl overflow-hidden
          "
        >
          {status === 'loading' && (
            <p className="text-center text-[var(--muted)] py-10 text-sm">Loading…</p>
          )}

          {status === 'failed' && (
            <p className="text-center text-red-400 py-10 text-sm">
              Could not connect to the backend. Is Docker running?
            </p>
          )}

          {status === 'idle' && list.length === 0 && (
            <p className="text-center text-[var(--muted)] py-10 text-sm">
              No items yet. Add one above!
            </p>
          )}

          {list.map((item, idx) => (
            <div
              key={item.id}
              className={`
                flex items-center gap-4 px-5 py-4 text-sm
                ${idx !== list.length - 1 ? 'border-b border-[var(--border)]' : ''}
              `}
            >
              {/* Bullet */}
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" />
              <span className="text-[var(--text)]">{item.name}</span>
              <span className="ml-auto text-[var(--muted)] font-mono text-xs">#{item.id}</span>
            </div>
          ))}
        </div>

        <p className="text-center text-[var(--muted)] text-xs mt-8">
          {list.length} item{list.length !== 1 ? 's' : ''} in database
        </p>
      </div>
    </main>
  );
}
