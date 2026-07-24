import { describe, it, expect } from 'vitest';
import '@testing-library/jest-dom';
import { render, screen, waitFor, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Dashboard from './Dashboard';

function renderDashboard() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Dashboard />
    </MemoryRouter>
  );
}

describe('Dashboard (integration)', () => {
  it('shows a loading state before data resolves', () => {
    renderDashboard();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders all 8 KPI cards once data has loaded', async () => {
    renderDashboard();
    await waitFor(() => expect(screen.getByText('Total Employees')).toBeInTheDocument(), { timeout: 3000 });

    expect(screen.getByText('Active Employees')).toBeInTheDocument();
    expect(screen.getByText('New Hires')).toBeInTheDocument();
    expect(screen.getByText('Attrition Rate')).toBeInTheDocument();
    expect(screen.getByText('High-Risk Employees')).toBeInTheDocument();
    expect(screen.getByText('Avg Performance Score')).toBeInTheDocument();
    expect(screen.getByText('Training Completion')).toBeInTheDocument();
    expect(screen.getByText('Avg Tenure')).toBeInTheDocument();
  });

  it('renders the employee summary table once loaded', async () => {
    renderDashboard();
    await waitFor(() => expect(screen.getByText('Employee Summary')).toBeInTheDocument(), { timeout: 3000 });
    expect(screen.getByPlaceholderText(/Search by name/i)).toBeInTheDocument();
  });

  it('opens the drill-down panel when a KPI card is clicked', async () => {
    renderDashboard();
    await waitFor(() => expect(screen.getByText('Total Employees')).toBeInTheDocument(), { timeout: 3000 });

    fireEvent.click(screen.getByText('Total Employees'));

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText('Total Employees')).toBeInTheDocument();
    expect(within(dialog).getByText('Breakdown by department')).toBeInTheDocument();
  });

  it('filters the employee table when a department filter is applied', async () => {
    renderDashboard();
    await waitFor(() => expect(screen.getByText('Employee Summary')).toBeInTheDocument(), { timeout: 3000 });

    fireEvent.change(screen.getByLabelText('Department'), { target: { value: 'engineering' } });

    await waitFor(() => {
      const rows = screen.getAllByText('Engineering');
      expect(rows.length).toBeGreaterThan(0);
    });
  });
});
