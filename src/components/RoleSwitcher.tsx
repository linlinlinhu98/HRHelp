import { useApp } from '../hooks/AppContext';
import { APP_ROLES } from '../data/types';

export default function RoleSwitcher() {
  const { role, setRole } = useApp();

  return (
    <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
      {APP_ROLES.map(r => (
        <button
          key={r.key}
          onClick={() => setRole(r.key)}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
            role === r.key
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <span className="text-base">{r.icon}</span>
          <span className="hidden sm:inline">{r.label}</span>
        </button>
      ))}
    </div>
  );
}
