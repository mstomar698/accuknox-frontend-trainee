import type { DonutSlice } from '../data/dashboardData';

interface Props {
  slices: DonutSlice[];
  total: number;
  totalLabel: string;
}

// A lightweight SVG donut – no chart library needed.
export default function DonutChart({ slices, total, totalLabel }: Props) {
  const sum = slices.reduce((acc, s) => acc + s.value, 0) || 1;
  const radius = 55;
  const circumference = 2 * Math.PI * radius;
  const segments = slices.map((slice, index) => {
    const dash = (slice.value / sum) * circumference;
    const offset = slices
      .slice(0, index)
      .reduce((acc, prev) => acc + (prev.value / sum) * circumference, 0);
    return { slice, dash, offset };
  });

  return (
    <div className="donut">
      <svg viewBox="0 0 140 140" width="120" height="120">
        <g transform="rotate(-90 70 70)">
          {segments.map(({ slice, dash, offset }) => (
            <circle
              key={slice.label}
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke={slice.color}
              strokeWidth="16"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
            />
          ))}
        </g>
        <text x="70" y="66" textAnchor="middle" className="donut-total">
          {total}
        </text>
        <text x="70" y="84" textAnchor="middle" className="donut-total-label">
          {totalLabel}
        </text>
      </svg>
      <ul className="legend">
        {slices.map((slice) => (
          <li key={slice.label}>
            <span className="dot" style={{ background: slice.color }} />
            {slice.label} ({slice.value})
          </li>
        ))}
      </ul>
    </div>
  );
}
