import { useState } from 'react';
import { useAppSelector } from '../store/hooks';
import Topbar from './Topbar';
import Category from './Category';
import AddWidgetPanel from './AddWidgetPanel';

export default function Dashboard() {
  const categories = useAppSelector((s) => s.dashboard.categories);
  const search = useAppSelector((s) => s.dashboard.search);

  const [panelOpen, setPanelOpen] = useState(false);
  const [panelCategory, setPanelCategory] = useState<string | null>(null);

  const openPanel = (categoryId: string | null) => {
    setPanelCategory(categoryId ?? categories[0].id);
    setPanelOpen(true);
  };

  return (
    <div className="app">
      <Topbar />

      <main className="dashboard">
        <div className="dashboard-head">
          <h2>CNAPP Dashboard</h2>
          <div className="dashboard-actions">
            <button className="btn-outline" onClick={() => openPanel(null)}>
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

        {categories.map((c) => (
          <Category
            key={c.id}
            category={c}
            search={search}
            onAddWidget={openPanel}
          />
        ))}
      </main>

      <AddWidgetPanel
        open={panelOpen}
        initialCategoryId={panelCategory}
        onClose={() => setPanelOpen(false)}
      />
    </div>
  );
}
