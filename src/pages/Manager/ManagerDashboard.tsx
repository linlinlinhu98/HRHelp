import { interns, getCompletionRate, getAverageRating, getTasksByIntern } from '../../data/mockData';
import type { Intern, Task } from '../../data/types';
import Layout from '../../components/Layout';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line } from 'recharts';

export default function ManagerDashboard() {
  const onTrack = interns.filter(i => i.status === 'on_track').length;
  const avgProgress = Math.round(interns.reduce((s, i) => s + i.overallProgress, 0) / interns.length);

  function getFitScore(intern: Intern) {
    return Math.round(intern.overallProgress * 0.4 + getCompletionRate(intern.id) * 0.35 + (getAverageRating(intern.id) / 5) * 100 * 0.25);
  }

  const avgFitScore = Math.round(interns.reduce((s, i) => s + getFitScore(i), 0) / interns.length);
  const totalTasksDone = interns.reduce((s, i) => s + getTasksByIntern(i.id).filter((t: Task) => t.status === 'completed').length, 0);
  const totalTasks = interns.reduce((s, i) => s + getTasksByIntern(i.id).length, 0);

  const deptData = [
    { name: '研发部', interns: interns.filter(i => i.role === '研发').length, avgProgress: Math.round(interns.filter(i => i.role === '研发').reduce((s, i) => s + i.overallProgress, 0) / interns.filter(i => i.role === '研发').length) },
    { name: '产品部', interns: interns.filter(i => i.role === '产品').length, avgProgress: Math.round(interns.filter(i => i.role === '产品').reduce((s, i) => s + i.overallProgress, 0) / interns.filter(i => i.role === '产品').length) },
    { name: '销售部', interns: interns.filter(i => i.role === '销售').length, avgProgress: Math.round(interns.filter(i => i.role === '销售').reduce((s, i) => s + i.overallProgress, 0) / interns.filter(i => i.role === '销售').length) },
  ];

  const weeklyTrend = [
    { week: 'W1', 研发: 10, 产品: 8, 销售: 7 },
    { week: 'W2', 研发: 18, 产品: 14, 销售: 12 },
    { week: 'W3', 研发: 28, 产品: 22, 销售: 20 },
    { week: 'W4', 研发: 38, 产品: 32, 销售: 30 },
    { week: 'W5', 研发: 48, 产品: 42, 销售: 40 },
  ];

  const stageData = [
    { name: '适应期', value: interns.filter(i => i.stage === 'adaptation').length, color: '#3B82F6' },
    { name: '学习期', value: interns.filter(i => i.stage === 'learning').length, color: '#10B981' },
    { name: '实践期', value: interns.filter(i => i.stage === 'practice').length, color: '#F59E0B' },
    { name: '贡献期', value: interns.filter(i => i.stage === 'contribution').length, color: '#8B5CF6' },
  ];

  const ranked = [...interns].map(i => ({ ...i, fit: getFitScore(i) })).sort((a, b) => b.fit - a.fit);
  const top3 = ranked.slice(0, 3);
  const bottom3 = ranked.slice(-3);

  return (
    <Layout title="📊 主管驾驶舱" subtitle="全景视图 · 投入产出 · 培养体系效能">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {[
          { label: '正常率', value: `${Math.round(onTrack/interns.length*100)}%`, sub: `${onTrack}/${interns.length}人`, color: 'text-emerald-600' },
          { label: '平均进度', value: `${avgProgress}%`, sub: '综合完成度', color: 'text-blue-600' },
          { label: '平均适岗分', value: String(avgFitScore), sub: '满分100', color: 'text-purple-600' },
          { label: '任务完成', value: `${totalTasksDone}/${totalTasks}`, sub: '完成/总计', color: 'text-amber-600' },
          { label: '培养ROI', value: '良好', sub: '投入产出评估', color: 'text-emerald-600' },
        ].map(k => (
          <div key={k.label} className="card text-center">
            <div className={`text-3xl font-bold ${k.color}`}>{k.value}</div>
            <div className="text-sm text-gray-700 font-medium">{k.label}</div>
            <div className="text-xs text-gray-400">{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">📈 各岗位周均进度趋势</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={weeklyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="研发" stroke="#3B82F6" strokeWidth={2} dot={{ r: 5 }} />
              <Line type="monotone" dataKey="产品" stroke="#10B981" strokeWidth={2} dot={{ r: 5 }} />
              <Line type="monotone" dataKey="销售" stroke="#F59E0B" strokeWidth={2} dot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-rows-2 gap-4">
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-2">🌱 阶段分布</h3>
            <div className="flex items-center gap-4">
              <ResponsiveContainer width="60%" height={120}>
                <PieChart>
                  <Pie data={stageData} cx="50%" cy="50%" innerRadius={30} outerRadius={50} dataKey="value">
                    {stageData.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-1 text-sm">
                {stageData.map(s => (
                  <div key={s.name} className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ background: s.color }} />
                    <span className="text-gray-600">{s.name}: {s.value}人</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-2">🏢 部门对比</h3>
            <ResponsiveContainer width="100%" height={130}>
              <BarChart data={deptData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={60} />
                <Tooltip />
                <Bar dataKey="avgProgress" name="平均进度%" fill="#3B82F6" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">🏆 适岗评分 Top 3</h3>
          <div className="space-y-3">
            {top3.map((intern, idx) => (
              <div key={intern.id} className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl">
                <span className="text-2xl font-bold text-emerald-300">{idx + 1}</span>
                <span className="text-2xl">{intern.avatar}</span>
                <div className="flex-1">
                  <div className="font-medium text-gray-900 text-sm">{intern.name}</div>
                  <div className="text-xs text-gray-500">{intern.role} · {intern.university}</div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-emerald-600">{intern.fit}</div>
                  <div className="text-xs text-gray-400">适岗分</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">⚠️ 需要重点关注</h3>
          <div className="space-y-3">
            {bottom3.map((intern, idx) => (
              <div key={intern.id} className="flex items-center gap-3 p-3 bg-red-50 rounded-xl">
                <span className="text-2xl font-bold text-red-300">{interns.length - 2 + idx}</span>
                <span className="text-2xl">{intern.avatar}</span>
                <div className="flex-1">
                  <div className="font-medium text-gray-900 text-sm">{intern.name}</div>
                  <div className="text-xs text-gray-500">{intern.role} · {intern.university}</div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-red-600">{intern.fit}</div>
                  <div className="text-xs text-gray-400">适岗分</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
