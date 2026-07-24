import type { CategoryPoint } from '../../utils/chartData';
import styles from '../../styles/dashboard.module.css';

interface DepartmentChartProps {
  data: CategoryPoint[];
}

const COLORS = ['#3b82f6', '#10b981', '#f97316', '#8b5cf6', '#ef4444', '#0ea5e9'];

export default function DepartmentChart({ data }: DepartmentChartProps) {
  if (data.length === 0) {
    return <div className={styles.chartEmpty}>No department data for the current filters.</div>;
  }

  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div role="img" aria-label="Bar chart of employee headcount by department">
      {data.map((d, i) => (
        <div className={styles.barRow} key={d.label}>
          <span className={styles.barLabel} title={d.label}>{d.label}</span>
          <div className={styles.barTrack}>
            <div
              className={styles.barFill}
              style={{ width: `${(d.value / max) * 100}%`, backgroundColor: COLORS[i % COLORS.length] }}
            />
          </div>
          <span className={styles.barValue}>{d.value}</span>
        </div>
      ))}
    </div>
  );
}
