import { useState } from 'react';
import { useApp } from '../../hooks/AppContext';
import { interns, mentors } from '../../data/mockData';
import type { Task, Feedback } from '../../data/types';
import ProgressBar from '../../components/ProgressBar';
import Layout from '../../components/Layout';

export default function MentorDashboard() {
  const { selectedInternId, setSelectedInternId, addFeedback, getInternTasks, getInternFeedbacks } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'assign' | 'evaluate'>('overview');
  const [evalForm, setEvalForm] = useState({ content: '', strengths: '', improvements: '', rating: 3 });
  const [currentMentorId, setCurrentMentorId] = useState<string>(mentors[0].id);

  const currentMentor = mentors.find(m => m.id === currentMentorId)!;
  const myMentees = interns.filter(i => i.mentorId === currentMentorId);
  const selectedIntern = interns.find(i => i.id === selectedInternId);
  const menteeTasks = selectedIntern ? getInternTasks(selectedIntern.id) : [];
  const menteeFeedbacks = selectedIntern ? getInternFeedbacks(selectedIntern.id) : [];

  const statusCounts = {
    on_track: myMentees.filter(i => i.status === 'on_track').length,
    at_risk: myMentees.filter(i => i.status === 'at_risk').length,
    behind: myMentees.filter(i => i.status === 'behind').length,
  };

  const handleSubmitEvaluation = () => {
    if (!selectedIntern || !evalForm.content.trim()) return;
    addFeedback({
      id: 'fb-' + Date.now(),
      internId: selectedIntern.id,
      mentorId: selectedIntern.mentorId,
      type: 'weekly_checkin',
      weekNumber: Math.ceil(selectedIntern.dayNumber / 7),
      content: evalForm.content,
      strengths: evalForm.strengths.split(/[,，、]/).filter(Boolean).map(s => s.trim()),
      improvements: evalForm.improvements.split(/[,，、]/).filter(Boolean).map(s => s.trim()),
      rating: evalForm.rating,
      createdAt: new Date().toISOString().split('T')[0],
    });
    setEvalForm({ content: '', strengths: '', improvements: '', rating: 3 });
  };

  return (
    <Layout title="👨‍🏫 导师工作台" subtitle={`${currentMentor.name} · ${currentMentor.title} · ${myMentees.length} 名学员`}>
      {/* Mentor selector */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm text-gray-500">当前导师：</span>
        <select
          value={currentMentorId}
          onChange={e => { setCurrentMentorId(e.target.value); setSelectedInternId(mentors.find(m => m.id === e.target.value)?.menteeIds[0] || null); }}
          className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-blue-300"
        >
          {mentors.map(m => (
            <option key={m.id} value={m.id}>{m.name} — {m.title} ({m.menteeIds.length}学员)</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card text-center border-l-4 border-l-emerald-400">
          <div className="text-3xl font-bold text-emerald-600">{statusCounts.on_track}</div>
          <div className="text-sm text-gray-500">进度正常</div>
        </div>
        <div className="card text-center border-l-4 border-l-amber-400">
          <div className="text-3xl font-bold text-amber-600">{statusCounts.at_risk}</div>
          <div className="text-sm text-gray-500">需要关注</div>
        </div>
        <div className="card text-center border-l-4 border-l-red-400">
          <div className="text-3xl font-bold text-red-600">{statusCounts.behind}</div>
          <div className="text-sm text-gray-500">进度落后</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-2">
          <h3 className="font-semibold text-gray-900 text-sm mb-2">学员列表 ({myMentees.length})</h3>
          {myMentees.map(intern => (
            <div
              key={intern.id}
              onClick={() => setSelectedInternId(intern.id)}
              className={`card-hover cursor-pointer p-3 flex items-center gap-3 ${selectedInternId === intern.id ? 'ring-2 ring-blue-500' : ''}`}
            >
              <span className="text-xl">{intern.avatar}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-medium text-gray-900 truncate">{intern.name}</span>
                  <span className={`badge text-[10px] ${intern.status === 'on_track' ? 'badge-green' : intern.status === 'at_risk' ? 'badge-yellow' : 'badge-red'}`}>
                    {intern.status === 'on_track' ? '正常' : intern.status === 'at_risk' ? '关注' : '落后'}
                  </span>
                </div>
                <div className="text-xs text-gray-400">{intern.role} · Day {intern.dayNumber}</div>
                <ProgressBar value={intern.overallProgress} size="sm" showLabel={false} />
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-3">
          {!selectedIntern ? (
            <div className="card text-center text-gray-400 py-16">👈 选择一位学员查看详情</div>
          ) : (
            <>
              <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-4 w-fit">
                {[
                  { key: 'overview' as const, label: '📊 学情概览' },
                  { key: 'assign' as const, label: '📋 任务管理' },
                  { key: 'evaluate' as const, label: '✍️ 写评价' },
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <div className="card">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-4xl">{selectedIntern.avatar}</span>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{selectedIntern.name}</h3>
                        <p className="text-sm text-gray-500">{selectedIntern.university} · {selectedIntern.major}</p>
                        <p className="text-xs text-gray-400">{selectedIntern.role} · 入职第{selectedIntern.dayNumber}天 · 综合进度{selectedIntern.overallProgress}%</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {selectedIntern.skills.map(skill => (
                        <div key={skill.name}>
                          <ProgressBar value={skill.progress} max={skill.target} label={skill.name} size="md" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card">
                    <h3 className="font-semibold text-gray-900 mb-3">📝 近期反馈</h3>
                    {menteeFeedbacks.length === 0 ? (
                      <p className="text-sm text-gray-400">暂无反馈记录</p>
                    ) : (
                      menteeFeedbacks.slice(0, 3).map((fb: Feedback) => (
                        <div key={fb.id} className="border-b border-gray-50 last:border-0 py-2">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs text-gray-400">第{fb.weekNumber}周 · {fb.createdAt}</span>
                            <span>{'⭐'.repeat(fb.rating)}</span>
                          </div>
                          <p className="text-sm text-gray-700">{fb.content.slice(0, 150)}...</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'assign' && (
                <div className="card">
                  <h3 className="font-semibold text-gray-900 mb-4">📋 {selectedIntern.name} 的任务</h3>
                  <div className="space-y-2">
                    {menteeTasks.map((task: Task) => (
                      <div key={task.id} className={`p-3 rounded-lg flex items-center justify-between ${task.status === 'completed' ? 'bg-emerald-50' : task.status === 'in_progress' ? 'bg-blue-50' : 'bg-gray-50'}`}>
                        <div className="flex items-center gap-3">
                          <span className="text-lg">
                            {task.status === 'completed' ? '✅' : task.status === 'in_progress' ? '🔄' : '⏳'}
                          </span>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{task.title}</div>
                            <div className="text-xs text-gray-400">截止：{task.dueDate}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`badge ${task.category === 'practice' ? 'badge-blue' : 'badge-purple'}`}>
                            {task.category === 'practice' ? '实践' : '学习'}
                          </span>
                          {task.status === 'completed' && task.score && (
                            <span className="text-yellow-500">{'⭐'.repeat(task.score)}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'evaluate' && (
                <div className="card">
                  <h3 className="font-semibold text-gray-900 mb-4">✍️ 为 {selectedIntern.name} 写评价</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1">评价内容</label>
                      <textarea
                        value={evalForm.content}
                        onChange={e => setEvalForm(prev => ({ ...prev, content: e.target.value }))}
                        placeholder="描述本周表现、亮点、待改进点..."
                        className="w-full border border-gray-200 rounded-xl p-3 text-sm min-h-[120px] outline-none focus:border-blue-300 focus:ring-1 focus:ring-blue-300 resize-y"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">亮点（逗号分隔）</label>
                        <input
                          value={evalForm.strengths}
                          onChange={e => setEvalForm(prev => ({ ...prev, strengths: e.target.value }))}
                          placeholder="主动沟通, 代码质量高"
                          className="w-full border border-gray-200 rounded-xl p-2.5 text-sm outline-none focus:border-blue-300 focus:ring-1 focus:ring-blue-300"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">待改进（逗号分隔）</label>
                        <input
                          value={evalForm.improvements}
                          onChange={e => setEvalForm(prev => ({ ...prev, improvements: e.target.value }))}
                          placeholder="时间管理, 主动提问"
                          className="w-full border border-gray-200 rounded-xl p-2.5 text-sm outline-none focus:border-blue-300 focus:ring-1 focus:ring-blue-300"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1">评分：{evalForm.rating}分</label>
                      <input
                        type="range"
                        min="1" max="5"
                        value={evalForm.rating}
                        onChange={e => setEvalForm(prev => ({ ...prev, rating: Number(e.target.value) }))}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>1分</span><span>3分</span><span>5分</span>
                      </div>
                    </div>
                    <button onClick={handleSubmitEvaluation} disabled={!evalForm.content.trim()} className="btn-primary">
                      📩 提交评价
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}
