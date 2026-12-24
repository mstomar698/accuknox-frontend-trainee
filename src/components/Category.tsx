import type { Category as CategoryModel } from '../data/dashboardData';
import Widget from './Widget';
import AddWidgetTile from './AddWidgetTile';

interface Props {
  category: CategoryModel;
  search: string;
  onAddWidget: (categoryId: string) => void;
}

export default function Category({ category, search, onAddWidget }: Props) {
  // Only widgets that are active AND match the global search are shown.
  const q = search.trim().toLowerCase();
  const activeWidgets = category.widgets.filter(
    (w) => category.activeIds.includes(w.id)
  );
  const visible = q
    ? activeWidgets.filter(
        (w) =>
          w.name.toLowerCase().includes(q) ||
          w.text.toLowerCase().includes(q)
      )
    : activeWidgets;

  return (
    <section className="category">
      <h3 className="category-title">{category.name}</h3>
      <div className="widget-grid">
        {visible.map((w) => (
          <Widget key={w.id} categoryId={category.id} widget={w} />
        ))}
        <AddWidgetTile onClick={() => onAddWidget(category.id)} />
      </div>
    </section>
  );
}
