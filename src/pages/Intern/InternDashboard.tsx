import { useApp } from '../../hooks/AppContext';
import { interns, getAverageRating, getCompletionRate } from '../../data/mockData';
import { MILESTONES } from '../../data/types';
import type { Task, Feedback } from '../../data/types';
import ProgressBar from '../../components/ProgressBar';
import Layout from '../../components/Layout';
import { useState } from 'react';

export default function InternDashboard() {
  const { selectedInternId, setSelectedInternId, updateTaskStatus, addFeedback, getInternTasks, getInternFeedbacks } = useApp();
  const intern = interns.find(i => i.id === selectedInternId);
  const [activeTab, setActiveTab] = useState<'roadmap' | 'tasks' | 'feedback'>('roadmap');
  const [newCheckin, setNewCheckin] = useState('');

  if (!intern) {
    return (
      <Layout title="实习生工作台" subtitle="选择你的身份开始">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {interns.map(i => (
            <div key={i.id} onClick={() => setSelectedInternId(i.id)} className="card-hover cursor-pointer text-center py-8">
              <span className="text-4xl block mb-2">{i.avatar}</span>
              <div className="font-medium text-gray-900 text-sm">{i.name}</div>
              <div className="text-xs text-gray-400">{i.role}</div>
            </div>
          ))}
        </div>
      </Layout>
    );
  }

  const tasks = getInternTasks(intern.id);
  const feedbacks = getInternFeedbacks(intern.id);
  const completionRate = getCompletionRate(intern.id);
  const avgRating = getAverageRating(intern.id);

  const pendingTasks = tasks.filter((t: Task) => t.status !== 'completed');
  const completedTasks = tasks.filter((t: Task) => t.status === 'completed');

  const handleSubmitCheckin = () => {
    if (!newCheckin.trim()) return;
    addFeedback({
      id: 'fb-' + Date.now(),
      internId: intern.id,
      mentorId: intern.mentorId,
      type: 'weekly_checkin',
      weekNumber: Math.ceil(intern.dayNumber / 7),
      content: newCheckin,
      strengths: [],
      improvements: [],
      rating: 0,
      createdAt: new Date().toISOString().split('T')[0],
    });
    setNewCheckin('');
  };

  return (
    <Layout title={`${intern.avatar} ${intern.name} 的工作台`} subtitle={`${intern.university} · ${intern.major} · ${intern.role}岗位 · 入职第${intern.dayNumber}天`}>
      {/* Status Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-600">{intern.overallProgress}%</div>
          <div className="text-xs text-gray-500 mt-1">综合进度</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-emerald-600">{completionRate}%</div>
          <div className="text-xs text-gray-500 mt-1">任务完成率</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-amber-600">{avgRating > 0 ? avgRating : '-'}</div>
          <div className="text-xs text-gray-500 mt-1">评价均分</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-purple-600">{intern.dayNumber}</div>
          <div className="text-xs text-gray-500 mt-1">已入职天数</div>
        </div>
      </div>

      {/* Tab nav */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6 w-fit">
        {[
          { key: 'roadmap' as const, label: '🗺️ 成长路线图' },
          { key: 'tasks' as const, label: '✅ 我的任务', count: pendingTasks.length },
          { key: 'feedback' as const, label: '📝 反馈记录', count: feedbacks.length },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
            {tab.count !== undefined && <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-gray-200 text-xs">{tab.count}</span>}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'roadmap' && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">📊 技能雷达</h3>
            <div className="space-y-3">
              {intern.skills.map(skill => (
                <div key={skill.name}>
                  <ProgressBar value={skill.progress} max={skill.target} label={skill.name} size="md" />
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">🗺️ 30-60-90 成长路线图</h3>
            <div className="space-y-0">
              {MILESTONES.map((ms, idx) => {
                const isCurrent = ms.stage === intern.stage;
                const isPast = MILESTONES.findIndex(m => m.stage === intern.stage) > idx;
                return (
                  <div key={ms.stage} className={`relative flex gap-4 pb-6 ${idx < MILESTONES.length - 1 ? 'border-l-2 ml-[11px] pl-6' : 'ml-[11px] pl-6'} ${isPast ? 'border-emerald-400' : 'border-gray-200'}`}>
                    {idx < MILESTONES.length && (
                      <div className={`absolute -left-[7px] w-4 h-4 rounded-full border-2 ${isPast ? 'bg-emerald-400 border-emerald-400' : isCurrent ? 'bg-blue-500 border-blue-500 ring-4 ring-blue-100' : 'bg-white border-gray-300'}`} />
                    )}
                    <div className={`flex-1 ${isCurrent ? '' : 'opacity-60'}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-900">{ms.name}</span>
                        <span className="text-xs text-gray-400">{ms.dayRange}</span>
                        {isCurrent && <span className="badge-blue">📍 当前位置</span>}
                        {isPast && <span className="badge-green">✅ 已完成</span>}
                      </div>
                      <ul className="space-y-1 mt-2">
                        {ms.goals.map((g, i) => (
                          <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                            <span className="text-gray-300 mt-0.5">○</span>
                            {g}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'tasks' && (
        <div className="space-y-4">
          {pendingTasks.length > 0 && (
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-3">📌 待办任务 ({pendingTasks.length})</h3>
              <div className="space-y-3">
                {pendingTasks.map((task: Task) => (
                  <div key={task.id} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`badge ${task.category === 'practice' ? 'badge-blue' : task.category === 'learning' ? 'badge-purple' : 'badge-yellow'}`}>
                          {task.category === 'practice' ? '实践' : task.category === 'learning' ? '学习' : '评估'}
                        </span>
                        <span className="font-medium text-gray-900 text-sm">{task.title}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{task.description}</p>
                      <p className="text-xs text-gray-400 mt-1">📅 截止：{task.dueDate}</p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      {task.status === 'pending' && (
                        <button onClick={() => updateTaskStatus(task.id, 'in_progress')} className="btn-primary text-xs !py-1">
                          开始
                        </button>
                      )}
                      {task.status === 'in_progress' && (
                        <button onClick={() => updateTaskStatus(task.id, 'completed')} className="btn-primary text-xs !py-1 !bg-emerald-600">
                          完成
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {completedTasks.length > 0 && (
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-3">✅ 已完成 ({completedTasks.length})</h3>
              <div className="space-y-2">
                {completedTasks.map((task: Task) => (
                  <div key={task.id} className="flex items-center gap-3 p-2 text-sm">
                    <span className="text-emerald-500">✅</span>
                    <span className="text-gray-700">{task.title}</span>
                    <span className="text-xs text-gray-400">{task.completedDate}</span>
                    {task.score && (
                      <span className="ml-auto">
                        {'⭐'.repeat(task.score)}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'feedback' && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-3">✍️ 本周自检 / 周报</h3>
            <textarea
              value={newCheckin}
              onChange={e => setNewCheckin(e.target.value)}
              placeholder="写下你这周的收获、遇到的问题、下周计划..."
              className="w-full border border-gray-200 rounded-xl p-3 text-sm min-h-[100px] outline-none focus:border-blue-300 focus:ring-1 focus:ring-blue-300 resize-y"
            />
            <button onClick={handleSubmitCheckin} disabled={!newCheckin.trim()} className="btn-primary mt-2">提交周报</button>
          </div>

          {feedbacks.length === 0 ? (
            <div className="card text-center text-gray-400 py-8">暂无反馈记录</div>
          ) : (
            feedbacks.map((fb: Feedback) => (
              <div key={fb.id} className="card">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`badge ${fb.type === 'weekly_checkin' ? 'badge-blue' : fb.type === 'monthly_review' ? 'badge-purple' : 'badge-green'}`}>
                      {fb.type === 'weekly_checkin' ? '周报' : fb.type === 'monthly_review' ? '月评' : '里程碑'}
                    </span>
                    <span className="text-sm text-gray-500">第{fb.weekNumber}周 · {fb.createdAt}</span>
                  </div>
                  <div className="flex items-center">
                    {'⭐'.repeat(fb.rating)}{'☆'.repeat(5 - fb.rating)}
                  </div>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{fb.content}</p>
                {fb.strengths.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {fb.strengths.map((s, i) => <span key={i} className="badge-green text-xs">{s}</span>)}
                  </div>
                )}
                {fb.improvements.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {fb.improvements.map((s, i) => <span key={i} className="badge-yellow text-xs">{s}</span>)}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </Layout>
  );
}
