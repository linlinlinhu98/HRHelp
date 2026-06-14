import type { ReactNode } from 'react';
import RoleSwitcher from './RoleSwitcher';
import { useApp } from '../hooks/AppContext';
import { APP_ROLES } from '../data/types';

interface LayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export default function Layout({ children, title, subtitle }: LayoutProps) {
  const { role, selectedInternId, setSelectedInternId, interns } = useApp();
  const roleInfo = APP_ROLES.find(r => r.key === role);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔋</span>
            <div>
              <h1 className="text-lg font-bold text-gray-900 tracking-tight">实习能量站</h1>
              <p className="text-xs text-gray-400 -mt-0.5">业务部新人成长导航</p>
            </div>
          </div>

          <RoleSwitcher />

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">
              当前视角：<span className="font-semibold text-gray-700">{roleInfo?.icon} {roleInfo?.label}</span>
            </span>
          </div>
        </div>
      </header>

      {/* Intern selector bar (visible for mentor/hr views) */}
      {(role === 'mentor' || role === 'hr') && (
        <div className="bg-white border-b border-gray-100 px-4 sm:px-6 py-2 overflow-x-auto">
          <div className="max-w-7xl mx-auto flex items-center gap-2">
            <span className="text-xs text-gray-400 whitespace-nowrap">快速切换学员：</span>
            {interns.map(intern => (
              <button
                key={intern.id}
                onClick={() => setSelectedInternId(intern.id)}
                className={`px-2.5 py-1 rounded-lg text-xs whitespace-nowrap transition-all ${
                  selectedInternId === intern.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {intern.avatar} {intern.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 animate-fade-in">
        {(title || subtitle) && (
          <div className="mb-6">
            {title && <h2 className="text-2xl font-bold text-gray-900">{title}</h2>}
            {subtitle && <p className="text-gray-500 mt-1">{subtitle}</p>}
          </div>
        )}
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-4 text-center text-xs text-gray-400">
        实习能量站 · 业务部新人成长导航智能看板 · Demo v1.0
      </footer>
    </div>
  );
}
