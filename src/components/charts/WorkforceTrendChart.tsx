import type { TrendPoint } from '../../utils/chartData';
import styles from '../../styles/dashboard.module.css';

interface WorkforceTrendChartProps {
  data: TrendPoint[];
}

const WIDTH = 640;
const HEIGHT = 220;
const PADDING = 28;

function buildPath(values: number[], max: number): string {
  if (values.length === 0) return '';
  const stepX = (WIDTH - PADDING * 2) / (values.length - 1 || 1);
  return values
    .map((v, i) => {
      const x = PADDING + i * stepX;
      const y = HEIGHT - PADDING - (max === 0 ? 0 : (v / max) * (HEIGHT - PADDING * 2));
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

export default function WorkforceTrendChart({ data }: WorkforceTrendChartProps) {
  if (data.length === 0) {
    return <div className={styles.chartEmpty}>No trend data for the current filters.</div>;
  }

  const max = Math.max(...data.map((d) => Math.max(d.hires, d.exits)), 1);
  const hiresPath = buildPath(data.map((d) => d.hires), max);
  const exitsPath = buildPath(data.map((d) => d.exits), max);
  const stepX = (WIDTH - PADDING * 2) / (data.length - 1 || 1);

  return (
    <div>
      <div className={styles.trendLegend}>
        <span className={styles.legendItem}>
          <span className={styles.legendSwatch} style={{ backgroundColor: '#10b981' }} /> Hires
        </span>
        <span className={styles.legendItem}>
          <span className={styles.legendSwatch} style={{ backgroundColor: '#ef4444' }} /> Exits
        </span>
      </div>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        width="100%"
        height={HEIGHT}
        role="img"
        aria-label="Line chart of monthly hires versus exits over the last 12 months"
        preserveAspectRatio="none"
      >
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line
            key={f}
            x1={PADDING}
            x2={WIDTH - PADDING}
            y1={HEIGHT - PADDING - f * (HEIGHT - PADDING * 2)}
            y2={HEIGHT - PADDING - f * (HEIGHT - PADDING * 2)}
            stroke="var(--border-color)"
            strokeWidth="1"
          />
        ))}
        <path d={hiresPath} fill="none" stroke="#10b981" strokeWidth="2.5" />
        <path d={exitsPath} fill="none" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="4 3" />
        {data.map((d, i) => (
          <text
            key={d.label}
            x={PADDING + i * stepX}
            y={HEIGHT - 6}
            textAnchor="middle"
            fontSize="10"
            fill="var(--text-tertiary)"
          >
            {d.label}
          </text>
        ))}
      </svg>
    </div>
  );
}
