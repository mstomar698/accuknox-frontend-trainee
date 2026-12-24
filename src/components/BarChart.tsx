import type { BarSegment } from '../data/dashboardData';

interface Props {
  bars: BarSegment[];
  total: number;
  totalLabel: string;
}

// Single stacked horizontal bar with a legend, matching the
// "Image Risk Assessment" style widgets.
export default function BarChart({ bars, total, totalLabel }: Props) {
  const sum = bars.reduce((acc, b) => acc + b.value, 0) || 1;
  const visible = bars.filter((b) => b.value > 0);

  return (
    <div className="barchart">
      <div className="barchart-total">
        <strong>{total}</strong> {totalLabel}
      </div>
      <div className="bar-track">
        {visible.map((bar) => (
          <span
            key={bar.label}
            className="bar-fill"
            style={{
              width: `${(bar.value / sum) * 100}%`,
              background: bar.color,
            }}
            title={`${bar.label}: ${bar.value}`}
          />
        ))}
      </div>
      <ul className="legend legend-row">
        {bars.map((bar) => (
          <li key={bar.label}>
            <span className="dot" style={{ background: bar.color }} />
            {bar.label} ({bar.value})
          </li>
        ))}
      </ul>
    </div>
  );
}
