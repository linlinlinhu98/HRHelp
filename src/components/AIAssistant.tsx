import { useState, useRef, useEffect } from 'react';
import { useApp } from '../hooks/AppContext';
import { interns, getTasksByIntern, getAverageRating, getCompletionRate } from '../data/mockData';

export default function AIAssistant() {
  const { role, selectedInternId } = useApp();
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const selectedIntern = interns.find(i => i.id === selectedInternId);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const generateContextPrompt = (): string => {
    const baseContext = `你是一位专业的新人成长导航助手，属于"实习能量站"智能看板系统。当前用户角色是"${role}"。`;

    if (role === 'intern' && selectedIntern) {
      const tasks = getTasksByIntern(selectedIntern.id);
      const avgR = getAverageRating(selectedIntern.id);
      const cr = getCompletionRate(selectedIntern.id);
      return `${baseContext}
你正在与实习生「${selectedIntern.name}」对话。
- 岗位：${selectedIntern.role}
- 学校：${selectedIntern.university} · ${selectedIntern.major}
- 当前阶段：第${selectedIntern.dayNumber}天（综合进度${selectedIntern.overallProgress}%）
- 任务完成率：${cr}%
- 评价均分：${avgR}
- 当前任务：${tasks.filter(t => t.status !== 'completed').map(t => t.title).join('、') || '暂无待办'}
请以温暖鼓励的语气，帮助这位实习生解答成长困惑、学习建议和职业发展问题。回答控制在200字以内。`;
    }

    if (role === 'mentor' && selectedIntern) {
      const tasks = getTasksByIntern(selectedIntern.id);
      return `${baseContext}
你正在与导师对话，帮ta管理实习生「${selectedIntern.name}」（${selectedIntern.role}，第${selectedIntern.dayNumber}天）。
任务完成率${getCompletionRate(selectedIntern.id)}%，评价均分${getAverageRating(selectedIntern.id)}。
待完成任务：${tasks.filter(t => t.status !== 'completed').map(t => t.title).join('、') || '无'}。
请给出带教建议、评价草稿或进度诊断。回答控制在200字以内。`;
    }

    if (role === 'hr') {
      const atRisk = interns.filter(i => i.status === 'at_risk' || i.status === 'behind');
      return `${baseContext}
HR 正在查看全局数据。当前20名实习生中，${atRisk.length}人处于风险/落后状态。
请帮HR快速分析整体情况或针对具体问题给出建议。回答控制在200字以内。`;
    }

    return `${baseContext}请回答用户的问题。回答精简在200字以内。`;
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const apiKey = typeof import.meta !== 'undefined' && import.meta.env
        ? (import.meta as unknown as { env: Record<string, string> }).env.VITE_CLAUDE_API_KEY
        : undefined;
      let reply: string;

      if (apiKey) {
        const resp = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true',
          },
          body: JSON.stringify({
            model: 'claude-sonnet-4-6',
            max_tokens: 400,
            system: generateContextPrompt(),
            messages: [...messages, { role: 'user', content: userMsg }].map(m => ({
              role: m.role === 'assistant' ? 'assistant' : 'user',
              content: m.content,
            })),
          }),
        });
        if (!resp.ok) {
          const errData = await resp.json().catch(() => ({})) as { error?: { message?: string } };
          const errMsg = errData?.error?.message || `HTTP ${resp.status}`;
          throw new Error(errMsg);
        }
        const data = await resp.json() as { content?: { text?: string }[] };
        reply = data.content?.[0]?.text ?? '抱歉，AI暂不可用。';
      } else {
        reply = generateFallbackResponse(userMsg, role, selectedInternId);
      }

      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (e) {
      const detail = e instanceof Error ? e.message : String(e);
      setMessages(prev => [...prev, { role: 'assistant', content: `抱歉，请求失败：${detail}。请检查网络或 API Key 配置。` }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={`fixed bottom-4 right-4 z-50 transition-all duration-300 ${expanded ? 'w-96' : 'w-auto'}`}>
      {expanded ? (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col" style={{ height: '480px' }}>
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">🤖</span>
              <div>
                <div className="text-white font-medium text-sm">AI 成长助手</div>
                <div className="text-blue-100 text-xs">
                  {role === 'intern' ? '你的专属成长顾问' : '智能分析与建议'}
                </div>
              </div>
            </div>
            <button type="button" onClick={() => setExpanded(false)} className="text-white/70 hover:text-white text-lg leading-none">✕</button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <div className="text-center text-gray-400 mt-8">
                <div className="text-4xl mb-2">💡</div>
                <div className="text-sm font-medium mb-1">有什么我可以帮助你的？</div>
                <div className="text-xs">
                  {role === 'intern' && '试试问：我应该优先学什么？'}
                  {role === 'mentor' && '试试问：帮我想一段本周评价'}
                  {role === 'hr' && '试试问：本周整体情况怎么样？'}
                  {['recruiter', 'manager'].includes(role) && '试试问：哪些人值得重点跟进？'}
                </div>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-md'
                    : 'bg-gray-100 text-gray-800 rounded-bl-md'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="border-t border-gray-100 p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={loading ? '思考中...' : '输入你的问题...'}
              className="flex-1 bg-gray-50 rounded-xl px-3.5 py-2 text-sm outline-none border border-gray-100 focus:border-blue-300 focus:ring-1 focus:ring-blue-300"
              disabled={loading}
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className="btn-primary !px-3 !py-2"
            >
              ➤
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-2xl shadow-lg px-5 py-3 flex items-center gap-2 hover:shadow-xl transition-all hover:scale-105"
        >
          <span className="text-xl">🤖</span>
          <span className="font-medium text-sm">AI 助手</span>
        </button>
      )}
    </div>
  );
}

function generateFallbackResponse(input: string, role: string, selectedInternId: string | null): string {
  const intern = selectedInternId ? interns.find(i => i.id === selectedInternId) : undefined;

  if (input.includes('总结') || input.includes('情况') || input.includes('整体')) {
    if (role === 'hr') {
      const onTrack = interns.filter(i => i.status === 'on_track').length;
      const atRisk = interns.filter(i => i.status === 'at_risk' || i.status === 'behind').length;
      return `📊 **本周整体概况**：20名实习生中，${onTrack}人进度正常，${atRisk}人需要关注。研发部张伟杰、刘子涵进度偏慢，销售部潘伟豪已超过10天未提交周报（⚠️高优先级）。建议HR本周重点跟进这3位同学，并与对应导师沟通。`;
    }
    if (role === 'mentor' && intern) {
      return `📋 **${intern.name}近期总结**：综合进度${intern.overallProgress}%，任务完成率${getCompletionRate(intern.id)}%。${intern.status === 'on_track' ? '整体表现良好，按计划推进中。' : '需要关注，部分任务进度偏慢。'}建议本周重点关注：${getTasksByIntern(intern.id).filter(t => t.status !== 'completed').slice(0,2).map(t => t.title).join('、')}。`;
    }
    return '目前你的成长进度正常推进中，继续保持！如需具体建议请告诉我你关注的方面。';
  }

  if (input.includes('建议') || input.includes('怎么') || input.includes('如何') || input.includes('学什么')) {
    if (role === 'intern' && intern) {
      const stage = intern.stage;
      if (stage === 'adaptation') return `🌱 你现在处于**适应期**，首要任务是熟悉环境和工具。建议：1) 通读新人手册和团队文档；2) 主动约导师做一次深度1v1；3) 完成工具链配置。别急着产出，先把基础打牢！`;
      if (stage === 'learning') return `📚 你现在处于**学习期**，建议按以下优先级：1) 先完成导师布置的必修任务；2) 遇到卡点主动请教（别闷头死磕超过2小时）；3) 每周写学习笔记沉淀。这个阶段重在建立知识体系。`;
      if (stage === 'practice') return `🔨 你现在处于**实践期**，建议：1) 在真实项目中锻炼，从小需求做起；2) 多参与Code Review/方案评审；3) 开始准备中期述职材料。实践是最好的老师！`;
      return `🌲 你现在处于**贡献期**，应该能独立负责模块了。建议：1) 挑战一个有难度的项目；2) 做一次团队分享；3) 开始准备转正答辩材料。加油冲刺！`;
    }
    return '建议你制定清晰的阶段性目标，将大任务拆分为每日可执行的小步骤，并定期与导师沟通对齐进度。';
  }

  if (input.includes('评价') || input.includes('反馈') || input.includes('怎么写')) {
    return `✍️ 建议从以下维度写评价：1) **亮点**：具体描述1-2个做得好地方（有细节）；2) **待改进**：1-2个可提升的方向（给方法而非只说不足）；3) **下周建议**：具体的行动指引。语气要真诚、建设性。`;
  }

  return `💡 感谢你的提问！作为 AI 成长助手，我可以帮你分析进度、给学习建议、草拟评价等。试试问我："我的近期学习建议"、"帮我写一段评价"、"哪些人需要重点关注"。\n\n（💬 配置 Claude API Key 可获得更智能的回复体验。在项目根目录创建 .env 文件，添加 VITE_CLAUDE_API_KEY=your_key）`;
}
