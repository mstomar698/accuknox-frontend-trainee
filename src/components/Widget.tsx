import type { Widget as WidgetModel } from '../data/dashboardData';
import { useAppDispatch } from '../store/hooks';
import { removeWidget } from '../store/dashboardSlice';
import DonutChart from './DonutChart';
import BarChart from './BarChart';

interface Props {
  categoryId: string;
  widget: WidgetModel;
}

export default function Widget({ categoryId, widget }: Props) {
  const dispatch = useAppDispatch();

  return (
    <div className="widget-card">
      <button
        className="widget-remove"
        title="Remove widget"
        aria-label={`Remove ${widget.name}`}
        onClick={() =>
          dispatch(removeWidget({ categoryId, widgetId: widget.id }))
        }
      >
        ×
      </button>
      <h4 className="widget-title">{widget.name}</h4>

      <div className="widget-body">
        {widget.type === 'donut' && widget.donut && (
          <DonutChart
            slices={widget.donut}
            total={widget.total ?? 0}
            totalLabel={widget.totalLabel ?? 'Total'}
          />
        )}

        {widget.type === 'bar' && widget.bars && (
          <BarChart
            bars={widget.bars}
            total={widget.total ?? 0}
            totalLabel={widget.totalLabel ?? 'Total'}
          />
        )}

        {widget.type === 'empty' && (
          <div className="widget-empty">
            <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
              <rect x="6" y="26" width="6" height="14" rx="1" fill="#cbd5e1" />
              <rect x="16" y="18" width="6" height="22" rx="1" fill="#cbd5e1" />
              <rect x="26" y="22" width="6" height="18" rx="1" fill="#cbd5e1" />
              <rect x="36" y="12" width="6" height="28" rx="1" fill="#cbd5e1" />
            </svg>
            <p>No Graph data available!</p>
          </div>
        )}

        {widget.type === 'text' && (
          <p className="widget-text">{widget.text}</p>
        )}
      </div>
    </div>
  );
}
