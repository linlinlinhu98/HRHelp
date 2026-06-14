import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { AppRole, Intern, Task, Feedback, AlertItem } from '../data/types';
import { interns as initialInterns, tasks as initialTasks, feedbacks as initialFeedbacks, alerts as initialAlerts } from '../data/mockData';

interface AppState {
  role: AppRole;
  setRole: (role: AppRole) => void;
  selectedInternId: string | null;
  setSelectedInternId: (id: string | null) => void;
  interns: Intern[];
  tasks: Task[];
  feedbacks: Feedback[];
  alerts: AlertItem[];
  addFeedback: (fb: Feedback) => void;
  updateTaskStatus: (taskId: string, status: Task['status']) => void;
  resolveAlert: (alertId: string) => void;
  getInternTasks: (internId: string) => Task[];
  getInternFeedbacks: (internId: string) => Feedback[];
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<AppRole>('intern');
  const [selectedInternId, setSelectedInternId] = useState<string | null>('i01');
  const [interns] = useState<Intern[]>(initialInterns);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(initialFeedbacks);
  const [alerts, setAlerts] = useState<AlertItem[]>(initialAlerts);

  const addFeedback = useCallback((fb: Feedback) => {
    setFeedbacks(prev => [fb, ...prev]);
  }, []);

  const updateTaskStatus = useCallback((taskId: string, status: Task['status']) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status, ...(status === 'completed' ? { completedDate: new Date().toISOString().split('T')[0] } : {}) } : t));
  }, []);

  const resolveAlert = useCallback((alertId: string) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, resolved: true } : a));
  }, []);

  const getInternTasks = useCallback((internId: string) => {
    return tasks.filter(t => t.internId === internId);
  }, [tasks]);

  const getInternFeedbacks = useCallback((internId: string) => {
    return feedbacks.filter(f => f.internId === internId);
  }, [feedbacks]);

  return (
    <AppContext.Provider value={{
      role, setRole, selectedInternId, setSelectedInternId,
      interns, tasks, feedbacks, alerts,
      addFeedback, updateTaskStatus, resolveAlert,
      getInternTasks, getInternFeedbacks,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
