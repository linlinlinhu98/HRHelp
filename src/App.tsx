import { AppProvider, useApp } from './hooks/AppContext';
import AIAssistant from './components/AIAssistant';
import InternDashboard from './pages/Intern/InternDashboard';
import MentorDashboard from './pages/Mentor/MentorDashboard';
import HRDashboard from './pages/HR/HRDashboard';
import RecruiterDashboard from './pages/Recruiter/RecruiterDashboard';
import ManagerDashboard from './pages/Manager/ManagerDashboard';

function RoleRouter() {
  const { role } = useApp();

  switch (role) {
    case 'intern':
      return <InternDashboard />;
    case 'mentor':
      return <MentorDashboard />;
    case 'hr':
      return <HRDashboard />;
    case 'recruiter':
      return <RecruiterDashboard />;
    case 'manager':
      return <ManagerDashboard />;
    default:
      return <InternDashboard />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <RoleRouter />
      <AIAssistant />
    </AppProvider>
  );
}
