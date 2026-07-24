import { describe, it, expect } from 'vitest';
import { applyFilters, sortEmployees } from './filterEmployees';
import type { DashboardFilters, Employee } from '../types';

const baseFilters: DashboardFilters = {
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

function makeEmployee(overrides: Partial<Employee>): Employee {
  return {
    id: 'EMP-0001',
    name: 'Alice Johnson',
    email: 'alice@thestackly.com',
    department: 'Engineering',
    role: 'Developer',
    location: 'Remote',
    status: 'active',
    riskLevel: 'low',
    hireDate: '2026-06-01T00:00:00Z',
    terminationDate: null,
    performanceScore: 80,
    trainingCompletion: 90,
    salary: 90000,
    managerId: null,
    ...overrides,
  };
}

describe('applyFilters', () => {
  const employees = [
    makeEmployee({ id: 'EMP-0001', name: 'Alice Johnson', department: 'Engineering', status: 'active' }),
    makeEmployee({ id: 'EMP-0002', name: 'Bob Smith', department: 'Sales', status: 'terminated' }),
    makeEmployee({ id: 'EMP-0003', name: 'Cara Lee', department: 'Engineering', riskLevel: 'high' }),
  ];

  it('returns all employees when filters are default', () => {
    expect(applyFilters(employees, baseFilters)).toHaveLength(3);
  });

  it('filters by department', () => {
    const result = applyFilters(employees, { ...baseFilters, department: 'engineering' });
    expect(result).toHaveLength(2);
    expect(result.every((e) => e.department === 'Engineering')).toBe(true);
  });

  it('filters by status', () => {
    const result = applyFilters(employees, { ...baseFilters, status: 'terminated' });
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Bob Smith');
  });

  it('filters by risk level', () => {
    const result = applyFilters(employees, { ...baseFilters, risk: 'high' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('EMP-0003');
  });

  it('applies a case-insensitive search across name, email, and id', () => {
    const result = applyFilters(employees, { ...baseFilters, search: 'bob' });
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Bob Smith');
  });

  it('combines multiple filters together', () => {
    const result = applyFilters(employees, { ...baseFilters, department: 'engineering', risk: 'high' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('EMP-0003');
  });
});

describe('sortEmployees', () => {
  const employees = [
    makeEmployee({ id: 'EMP-0001', name: 'Charlie', performanceScore: 60 }),
    makeEmployee({ id: 'EMP-0002', name: 'Alice', performanceScore: 90 }),
    makeEmployee({ id: 'EMP-0003', name: 'Bob', performanceScore: 75 }),
  ];

  it('sorts by name ascending', () => {
    const result = sortEmployees(employees, 'name', 'asc');
    expect(result.map((e) => e.name)).toEqual(['Alice', 'Bob', 'Charlie']);
  });

  it('sorts by name descending', () => {
    const result = sortEmployees(employees, 'name', 'desc');
    expect(result.map((e) => e.name)).toEqual(['Charlie', 'Bob', 'Alice']);
  });

  it('sorts numerically by performance score', () => {
    const result = sortEmployees(employees, 'performance', 'asc');
    expect(result.map((e) => e.performanceScore)).toEqual([60, 75, 90]);
  });

  it('does not mutate the original array', () => {
    const copy = [...employees];
    sortEmployees(employees, 'name', 'desc');
    expect(employees).toEqual(copy);
  });
});
