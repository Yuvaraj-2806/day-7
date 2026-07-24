import type { CategoryPoint } from '../../utils/chartData';
import styles from '../../styles/dashboard.module.css';

interface LocationChartProps {
  data: CategoryPoint[];
}

const COLORS = ['#3b82f6', '#10b981', '#f97316', '#8b5cf6', '#0ea5e9', '#ec4899'];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}

function arcPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`;
}

export default function LocationChart({ data }: LocationChartProps) {
  if (data.length === 0) {
    return <div className={styles.chartEmpty}>No location data for the current filters.</div>;
  }

  const total = data.reduce((s, d) => s + d.value, 0);
  let cumulativeAngle = 0;

  const slices = data.map((d, i) => {
    const angle = total > 0 ? (d.value / total) * 360 : 0;
    const path = arcPath(60, 60, 60, cumulativeAngle, cumulativeAngle + angle);
    cumulativeAngle += angle;
    return { path, color: COLORS[i % COLORS.length], ...d };
  });

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
      <svg
        viewBox="0 0 120 120"
        width="120"
        height="120"
        role="img"
        aria-label="Donut chart of employee distribution by location"
      >
        {slices.map((s) => (
          <path key={s.label} d={s.path} fill={s.color} stroke="var(--bg-secondary)" strokeWidth="1.5" />
        ))}
        <circle cx="60" cy="60" r="34" fill="var(--bg-secondary)" />
        <text x="60" y="56" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--text-primary)">
          {total}
        </text>
        <text x="60" y="72" textAnchor="middle" fontSize="8" fill="var(--text-tertiary)">
          employees
        </text>
      </svg>
      <div className={styles.legendRow} style={{ marginTop: 0, flexDirection: 'column', gap: '0.5rem' }}>
        {slices.map((s) => (
          <div className={styles.legendItem} key={s.label}>
            <span className={styles.legendSwatch} style={{ backgroundColor: s.color }} />
            {s.label} &middot; {s.value} ({total ? Math.round((s.value / total) * 100) : 0}%)
          </div>
        ))}
      </div>
    </div>
  );
}
