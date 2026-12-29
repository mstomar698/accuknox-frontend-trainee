import { useEffect, useState } from 'react';
import { nanoid } from '@reduxjs/toolkit';
import type { Category, Widget } from '../data/dashboardData';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { saveCategories } from '../store/dashboardSlice';

interface Props {
  initialCategoryId: string;
  onClose: () => void;
}

interface ListedWidget {
  category: Category;
  widget: Widget;
}

const widgetMatches = (widget: Widget, query: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    widget.name.toLowerCase().includes(q) ||
    widget.text.toLowerCase().includes(q)
  );
};

// Slide-over panel used to personalise the dashboard: tick/untick existing
// widgets per category, search across them, or add a brand-new widget.
//
// Edits are made to a draft copy. Confirm saves the draft to the store;
// Cancel, the cross, Escape and the backdrop throw it away.
export default function AddWidgetPanel({ initialCategoryId, onClose }: Props) {
  const dispatch = useAppDispatch();
  const saved = useAppSelector((s) => s.dashboard.categories);

  const [draft, setDraft] = useState<Category[]>(saved);
  const [activeTab, setActiveTab] = useState(initialCategoryId);
  const [query, setQuery] = useState('');
  const [newName, setNewName] = useState('');
  const [newText, setNewText] = useState('');
  const [nameError, setNameError] = useState('');

  const category = draft.find((c) => c.id === activeTab) ?? draft[0];
  const searching = query.trim().length > 0;

  // Empty search: widgets in the current tab. With a query: matches from
  // every category, so the panel search covers the whole dashboard.
  const listed: ListedWidget[] = searching
    ? draft.flatMap((c) =>
        c.widgets
          .filter((w) => widgetMatches(w, query))
          .map((widget) => ({ category: c, widget }))
      )
    : category.widgets.map((widget) => ({ category, widget }));

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const replaceCategory = (updated: Category) =>
    draft.map((c) => (c.id === updated.id ? updated : c));

  const toggle = (categoryId: string, widgetId: string) => {
    const target = draft.find((c) => c.id === categoryId);
    if (!target) return;
    const activeIds = target.activeIds.includes(widgetId)
      ? target.activeIds.filter((id) => id !== widgetId)
      : [...target.activeIds, widgetId];
    setDraft(replaceCategory({ ...target, activeIds }));
  };

  const switchTab = (categoryId: string) => {
    setActiveTab(categoryId);
    // Keep a typed widget tied to the tab it was entered on.
    setNewName('');
    setNewText('');
    setNameError('');
  };

  // The draft plus whatever is typed in the new-widget form, if it has a name.
  const draftWithNewWidget = () => {
    const name = newName.trim();
    if (!name) return draft;
    const id = nanoid();
    const text = newText.trim() || 'Random widget text.';
    return replaceCategory({
      ...category,
      widgets: [...category.widgets, { id, name, text, type: 'text' }],
      activeIds: [...category.activeIds, id],
    });
  };

  const handleAdd = () => {
    if (!newName.trim()) {
      setNameError('Enter a widget name.');
      return;
    }
    setDraft(draftWithNewWidget());
    setNewName('');
    setNewText('');
    setNameError('');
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
              onClick={() => switchTab(c.id)}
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
          {listed.length === 0 && (
            <p className="panel-empty">
              {searching ? 'No widgets match.' : 'No widgets here yet.'}
            </p>
          )}
          {listed.map(({ category: owner, widget }) => (
            <label key={widget.id} className="panel-item">
              <input
                type="checkbox"
                checked={owner.activeIds.includes(widget.id)}
                onChange={() => toggle(owner.id, widget.id)}
              />
              <span className="panel-item-meta">
                <span>{widget.name}</span>
                {searching && (
                  <span className="panel-item-category">{owner.tab}</span>
                )}
              </span>
            </label>
          ))}
        </div>

        <div className="panel-add">
          <p className="panel-add-title">Add a new widget to “{category.name}”</p>
          <input
            className="panel-input"
            placeholder="Widget name"
            value={newName}
            aria-invalid={nameError ? true : undefined}
            aria-describedby={nameError ? 'widget-name-error' : undefined}
            onChange={(e) => {
              setNewName(e.target.value);
              if (nameError) setNameError('');
            }}
          />
          {nameError && (
            <p className="panel-error" id="widget-name-error" role="alert">
              {nameError}
            </p>
          )}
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
