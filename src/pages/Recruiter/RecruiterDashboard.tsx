import { interns, getAverageRating, getCompletionRate, getFeedbacksByIntern } from '../../data/mockData';
import type { Intern } from '../../data/types';
import Layout from '../../components/Layout';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { useState } from 'react';

export default function RecruiterDashboard() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const getFitScore = (intern: Intern) => {
    const progressScore = intern.overallProgress * 0.4;
    const completionScore = getCompletionRate(intern.id) * 0.35;
    const ratingScore = (getAverageRating(intern.id) / 5) * 100 * 0.25;
    return Math.round(progressScore + completionScore + (ratingScore || 0));
  };

  const fitData = interns.map(i => ({
    name: i.name,
    fitScore: getFitScore(i),
    role: i.role,
    avatar: i.avatar,
    status: i.status,
    intern: i,
  })).sort((a, b) => b.fitScore - a.fitScore);

  const predictRetention = (intern: Intern) => {
    const score = getFitScore(intern);
    if (score >= 75) return { level: '高', color: 'text-emerald-600', bg: 'bg-emerald-50', pct: score };
    if (score >= 50) return { level: '中', color: 'text-amber-600', bg: 'bg-amber-50', pct: score };
    return { level: '低', color: 'text-red-600', bg: 'bg-red-50', pct: score };
  };

  const highRetention = fitData.filter(f => predictRetention(f.intern).level === '高').length;
  const midRetention = fitData.filter(f => predictRetention(f.intern).level === '中').length;
  const lowRetention = fitData.filter(f => predictRetention(f.intern).level === '低').length;

  const selectedIntern = interns.find(i => i.id === selectedId);

  const radarData = selectedIntern
    ? selectedIntern.skills.map(s => ({ skill: s.name, current: s.progress, target: s.target }))
    : [];

  return (
    <Layout title="🎯 招聘视角 — 适岗评估" subtitle="实习生适岗情况 · 转正潜力分析 · 人才漏斗">
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="card text-center bg-emerald-50 border-0">
          <div className="text-3xl font-bold text-emerald-600">{highRetention}</div>
          <div className="text-xs text-gray-500 mt-1">高留存潜力</div>
        </div>
        <div className="card text-center bg-amber-50 border-0">
          <div className="text-3xl font-bold text-amber-600">{midRetention}</div>
          <div className="text-xs text-gray-500 mt-1">中等留存潜力</div>
        </div>
        <div className="card text-center bg-red-50 border-0">
          <div className="text-3xl font-bold text-red-600">{lowRetention}</div>
          <div className="text-xs text-gray-500 mt-1">低留存潜力</div>
        </div>
        <div className="card text-center bg-blue-50 border-0">
          <div className="text-3xl font-bold text-blue-600">{Math.round(fitData.reduce((s, f) => s + f.fitScore, 0) / fitData.length)}</div>
          <div className="text-xs text-gray-500 mt-1">平均适岗分</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">🏆 适岗评分排名</h3>
            <div className="space-y-2">
              {fitData.map((item, idx) => (
                <div
                  key={item.name}
                  onClick={() => setSelectedId(item.intern.id === selectedId ? null : item.intern.id)}
                  className={`p-3 rounded-lg cursor-pointer transition-all flex items-center gap-3 ${
                    selectedId === item.intern.id ? 'bg-blue-50 ring-1 ring-blue-300' : 'hover:bg-gray-50'
                  }`}
                >
                  <span className="text-lg font-bold text-gray-300 w-6">{idx + 1}</span>
                  <span className="text-xl">{item.avatar}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900 truncate">{item.name}</div>
                    <div className="text-xs text-gray-400">{item.role}</div>
                  </div>
                  <span className={`font-bold text-sm ${item.fitScore >= 75 ? 'text-emerald-600' : item.fitScore >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                    {item.fitScore}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          {!selectedIntern ? (
            <div className="card text-center text-gray-400 py-16">👈 选择一位实习生查看适岗详情</div>
          ) : (
            <div className="space-y-4">
              <div className="card">
                <div className="flex items-center gap-4">
                  <span className="text-5xl">{selectedIntern.avatar}</span>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">{selectedIntern.name}</h3>
                    <p className="text-sm text-gray-500">{selectedIntern.university} · {selectedIntern.major}</p>
                    <p className="text-sm text-gray-500">{selectedIntern.role}岗位 · 入职第{selectedIntern.dayNumber}天</p>
                    <div className="flex gap-2 mt-2">
                      <span className={`badge ${selectedIntern.status === 'on_track' ? 'badge-green' : selectedIntern.status === 'at_risk' ? 'badge-yellow' : 'badge-red'}`}>
                        {selectedIntern.status === 'on_track' ? '正常' : selectedIntern.status === 'at_risk' ? '关注' : '落后'}
                      </span>
                      {(() => {
                        const pred = predictRetention(selectedIntern);
                        return <span className={`badge ${pred.bg} ${pred.color}`}>转正潜力：{pred.level}</span>;
                      })()}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-600">{getFitScore(selectedIntern)}</div>
                    <div className="text-xs text-gray-400">适岗评分</div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-2">🎯 能力雷达图</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="skill" tick={{ fontSize: 12 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar name="当前水平" dataKey="current" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
                    <Radar name="目标水平" dataKey="target" stroke="#9CA3AF" fill="#9CA3AF" fillOpacity={0.1} strokeDasharray="4 4" />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="card text-center">
                  <div className="text-2xl font-bold text-blue-600">{getCompletionRate(selectedIntern.id)}%</div>
                  <div className="text-xs text-gray-500">任务完成率</div>
                </div>
                <div className="card text-center">
                  <div className="text-2xl font-bold text-amber-600">{(getAverageRating(selectedIntern.id) > 0 ? getAverageRating(selectedIntern.id) : '-')}</div>
                  <div className="text-xs text-gray-500">评价均分</div>
                </div>
                <div className="card text-center">
                  <div className="text-2xl font-bold text-purple-600">{selectedIntern.overallProgress}%</div>
                  <div className="text-xs text-gray-500">综合进度</div>
                </div>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-2">📝 近期评价摘要</h3>
                {getFeedbacksByIntern(selectedIntern.id).length === 0 ? (
                  <p className="text-sm text-gray-400">暂无评价记录</p>
                ) : (
                  getFeedbacksByIntern(selectedIntern.id).slice(0, 2).map(fb => (
                    <div key={fb.id} className="border-b border-gray-50 last:border-0 py-2">
                      <div className="text-sm text-gray-700">{fb.content.slice(0, 200)}</div>
                      <div className="text-xs text-gray-400 mt-1">
                        第{fb.weekNumber}周 · 评分：{'⭐'.repeat(fb.rating)}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
