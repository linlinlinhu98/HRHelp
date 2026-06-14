import type { Intern } from '../data/types';
import ProgressBar from './ProgressBar';
import { getCompletionRate, getAverageRating } from '../data/mockData';

interface InternCardProps {
  intern: Intern;
  onClick?: () => void;
  selected?: boolean;
  compact?: boolean;
}

export default function InternCard({ intern, onClick, selected, compact }: InternCardProps) {
  const completionRate = getCompletionRate(intern.id);
  const avgRating = getAverageRating(intern.id);

  const statusColors = {
    on_track: { bg: 'bg-emerald-50 border-emerald-200', badge: 'badge-green', label: '正常' },
    at_risk: { bg: 'bg-amber-50 border-amber-200', badge: 'badge-yellow', label: '关注' },
    behind: { bg: 'bg-red-50 border-red-200', badge: 'badge-red', label: '落后' },
  };
  const sc = statusColors[intern.status];

  if (compact) {
    return (
      <div
        onClick={onClick}
        className={`card-hover cursor-pointer flex items-center gap-3 p-4 ${selected ? 'ring-2 ring-blue-500' : ''}`}
      >
        <span className="text-2xl">{intern.avatar}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-900 text-sm truncate">{intern.name}</span>
            <span className={sc.badge}>{sc.label}</span>
          </div>
          <div className="text-xs text-gray-400">{intern.university} · {intern.role}</div>
          <ProgressBar value={intern.overallProgress} size="sm" showLabel={false} />
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`card-hover cursor-pointer transition-all ${selected ? 'ring-2 ring-blue-500 shadow-md' : ''}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{intern.avatar}</span>
          <div>
            <h3 className="font-semibold text-gray-900">{intern.name}</h3>
            <p className="text-sm text-gray-500">{intern.university}</p>
            <p className="text-xs text-gray-400">{intern.major} · {intern.role}</p>
          </div>
        </div>
        <span className={sc.badge}>{sc.label}</span>
      </div>

      <ProgressBar value={intern.overallProgress} size="md" label="综合进度" />

      <div className="flex justify-between mt-3 text-xs text-gray-500">
        <span>任务完成率：<b className="text-gray-700">{completionRate}%</b></span>
        <span>评价均分：<b className="text-gray-700">{avgRating || '-'}</b></span>
        <span>入职第 <b className="text-gray-700">{intern.dayNumber}</b> 天</span>
      </div>
    </div>
  );
}
