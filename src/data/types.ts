// ==================== 核心类型定义 ====================

export type Role = '研发' | '产品' | '销售';
export type Stage = 'adaptation' | 'learning' | 'practice' | 'contribution';
export type InternStatus = 'on_track' | 'at_risk' | 'behind';
export type TaskStatus = 'pending' | 'in_progress' | 'completed';
export type TaskCategory = 'learning' | 'practice' | 'evaluation' | 'culture';
export type FeedbackType = 'weekly_checkin' | 'monthly_review' | 'milestone';
export type AppRole = 'intern' | 'mentor' | 'hr' | 'recruiter' | 'manager';

export interface SkillProgress {
  name: string;
  progress: number;
  target: number;
}

export interface Intern {
  id: string;
  name: string;
  avatar: string;
  role: Role;
  university: string;
  major: string;
  startDate: string;
  mentorId: string;
  stage: Stage;
  dayNumber: number;
  overallProgress: number;
  skills: SkillProgress[];
  status: InternStatus;
  email: string;
  phone: string;
}

export interface Task {
  id: string;
  internId: string;
  title: string;
  description: string;
  category: TaskCategory;
  stage: Stage;
  status: TaskStatus;
  dueDate: string;
  completedDate?: string;
  mentorFeedback?: string;
  score?: number;
}

export interface Feedback {
  id: string;
  internId: string;
  mentorId: string;
  type: FeedbackType;
  weekNumber: number;
  content: string;
  strengths: string[];
  improvements: string[];
  rating: number;
  createdAt: string;
}

export interface Mentor {
  id: string;
  name: string;
  title: string;
  department: string;
  avatar: string;
  menteeIds: string[];
  completedCheckins: number;
  totalCheckins: number;
  rating: number;
}

export interface Milestone {
  stage: Stage;
  name: string;
  dayRange: string;
  color: string;
  goals: string[];
}

export interface AlertItem {
  id: string;
  internId: string;
  internName: string;
  type: 'progress_stuck' | 'overdue_task' | 'low_engagement' | 'no_checkin';
  severity: 'high' | 'medium' | 'low';
  message: string;
  createdAt: string;
  resolved: boolean;
}

// ==================== 角色视图模式常量 ====================

export const APP_ROLES: { key: AppRole; label: string; icon: string }[] = [
  { key: 'intern', label: '实习生', icon: '🎓' },
  { key: 'mentor', label: '导师', icon: '👨‍🏫' },
  { key: 'hr', label: 'HR', icon: '👩‍💼' },
  { key: 'recruiter', label: '招聘', icon: '🎯' },
  { key: 'manager', label: '主管', icon: '📊' },
];

export const STAGE_LABELS: Record<Stage, string> = {
  adaptation: '适应期 (第1-2周)',
  learning: '学习期 (第3-4周)',
  practice: '实践期 (第5-8周)',
  contribution: '贡献期 (第9-12周)',
};

export const MILESTONES: Milestone[] = [
  {
    stage: 'adaptation',
    name: '🌱 适应期 — 融入与基础',
    dayRange: 'Day 1-14',
    color: '#3B82F6',
    goals: [
      '完成入职手续与工具配置',
      '了解团队架构与业务线',
      '掌握基本沟通协作工具',
      '阅读新人手册与部门文档',
      '与导师完成首次1v1面谈',
    ],
  },
  {
    stage: 'learning',
    name: '🌿 学习期 — 技能与规范',
    dayRange: 'Day 15-30',
    color: '#10B981',
    goals: [
      '完成岗位技能培训课程',
      '理解核心业务流程',
      '参与团队周会并做会议纪要',
      '独立完成1个小型练习任务',
      '提交第一份学习周报',
    ],
  },
  {
    stage: 'practice',
    name: '🌳 实践期 — 实战与沉淀',
    dayRange: 'Day 31-60',
    color: '#F59E0B',
    goals: [
      '参与真实项目的模块开发/执行',
      '独立承担小型需求',
      '与跨部门同事协作完成项目',
      '完成中期述职报告（PPT+演讲）',
      '接受导师中期360°评估',
    ],
  },
  {
    stage: 'contribution',
    name: '🌲 贡献期 — 独立与产出',
    dayRange: 'Day 61-90',
    color: '#8B5CF6',
    goals: [
      '独立负责一个完整模块/项目',
      '产出可量化的业务价值',
      '参与团队技术/业务分享',
      '完成转正答辩或实习总结',
      '获得导师最终评估与推荐信',
    ],
  },
];
