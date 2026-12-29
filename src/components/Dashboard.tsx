import { useState } from 'react';
import { useAppSelector } from '../store/hooks';
import Topbar from './Topbar';
import Category from './Category';
import AddWidgetPanel from './AddWidgetPanel';

export default function Dashboard() {
  const categories = useAppSelector((s) => s.dashboard.categories);
  const search = useAppSelector((s) => s.dashboard.search);

  // The category the side panel was opened from, or null while it is closed.
  const [panelCategory, setPanelCategory] = useState<string | null>(null);

  const q = search.trim().toLowerCase();
  const matchCount = q
    ? categories.reduce((count, category) => {
        const matches = category.widgets.filter(
          (w) =>
            category.activeIds.includes(w.id) &&
            (w.name.toLowerCase().includes(q) ||
              w.text.toLowerCase().includes(q))
        );
        return count + matches.length;
      }, 0)
    : 0;

  return (
    <div className="app">
      <Topbar />

      <main className="dashboard">
        <div className="dashboard-head">
          <h2>CNAPP Dashboard</h2>
          <div className="dashboard-actions">
            <button
              className="btn-outline"
              onClick={() => setPanelCategory(categories[0].id)}
            >
              Add Widget +
            </button>
            <button className="icon-btn" title="Refresh">
              ⟳
            </button>
            <button className="icon-btn" title="More">
              ⋮
            </button>
            <span className="pill">◷ Last 2 days ▾</span>
          </div>
        </div>

        {q && matchCount === 0 && (
          <p className="search-empty" role="status">
            No widgets match “{search.trim()}”.
          </p>
        )}

        {categories.map((c) => (
          <Category
            key={c.id}
            category={c}
            search={search}
            onAddWidget={setPanelCategory}
          />
        ))}
      </main>

      {panelCategory && (
        <AddWidgetPanel
          initialCategoryId={panelCategory}
          onClose={() => setPanelCategory(null)}
        />
      )}
    </div>
  );
}
