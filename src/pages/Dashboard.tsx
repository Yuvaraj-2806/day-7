import { useMemo, useState } from 'react';
import {
  Users, UserMinus, UserPlus, AlertTriangle, TrendingUp, GraduationCap, Clock, Heart,
  Building2, UserCheck, MapPin, Activity, AlertCircle, Calendar, RotateCcw,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import KpiCard from '../components/KpiCard';
import DrillDownPanel from '../components/DrillDownPanel';
import EmployeeTable from '../components/EmployeeTable';
import DepartmentChart from '../components/charts/DepartmentChart';
import LocationChart from '../components/charts/LocationChart';
import WorkforceTrendChart from '../components/charts/WorkforceTrendChart';
import { LoadingState, EmptyState, ErrorState } from '../components/StateViews';
import { useUrlFilters } from '../hooks/useUrlFilters';
import { useEmployeeData } from '../hooks/useEmployeeData';
import { applyFilters, sortEmployees } from '../utils/filterEmployees';
import { computeKpis } from '../utils/kpiCalculations';
import { departmentChartData, locationChartData, workforceTrendData } from '../utils/chartData';
import type { DashboardFilters, KpiDefinition } from '../types';
import pageStyles from '../styles/pages.module.css';
import dashStyles from '../styles/dashboard.module.css';

const ICON_MAP: Record<string, LucideIcon> = {
  Users, UserMinus, UserPlus, AlertTriangle, TrendingUp, GraduationCap, Clock, Heart,
};

const DEFAULT_FILTERS: DashboardFilters = {
  department: 'all',
  role: 'all',
  location: 'all',
  status: 'all',
  risk: 'all',
  date: 'all',
  search: '',
  sortBy: 'name',
  sortDir: 'asc',
};

export default function Dashboard() {
  const { getFilter, setFilter, clearFilters } = useUrlFilters(DEFAULT_FILTERS);
  const { employees, state, error, refetch } = useEmployeeData();
  const [activeKpi, setActiveKpi] = useState<KpiDefinition | null>(null);

  const filters: DashboardFilters = useMemo(
    () => ({
      department: getFilter('department'),
      role: getFilter('role'),
      location: getFilter('location'),
      status: getFilter('status'),
      risk: getFilter('risk'),
      date: getFilter('date'),
      search: getFilter('search'),
      sortBy: getFilter('sortBy'),
      sortDir: getFilter('sortDir'),
    }),
    [getFilter]
  );

  const filteredEmployees = useMemo(() => applyFilters(employees, filters), [employees, filters]);
  const sortedEmployees = useMemo(
    () => sortEmployees(filteredEmployees, filters.sortBy, filters.sortDir),
    [filteredEmployees, filters.sortBy, filters.sortDir]
  );

  const kpis = useMemo(() => computeKpis(filteredEmployees), [filteredEmployees]);
  const deptData = useMemo(() => departmentChartData(filteredEmployees), [filteredEmployees]);
  const locData = useMemo(() => locationChartData(filteredEmployees), [filteredEmployees]);
  const trendData = useMemo(() => workforceTrendData(filteredEmployees), [filteredEmployees]);

  if (state === 'loading') return <LoadingState />;
  if (state === 'error') return <ErrorState message={error ?? 'Unknown error occurred.'} onRetry={refetch} />;

  return (
    <div>
      <div className={pageStyles.dashboardHeader}>
        <div>
          <h1 className={pageStyles.dashboardTitle}>Overview</h1>
          <p className={pageStyles.dashboardSubtitle}>Real-time workforce metrics across your organization</p>
        </div>
        <button type="button" className={pageStyles.resetButton} onClick={clearFilters}>
          <RotateCcw size={16} />
          Reset Filters
        </button>
      </div>

      <div className={pageStyles.filterBarCard}>
      <div className={pageStyles.filterBar}>
        <div className={pageStyles.filterGroup}>
          <label htmlFor="department" className={pageStyles.formLabel}>Department</label>
          <div className={pageStyles.selectWrapper}>
            <Building2 className={pageStyles.selectIcon} size={16} />
            <select
              id="department"
              className={pageStyles.formSelect}
              value={filters.department}
              onChange={(e) => setFilter('department', e.target.value)}
            >
              <option value="all">All Departments</option>
              <option value="engineering">Engineering</option>
              <option value="sales">Sales</option>
              <option value="marketing">Marketing</option>
              <option value="hr">HR</option>
              <option value="finance">Finance</option>
              <option value="operations">Operations</option>
            </select>
          </div>
        </div>

        <div className={pageStyles.filterGroup}>
          <label htmlFor="role" className={pageStyles.formLabel}>Role</label>
          <div className={pageStyles.selectWrapper}>
            <UserCheck className={pageStyles.selectIcon} size={16} />
            <select
              id="role"
              className={pageStyles.formSelect}
              value={filters.role}
              onChange={(e) => setFilter('role', e.target.value)}
            >
              <option value="all">All Roles</option>
              <option value="manager">Manager</option>
              <option value="developer">Developer</option>
              <option value="designer">Designer</option>
              <option value="analyst">Analyst</option>
              <option value="recruiter">Recruiter</option>
              <option value="executive">Executive</option>
            </select>
          </div>
        </div>

        <div className={pageStyles.filterGroup}>
          <label htmlFor="location" className={pageStyles.formLabel}>Location</label>
          <div className={pageStyles.selectWrapper}>
            <MapPin className={pageStyles.selectIcon} size={16} />
            <select
              id="location"
              className={pageStyles.formSelect}
              value={filters.location}
              onChange={(e) => setFilter('location', e.target.value)}
            >
              <option value="all">All Locations</option>
              <option value="new-york">New York</option>
              <option value="london">London</option>
              <option value="remote">Remote</option>
              <option value="bengaluru">Bengaluru</option>
              <option value="berlin">Berlin</option>
            </select>
          </div>
        </div>

        <div className={pageStyles.filterGroup}>
          <label htmlFor="status" className={pageStyles.formLabel}>Status</label>
          <div className={pageStyles.selectWrapper}>
            <Activity className={pageStyles.selectIcon} size={16} />
            <select
              id="status"
              className={pageStyles.formSelect}
              value={filters.status}
              onChange={(e) => setFilter('status', e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="on-leave">On Leave</option>
              <option value="terminated">Terminated</option>
            </select>
          </div>
        </div>

        <div className={pageStyles.filterGroup}>
          <label htmlFor="risk" className={pageStyles.formLabel}>Risk Level</label>
          <div className={pageStyles.selectWrapper}>
            <AlertCircle className={pageStyles.selectIcon} size={16} />
            <select
              id="risk"
              className={pageStyles.formSelect}
              value={filters.risk}
              onChange={(e) => setFilter('risk', e.target.value)}
            >
              <option value="all">All Risks</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className={pageStyles.filterGroup}>
          <label htmlFor="date" className={pageStyles.formLabel}>Date Range</label>
          <div className={pageStyles.selectWrapper}>
            <Calendar className={pageStyles.selectIcon} size={16} />
            <select
              id="date"
              className={pageStyles.formSelect}
              value={filters.date}
              onChange={(e) => setFilter('date', e.target.value)}
            >
              <option value="all">All Time</option>
              <option value="q1">Q1 2026</option>
              <option value="q2">Q2 2026</option>
              <option value="ytd">Year to Date</option>
            </select>
          </div>
        </div>
      </div>
      </div>

      {filteredEmployees.length === 0 ? (
        <EmptyState onReset={clearFilters} />
      ) : (
        <>
          <div className={pageStyles.kpiGrid}>
            {kpis.map((kpi) => (
              <KpiCard
                key={kpi.id}
                title={kpi.title}
                value={kpi.value}
                icon={ICON_MAP[kpi.icon] ?? Users}
                trend={kpi.trend}
                trendLabel={kpi.trendLabel}
                badgeText={kpi.badgeText}
                targetText={kpi.targetText}
                progressValue={kpi.progressValue}
                themeColor={kpi.themeColor}
                onClick={() => setActiveKpi(kpi)}
              />
            ))}
          </div>

          <div className={dashStyles.sectionHeader}>
            <h2 className={dashStyles.sectionTitle}>Workforce Insights</h2>
          </div>
          <div className={dashStyles.chartsGrid}>
            <div className={`${dashStyles.chartCard} ${dashStyles.chartCardWide}`}>
              <h3 className={dashStyles.chartCardTitle}>12-Month Hires vs. Exits</h3>
              <WorkforceTrendChart data={trendData} />
            </div>
            <div className={dashStyles.chartCard}>
              <h3 className={dashStyles.chartCardTitle}>Headcount by Department</h3>
              <DepartmentChart data={deptData} />
            </div>
            <div className={dashStyles.chartCard}>
              <h3 className={dashStyles.chartCardTitle}>Distribution by Location</h3>
              <LocationChart data={locData} />
            </div>
          </div>

          <div className={dashStyles.sectionHeader}>
            <h2 className={dashStyles.sectionTitle}>Employee Summary</h2>
          </div>
          <EmployeeTable
            employees={sortedEmployees}
            search={filters.search}
            onSearchChange={(value) => setFilter('search', value)}
            sortBy={filters.sortBy}
            sortDir={filters.sortDir}
            onSortChange={(sortBy, sortDir) => {
              setFilter('sortBy', sortBy);
              setFilter('sortDir', sortDir);
            }}
          />
        </>
      )}

      <DrillDownPanel kpi={activeKpi} onClose={() => setActiveKpi(null)} />
    </div>
  );
}
