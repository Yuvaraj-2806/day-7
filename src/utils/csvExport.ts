import type { Employee } from '../types';

const COLUMNS: { key: keyof Employee; header: string }[] = [
  { key: 'id', header: 'Employee ID' },
  { key: 'name', header: 'Name' },
  { key: 'email', header: 'Email' },
  { key: 'department', header: 'Department' },
  { key: 'role', header: 'Role' },
  { key: 'location', header: 'Location' },
  { key: 'status', header: 'Status' },
  { key: 'riskLevel', header: 'Risk Level' },
  { key: 'hireDate', header: 'Hire Date' },
  { key: 'performanceScore', header: 'Performance Score' },
  { key: 'trainingCompletion', header: 'Training Completion %' },
  { key: 'salary', header: 'Salary' },
];

function escapeCsvValue(value: unknown): string {
  const str = String(value ?? '');
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function employeesToCsv(employees: Employee[]): string {
  const header = COLUMNS.map((c) => escapeCsvValue(c.header)).join(',');
  const rows = employees.map((emp) =>
    COLUMNS.map((c) => escapeCsvValue(emp[c.key])).join(',')
  );
  return [header, ...rows].join('\n');
}

export function downloadCsv(filename: string, csvContent: string): void {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportEmployeesToCsv(employees: Employee[], filename = 'employees-export.csv'): void {
  downloadCsv(filename, employeesToCsv(employees));
}
