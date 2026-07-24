export type Department = 'Engineering' | 'Sales' | 'Marketing' | 'HR' | 'Finance' | 'Operations';
export type RoleName = 'Manager' | 'Developer' | 'Designer' | 'Analyst' | 'Recruiter' | 'Executive';
export type Location = 'New York' | 'London' | 'Remote' | 'Bengaluru' | 'Berlin';
export type EmployeeStatus = 'active' | 'on-leave' | 'terminated';
export type RiskLevel = 'low' | 'medium' | 'high';

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: Department;
  role: RoleName;
  location: Location;
  status: EmployeeStatus;
  riskLevel: RiskLevel;
  hireDate: string; // ISO date
  terminationDate: string | null;
  performanceScore: number; // 0-100
  trainingCompletion: number; // 0-100
  salary: number;
  managerId: string | null;
}

export interface DashboardFilters {
  department: string;
  role: string;
  location: string;
  status: string;
  risk: string;
  date: string;
  search: string;
  sortBy: string;
  sortDir: string;
  [key: string]: string;
}

export interface KpiDefinition {
  id: string;
  title: string;
  value: string;
  rawValue: number;
  trend: number;
  trendLabel: string;
  badgeText: string;
  targetText: string;
  progressValue: number;
  themeColor: string;
  icon: string;
  drillDown: DrillDownRow[];
}

export interface DrillDownRow {
  label: string;
  value: string | number;
}

export type FetchState = 'idle' | 'loading' | 'success' | 'empty' | 'error';
