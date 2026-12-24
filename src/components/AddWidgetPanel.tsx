import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addWidget, toggleWidget } from '../store/dashboardSlice';

interface Props {
  open: boolean;
  initialCategoryId: string | null;
  onClose: () => void;
}

// Slide-over panel used to personalise the dashboard: tick/untick existing
// widgets per category, search across them, or add a brand-new widget.
export default function AddWidgetPanel({
  open,
  initialCategoryId,
  onClose,
}: Props) {
  const dispatch = useAppDispatch();
  const categories = useAppSelector((s) => s.dashboard.categories);

  const [activeTab, setActiveTab] = useState<string>(
    initialCategoryId ?? categories[0]?.id
  );
  const [query, setQuery] = useState('');
  const [newName, setNewName] = useState('');
  const [newText, setNewText] = useState('');

  // Re-sync the selected tab whenever the panel is (re)opened.
  useEffect(() => {
    if (open && initialCategoryId) setActiveTab(initialCategoryId);
  }, [open, initialCategoryId]);

  if (!open) return null;

  const category = categories.find((c) => c.id === activeTab) ?? categories[0];
  const filtered = category.widgets.filter((w) =>
    w.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleAdd = () => {
    if (!newName.trim()) return;
    dispatch(addWidget(category.id, newName, newText || 'Random widget text.'));
    setNewName('');
    setNewText('');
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
          {categories.map((c) => (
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
                onChange={() =>
                  dispatch(
                    toggleWidget({ categoryId: category.id, widgetId: w.id })
                  )
                }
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
          <button className="btn-primary" onClick={onClose}>
            Confirm
          </button>
        </footer>
      </aside>
    </>
  );
}
