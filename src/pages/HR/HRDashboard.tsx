import { useState } from 'react';
import { useApp } from '../../hooks/AppContext';
import { interns, mentors, getTasksByIntern } from '../../data/mockData';
import type { Task } from '../../data/types';
import ProgressBar from '../../components/ProgressBar';
import Layout from '../../components/Layout';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export default function HRDashboard() {
  const { resolveAlert, alerts: contextAlerts } = useApp();
  const [selectedInternId, setSelectedInternId] = useState<string | null>(null);
  const [tab, setTab] = useState<'dashboard' | 'alerts' | 'reports'>('dashboard');
  const activeAlerts = contextAlerts.filter(a => !a.resolved);

  const onTrackCount = interns.filter(i => i.status === 'on_track').length;
  const atRiskCount = interns.filter(i => i.status === 'at_risk').length;
  const behindCount = interns.filter(i => i.status === 'behind').length;
  const avgProgress = Math.round(interns.reduce((s, i) => s + i.overallProgress, 0) / interns.length);
  const totalTasks = interns.reduce((s, i) => s + getTasksByIntern(i.id).length, 0);
  const completedTasks = interns.reduce((s, i) => s + getTasksByIntern(i.id).filter((t: Task) => t.status === 'completed').length, 0);

  const roleData = [
    { name: '研发', count: interns.filter(i => i.role === '研发').length, fill: '#3B82F6' },
    { name: '产品', count: interns.filter(i => i.role === '产品').length, fill: '#10B981' },
    { name: '销售', count: interns.filter(i => i.role === '销售').length, fill: '#F59E0B' },
  ];

  const statusData = [
    { name: '正常', value: onTrackCount, color: '#10B981' },
    { name: '关注', value: atRiskCount, color: '#F59E0B' },
    { name: '落后', value: behindCount, color: '#EF4444' },
  ];

  const mentorData = mentors.map(m => {
    const mentees = interns.filter(i => i.mentorId === m.id);
    const avgP = mentees.length ? Math.round(mentees.reduce((s, i) => s + i.overallProgress, 0) / mentees.length) : 0;
    return { name: m.name, avgProgress: avgP, menteeCount: mentees.length, checkinRate: m.totalCheckins === 0 ? 0 : Math.round((m.completedCheckins / m.totalCheckins) * 100) };
  });

  return (
    <Layout title="👩‍💼 HR 管理驾驶舱" subtitle="全局视角 · 预警管理 · 数据分析">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {[
          { label: '实习生总数', value: String(interns.length), color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: '正常进度', value: String(onTrackCount), color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: '需关注', value: String(atRiskCount + behindCount), color: 'text-red-600', bg: 'bg-red-50' },
          { label: '平均进度', value: `${avgProgress}%`, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: '任务完成率', value: `${completedTasks}/${totalTasks}`, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map(card => (
          <div key={card.label} className={`card text-center ${card.bg} border-0`}>
            <div className={`text-3xl font-bold ${card.color}`}>{card.value}</div>
            <div className="text-xs text-gray-500 mt-1">{card.label}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6 w-fit">
        {[
          { key: 'dashboard' as const, label: '📊 数据看板' },
          { key: 'alerts' as const, label: `🚨 预警中心`, count: activeAlerts.length },
          { key: 'reports' as const, label: '📄 报表导出' },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === t.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {t.label}
            {t.count !== undefined && <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-red-500 text-white text-xs">{t.count}</span>}
          </button>
        ))}
      </div>

      {tab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-4">📊 各岗位实习生分布</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={roleData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" name="人数" radius={[8, 8, 0, 0]}>
                    {roleData.map((entry, idx) => <Cell key={idx} fill={entry.fill} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-4">🥧 状态分布</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                    {statusData.map((entry, idx) => <Cell key={idx} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">👨‍🏫 导师带教效能</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 px-2 font-medium text-gray-500">导师</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-500">部门</th>
                    <th className="text-center py-3 px-2 font-medium text-gray-500">学员数</th>
                    <th className="text-center py-3 px-2 font-medium text-gray-500">学员均分</th>
                    <th className="text-center py-3 px-2 font-medium text-gray-500">签到完成率</th>
                    <th className="text-center py-3 px-2 font-medium text-gray-500">导师评分</th>
                  </tr>
                </thead>
                <tbody>
                  {mentorData.map(m => (
                    <tr key={m.name} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 px-2 font-medium text-gray-900">{m.name}</td>
                      <td className="py-3 px-2 text-gray-500">{mentors.find(x => x.name === m.name)?.title}</td>
                      <td className="py-3 px-2 text-center">{m.menteeCount}</td>
                      <td className="py-3 px-2 text-center">{m.avgProgress}%</td>
                      <td className="py-3 px-2 text-center">
                        <span className={m.checkinRate >= 80 ? 'text-emerald-600' : m.checkinRate >= 50 ? 'text-amber-600' : 'text-red-600'}>
                          {m.checkinRate}%
                        </span>
                      </td>
                      <td className="py-3 px-2 text-center">
                        {mentors.find(x => x.name === m.name)?.rating ?? '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">🎓 全部实习生进度一览</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {interns.map(intern => (
                <div
                  key={intern.id}
                  onClick={() => setSelectedInternId(intern.id === selectedInternId ? null : intern.id)}
                  className={`card-hover cursor-pointer p-3 text-center ${selectedInternId === intern.id ? 'ring-2 ring-blue-500' : ''}`}
                >
                  <div className="text-2xl mb-1">{intern.avatar}</div>
                  <div className="text-sm font-medium text-gray-900 truncate">{intern.name}</div>
                  <div className="text-xs text-gray-400">{intern.role}</div>
                  <ProgressBar value={intern.overallProgress} size="sm" showLabel={false} />
                </div>
              ))}
            </div>
            {selectedInternId && (() => {
              const i = interns.find(x => x.id === selectedInternId)!;
              return (
                <div className="mt-4 p-4 bg-blue-50 rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{i.avatar}</span>
                    <div>
                      <span className="font-semibold">{i.name}</span>
                      <span className="text-sm text-gray-500 ml-2">{i.university} · {i.role} · Day{i.dayNumber}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    {i.skills.map(s => <ProgressBar key={s.name} value={s.progress} max={s.target} label={s.name} size="sm" />)}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {tab === 'alerts' && (
        <div className="space-y-4">
          {contextAlerts.length === 0 ? (
            <div className="card text-center text-emerald-600 py-8">✅ 无预警项，一切正常！</div>
          ) : (
            contextAlerts.map(alert => (
              <div key={alert.id} className={`card flex items-start justify-between ${alert.resolved ? 'opacity-50' : ''} border-l-4 ${alert.severity === 'high' ? 'border-l-red-500' : alert.severity === 'medium' ? 'border-l-amber-500' : 'border-l-blue-500'}`}>
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">
                    {alert.type === 'progress_stuck' ? '📉' : alert.type === 'overdue_task' ? '⏰' : alert.type === 'low_engagement' ? '😴' : '📭'}
                  </span>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-gray-900 text-sm">{alert.internName}</span>
                      <span className={`badge ${alert.severity === 'high' ? 'badge-red' : alert.severity === 'medium' ? 'badge-yellow' : 'badge-blue'}`}>
                        {alert.severity === 'high' ? '🔴 高' : alert.severity === 'medium' ? '🟡 中' : '🔵 低'}
                      </span>
                      {alert.resolved && <span className="badge-green">已解决</span>}
                    </div>
                    <p className="text-sm text-gray-700">{alert.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{alert.createdAt}</p>
                  </div>
                </div>
                {!alert.resolved && (
                  <button onClick={() => resolveAlert(alert.id)} className="btn-secondary text-xs !py-1">
                    标记已处理
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'reports' && (
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">📄 报表导出</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: '实习进度周报', desc: '本周20名实习生综合进度汇总', icon: '📊' },
              { title: '预警分析报告', desc: '风险实习生名单及原因分析', icon: '🚨' },
              { title: '导师带教报告', desc: '各导师带教学员情况对比', icon: '👨‍🏫' },
              { title: '适岗评估报告', desc: '实习生岗位匹配度分析', icon: '🎯' },
              { title: '转正预测报告', desc: '基于多维度数据的转正建议', icon: '🔮' },
              { title: '全量数据导出', desc: '导出所有实习生原始数据', icon: '📦' },
            ].map(report => (
              <div key={report.title} className="card-hover cursor-pointer">
                <div className="text-3xl mb-2">{report.icon}</div>
                <div className="font-medium text-gray-900 text-sm">{report.title}</div>
                <div className="text-xs text-gray-400 mt-1">{report.desc}</div>
                <button className="btn-secondary text-xs mt-3">📥 导出</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </Layout>
  );
}
