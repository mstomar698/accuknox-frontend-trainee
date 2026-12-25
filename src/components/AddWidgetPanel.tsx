import { useState } from 'react';
import { nanoid } from '@reduxjs/toolkit';
import type { Category } from '../data/dashboardData';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { saveCategories } from '../store/dashboardSlice';

interface Props {
  initialCategoryId: string;
  onClose: () => void;
}

// Slide-over panel used to personalise the dashboard: tick/untick existing
// widgets per category, search across them, or add a brand-new widget.
//
// Edits are made to a draft copy. Confirm saves the draft to the store;
// Cancel, the cross and the backdrop throw it away.
export default function AddWidgetPanel({ initialCategoryId, onClose }: Props) {
  const dispatch = useAppDispatch();
  const saved = useAppSelector((s) => s.dashboard.categories);

  const [draft, setDraft] = useState<Category[]>(saved);
  const [activeTab, setActiveTab] = useState(initialCategoryId);
  const [query, setQuery] = useState('');
  const [newName, setNewName] = useState('');
  const [newText, setNewText] = useState('');

  const category = draft.find((c) => c.id === activeTab) ?? draft[0];
  const filtered = category.widgets.filter((w) =>
    w.name.toLowerCase().includes(query.toLowerCase())
  );

  const replaceInDraft = (updated: Category) =>
    draft.map((c) => (c.id === updated.id ? updated : c));

  const toggle = (widgetId: string) => {
    const activeIds = category.activeIds.includes(widgetId)
      ? category.activeIds.filter((id) => id !== widgetId)
      : [...category.activeIds, widgetId];
    setDraft(replaceInDraft({ ...category, activeIds }));
  };

  // The draft plus whatever is typed in the new-widget form, if it has a name.
  const draftWithNewWidget = () => {
    const name = newName.trim();
    if (!name) return draft;
    const id = nanoid();
    const text = newText.trim() || 'Random widget text.';
    return replaceInDraft({
      ...category,
      widgets: [...category.widgets, { id, name, text, type: 'text' }],
      activeIds: [...category.activeIds, id],
    });
  };

  const handleAdd = () => {
    setDraft(draftWithNewWidget());
    setNewName('');
    setNewText('');
  };

  const handleConfirm = () => {
    dispatch(saveCategories(draftWithNewWidget()));
    onClose();
  };

  return (
    <>
      <div className="panel-overlay" onClick={onClose} />
      <aside className="panel" role="dialog" aria-label="Add widget">
        <header className="panel-header">
          <span>Add Widget</span>
          <button className="panel-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>

        <p className="panel-sub">
          Personalise your dashboard by adding the following widget
        </p>

        <div className="panel-tabs">
          {draft.map((c) => (
            <button
              key={c.id}
              className={`panel-tab ${c.id === category.id ? 'active' : ''}`}
              onClick={() => setActiveTab(c.id)}
            >
              {c.tab}
            </button>
          ))}
        </div>

        <input
          className="panel-search"
          placeholder="Search widgets..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div className="panel-list">
          {filtered.length === 0 && (
            <p className="panel-empty">No widgets here yet.</p>
          )}
          {filtered.map((w) => (
            <label key={w.id} className="panel-item">
              <input
                type="checkbox"
                checked={category.activeIds.includes(w.id)}
                onChange={() => toggle(w.id)}
              />
              <span>{w.name}</span>
            </label>
          ))}
        </div>

        <div className="panel-add">
          <p className="panel-add-title">Add a new widget to “{category.name}”</p>
          <input
            className="panel-input"
            placeholder="Widget name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <textarea
            className="panel-input"
            placeholder="Widget text"
            rows={2}
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button className="panel-add-btn" onClick={handleAdd}>
            + Add widget
          </button>
        </div>

        <footer className="panel-footer">
          <button className="btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleConfirm}>
            Confirm
          </button>
        </footer>
      </aside>
    </>
  );
}
