import { useCallback, useEffect, useState } from 'react';
import { mockEmployees } from '../data/mockEmployees';
import type { Employee, FetchState } from '../types';

interface UseEmployeeDataResult {
  employees: Employee[];
  state: FetchState;
  error: string | null;
  refetch: () => void;
}

// Simulates a network call to a workforce API. Reused by the dashboard and any
// other page that needs the employee dataset, so loading/error handling stays
// consistent across the app.
export function useEmployeeData(simulateErrorRate = 0): UseEmployeeDataResult {
  const [state, setState] = useState<FetchState>('loading');
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const load = useCallback(() => {
    setState('loading');
    setError(null);

    const timer = window.setTimeout(() => {
      if (simulateErrorRate > 0 && Math.random() < simulateErrorRate) {
        setError('Unable to reach the workforce data service. Please try again.');
        setState('error');
        return;
      }
      setEmployees(mockEmployees);
      setState(mockEmployees.length === 0 ? 'empty' : 'success');
    }, 550);

    return () => window.clearTimeout(timer);
  }, [simulateErrorRate]);

  useEffect(() => {
    const cancel = load();
    return cancel;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt]);

  const refetch = useCallback(() => setAttempt((a) => a + 1), []);

  return { employees, state, error, refetch };
}
