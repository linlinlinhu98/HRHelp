import type { Intern, Task, Feedback, Mentor, AlertItem, InternStatus } from './types';

// ==================== 导师数据 ====================
export const mentors: Mentor[] = [
  { id: 'm1', name: '张明远', title: '高级研发工程师', department: '研发部', avatar: '👨‍💻', menteeIds: ['i01','i02','i03','i04'], completedCheckins: 12, totalCheckins: 16, rating: 4.8 },
  { id: 'm2', name: '李思涵', title: '技术专家', department: '研发部', avatar: '👩‍💻', menteeIds: ['i05','i06','i07'], completedCheckins: 9, totalCheckins: 12, rating: 4.5 },
  { id: 'm3', name: '王卓', title: '产品总监', department: '产品部', avatar: '👨‍💼', menteeIds: ['i08','i09','i10','i11'], completedCheckins: 14, totalCheckins: 16, rating: 4.9 },
  { id: 'm4', name: '赵雨婷', title: '高级产品经理', department: '产品部', avatar: '👩‍💼', menteeIds: ['i12','i13','i14'], completedCheckins: 8, totalCheckins: 12, rating: 4.2 },
  { id: 'm5', name: '陈建国', title: '销售总监', department: '销售部', avatar: '👨‍💼', menteeIds: ['i15','i16','i17'], completedCheckins: 10, totalCheckins: 12, rating: 4.6 },
  { id: 'm6', name: '刘芳', title: '大客户经理', department: '销售部', avatar: '👩‍💼', menteeIds: ['i18','i19','i20'], completedCheckins: 6, totalCheckins: 12, rating: 3.9 },
];

// ==================== 20名实习生数据 ====================
export const interns: Intern[] = [
  // ---- 研发部 (8人) ----
  { id: 'i01', name: '陈宇航', avatar: '🧑‍💻', role: '研发', university: '清华大学', major: '计算机科学与技术', startDate: '2026-06-01', mentorId: 'm1', stage: 'practice', dayNumber: 35, overallProgress: 52, status: 'on_track', email: 'chenyh@company.com', phone: '13800001001',
    skills: [{name:'React/前端',progress:70,target:80},{name:'后端API',progress:45,target:70},{name:'数据库设计',progress:30,target:60},{name:'Git协作',progress:75,target:85}] },
  { id: 'i02', name: '林晓薇', avatar: '👩‍💻', role: '研发', university: '北京大学', major: '软件工程', startDate: '2026-06-01', mentorId: 'm1', stage: 'practice', dayNumber: 35, overallProgress: 48, status: 'on_track', email: 'linxw@company.com', phone: '13800001002',
    skills: [{name:'React/前端',progress:55,target:80},{name:'后端API',progress:50,target:70},{name:'数据库设计',progress:40,target:60},{name:'Git协作',progress:60,target:85}] },
  { id: 'i03', name: '张伟杰', avatar: '🧑‍💻', role: '研发', university: '浙江大学', major: '人工智能', startDate: '2026-06-01', mentorId: 'm1', stage: 'learning', dayNumber: 28, overallProgress: 35, status: 'at_risk', email: 'zhangwj@company.com', phone: '13800001003',
    skills: [{name:'Python/ML',progress:40,target:70},{name:'数据处理',progress:35,target:65},{name:'模型部署',progress:15,target:55},{name:'Git协作',progress:45,target:85}] },
  { id: 'i04', name: '王心怡', avatar: '👩‍💻', role: '研发', university: '上海交通大学', major: '信息安全', startDate: '2026-06-01', mentorId: 'm1', stage: 'practice', dayNumber: 35, overallProgress: 55, status: 'on_track', email: 'wangxy@company.com', phone: '13800001004',
    skills: [{name:'安全测试',progress:65,target:80},{name:'渗透测试',progress:55,target:75},{name:'代码审计',progress:50,target:70},{name:'安全架构',progress:30,target:60}] },
  { id: 'i05', name: '刘子涵', avatar: '🧑‍💻', role: '研发', university: '华中科技大学', major: '计算机科学', startDate: '2026-06-01', mentorId: 'm2', stage: 'learning', dayNumber: 26, overallProgress: 30, status: 'behind', email: 'liuzh@company.com', phone: '13800001005',
    skills: [{name:'Java开发',progress:25,target:75},{name:'Spring框架',progress:20,target:70},{name:'微服务',progress:10,target:55},{name:'单元测试',progress:30,target:70}] },
  { id: 'i06', name: '赵思琪', avatar: '👩‍💻', role: '研发', university: '中国科学技术大学', major: '软件工程', startDate: '2026-06-01', mentorId: 'm2', stage: 'learning', dayNumber: 27, overallProgress: 38, status: 'on_track', email: 'zhaosq@company.com', phone: '13800001006',
    skills: [{name:'Java开发',progress:45,target:75},{name:'Spring框架',progress:40,target:70},{name:'微服务',progress:25,target:55},{name:'单元测试',progress:50,target:70}] },
  { id: 'i07', name: '吴天翊', avatar: '🧑‍💻', role: '研发', university: '哈尔滨工业大学', major: '计算机科学', startDate: '2026-06-01', mentorId: 'm2', stage: 'adaptation', dayNumber: 12, overallProgress: 18, status: 'at_risk', email: 'wuty@company.com', phone: '13800001007',
    skills: [{name:'C++基础',progress:30,target:70},{name:'Linux系统',progress:15,target:60},{name:'网络编程',progress:10,target:55},{name:'脚本工具',progress:20,target:65}] },

  // ---- 产品部 (7人) ----
  { id: 'i08', name: '孙雨晴', avatar: '👩‍🎨', role: '产品', university: '复旦大学', major: '信息管理与信息系统', startDate: '2026-06-01', mentorId: 'm3', stage: 'practice', dayNumber: 33, overallProgress: 50, status: 'on_track', email: 'sunyq@company.com', phone: '13800001008',
    skills: [{name:'需求分析',progress:60,target:80},{name:'PRD撰写',progress:55,target:85},{name:'数据分析',progress:45,target:70},{name:'用户研究',progress:50,target:75}] },
  { id: 'i09', name: '周子轩', avatar: '🧑‍🎨', role: '产品', university: '南京大学', major: '工商管理', startDate: '2026-06-01', mentorId: 'm3', stage: 'practice', dayNumber: 34, overallProgress: 45, status: 'on_track', email: 'zhouzx@company.com', phone: '13800001009',
    skills: [{name:'需求分析',progress:50,target:80},{name:'PRD撰写',progress:45,target:85},{name:'数据分析',progress:40,target:70},{name:'用户研究',progress:55,target:75}] },
  { id: 'i10', name: '马晓萌', avatar: '👩‍🎨', role: '产品', university: '武汉大学', major: '电子商务', startDate: '2026-06-01', mentorId: 'm3', stage: 'learning', dayNumber: 25, overallProgress: 32, status: 'at_risk', email: 'maxm@company.com', phone: '13800001010',
    skills: [{name:'需求分析',progress:30,target:80},{name:'PRD撰写',progress:35,target:85},{name:'数据分析',progress:25,target:70},{name:'用户研究',progress:20,target:75}] },
  { id: 'i11', name: '郑浩然', avatar: '🧑‍🎨', role: '产品', university: '中山大学', major: '心理学', startDate: '2026-06-01', mentorId: 'm3', stage: 'practice', dayNumber: 36, overallProgress: 58, status: 'on_track', email: 'zhenghr@company.com', phone: '13800001011',
    skills: [{name:'需求分析',progress:65,target:80},{name:'PRD撰写',progress:60,target:85},{name:'数据分析',progress:50,target:70},{name:'用户研究',progress:70,target:75}] },
  { id: 'i12', name: '杨雨晨', avatar: '👩‍🎨', role: '产品', university: '南开大学', major: '市场营销', startDate: '2026-06-01', mentorId: 'm4', stage: 'adaptation', dayNumber: 10, overallProgress: 15, status: 'on_track', email: 'yangyc@company.com', phone: '13800001012',
    skills: [{name:'需求分析',progress:20,target:80},{name:'PRD撰写',progress:15,target:85},{name:'数据分析',progress:10,target:70},{name:'用户研究',progress:18,target:75}] },
  { id: 'i13', name: '黄俊杰', avatar: '🧑‍🎨', role: '产品', university: '同济大学', major: '工业设计', startDate: '2026-06-01', mentorId: 'm4', stage: 'adaptation', dayNumber: 11, overallProgress: 14, status: 'behind', email: 'huangjj@company.com', phone: '13800001013',
    skills: [{name:'需求分析',progress:15,target:80},{name:'PRD撰写',progress:12,target:85},{name:'数据分析',progress:8,target:70},{name:'用户研究',progress:20,target:75}] },
  { id: 'i14', name: '许若琳', avatar: '👩‍🎨', role: '产品', university: '厦门大学', major: '新闻传播', startDate: '2026-06-01', mentorId: 'm4', stage: 'learning', dayNumber: 22, overallProgress: 28, status: 'on_track', email: 'xurl@company.com', phone: '13800001014',
    skills: [{name:'需求分析',progress:35,target:80},{name:'PRD撰写',progress:30,target:85},{name:'数据分析',progress:25,target:70},{name:'用户研究',progress:40,target:75}] },

  // ---- 销售部 (6人) ----
  { id: 'i15', name: '何天宇', avatar: '🧑‍💼', role: '销售', university: '中国人民大学', major: '市场营销', startDate: '2026-06-01', mentorId: 'm5', stage: 'practice', dayNumber: 38, overallProgress: 55, status: 'on_track', email: 'hety@company.com', phone: '13800001015',
    skills: [{name:'客户沟通',progress:65,target:85},{name:'方案演示',progress:55,target:80},{name:'商务谈判',progress:40,target:70},{name:'CRM系统',progress:70,target:85}] },
  { id: 'i16', name: '沈佳宜', avatar: '👩‍💼', role: '销售', university: '上海财经大学', major: '国际经济与贸易', startDate: '2026-06-01', mentorId: 'm5', stage: 'practice', dayNumber: 37, overallProgress: 60, status: 'on_track', email: 'shenjy@company.com', phone: '13800001016',
    skills: [{name:'客户沟通',progress:70,target:85},{name:'方案演示',progress:65,target:80},{name:'商务谈判',progress:50,target:70},{name:'CRM系统',progress:75,target:85}] },
  { id: 'i17', name: '丁浩然', avatar: '🧑‍💼', role: '销售', university: '对外经济贸易大学', major: '金融学', startDate: '2026-06-01', mentorId: 'm5', stage: 'learning', dayNumber: 24, overallProgress: 30, status: 'at_risk', email: 'dinghr@company.com', phone: '13800001017',
    skills: [{name:'客户沟通',progress:35,target:85},{name:'方案演示',progress:25,target:80},{name:'商务谈判',progress:20,target:70},{name:'CRM系统',progress:40,target:85}] },
  { id: 'i18', name: '蔡欣怡', avatar: '👩‍💼', role: '销售', university: '西南财经大学', major: '经济学', startDate: '2026-06-01', mentorId: 'm6', stage: 'adaptation', dayNumber: 9, overallProgress: 12, status: 'on_track', email: 'caixy@company.com', phone: '13800001018',
    skills: [{name:'客户沟通',progress:18,target:85},{name:'方案演示',progress:10,target:80},{name:'商务谈判',progress:8,target:70},{name:'CRM系统',progress:15,target:85}] },
  { id: 'i19', name: '潘伟豪', avatar: '🧑‍💼', role: '销售', university: '中南财经政法大学', major: '工商管理', startDate: '2026-06-01', mentorId: 'm6', stage: 'adaptation', dayNumber: 8, overallProgress: 10, status: 'behind', email: 'panwh@company.com', phone: '13800001019',
    skills: [{name:'客户沟通',progress:12,target:85},{name:'方案演示',progress:8,target:80},{name:'商务谈判',progress:5,target:70},{name:'CRM系统',progress:15,target:85}] },
  { id: 'i20', name: '叶舒婷', avatar: '👩‍💼', role: '销售', university: '湖南大学', major: '英语（商务方向）', startDate: '2026-06-01', mentorId: 'm6', stage: 'learning', dayNumber: 20, overallProgress: 25, status: 'on_track', email: 'yest@company.com', phone: '13800001020',
    skills: [{name:'客户沟通',progress:40,target:85},{name:'方案演示',progress:30,target:80},{name:'商务谈判',progress:20,target:70},{name:'CRM系统',progress:35,target:85}] },
];

// ==================== 任务数据 ====================
export const tasks: Task[] = [
  // ---- 陈宇航 (i01) ----
  { id: 't001', internId: 'i01', title: '完成用户登录模块重构', description: '将现有登录模块从 Class 组件迁移到 Hooks，并添加单元测试', category: 'practice', stage: 'practice', status: 'in_progress', dueDate: '2026-07-10', score: undefined },
  { id: 't002', internId: 'i01', title: '学习 GraphQL 基础', description: '完成官方教程前5章，搭建本地 GraphQL 服务 Demo', category: 'learning', stage: 'practice', status: 'completed', dueDate: '2026-07-05', completedDate: '2026-07-03', mentorFeedback: '完成度高，Demo质量不错', score: 4 },
  { id: 't003', internId: 'i01', title: '参与 Code Review', description: 'Review 至少 3 个 PR，给出有价值的建议', category: 'practice', stage: 'practice', status: 'pending', dueDate: '2026-07-15', score: undefined },

  // ---- 张伟杰 (i03) ----
  { id: 't004', internId: 'i03', title: 'Python 数据处理练习', description: '使用 Pandas 完成给定的数据集清洗和分析任务', category: 'learning', stage: 'learning', status: 'pending', dueDate: '2026-07-08', score: undefined },
  { id: 't005', internId: 'i03', title: 'Git 分支操作练习', description: '模拟团队协作场景，完成分支创建、合并、解决冲突等操作', category: 'learning', stage: 'learning', status: 'in_progress', dueDate: '2026-07-05', score: undefined },
  { id: 't006', internId: 'i03', title: '阅读团队代码规范文档', description: '通读前端/后端代码规范，输出一份学习笔记', category: 'learning', stage: 'learning', status: 'completed', dueDate: '2026-07-01', completedDate: '2026-07-02', mentorFeedback: '笔记较简单，建议补充实例', score: 3 },

  // ---- 孙雨晴 (i08) ----
  { id: 't007', internId: 'i08', title: '撰写「订单管理」模块PRD', description: '包含功能描述、用户故事、交互流程图、验收标准', category: 'practice', stage: 'practice', status: 'in_progress', dueDate: '2026-07-12', score: undefined },
  { id: 't008', internId: 'i08', title: '用户访谈实践', description: '跟随导师完成至少2位用户的深度访谈，整理访谈纪要', category: 'practice', stage: 'practice', status: 'completed', dueDate: '2026-07-03', completedDate: '2026-07-01', mentorFeedback: '提问有深度，纪要结构清晰', score: 5 },
  { id: 't009', internId: 'i08', title: '竞品分析报告', description: '选取3个竞品进行功能对比分析，输出PPT报告', category: 'learning', stage: 'practice', status: 'pending', dueDate: '2026-07-18', score: undefined },

  // ---- 马晓萌 (i10) ----
  { id: 't010', internId: 'i10', title: 'Axure 原型设计练习', description: '用 Axure 还原一个现有功能页面的高保真原型', category: 'learning', stage: 'learning', status: 'in_progress', dueDate: '2026-07-08', score: undefined },
  { id: 't011', internId: 'i10', title: '需求文档阅读训练', description: '阅读3份历史PRD，标注关键信息提取模板', category: 'learning', stage: 'learning', status: 'pending', dueDate: '2026-07-10', score: undefined },

  // ---- 刘子涵 (i05) ----
  { id: 't012', internId: 'i05', title: 'Java 基础语法练习', description: '完成 LeetCode 简单题 10 道，使用 Java 语言', category: 'learning', stage: 'learning', status: 'in_progress', dueDate: '2026-07-06', score: undefined },
  { id: 't013', internId: 'i05', title: 'Spring Boot 入门项目', description: '搭建一个简单的 RESTful API 服务（CRUD）', category: 'learning', stage: 'learning', status: 'pending', dueDate: '2026-07-15', score: undefined },

  // ---- 何天宇 (i15) ----
  { id: 't014', internId: 'i15', title: '客户拜访模拟演练', description: '与导师进行角色扮演，模拟初次客户拜访场景', category: 'practice', stage: 'practice', status: 'completed', dueDate: '2026-07-02', completedDate: '2026-06-30', mentorFeedback: '开场白自然，但需加强产品知识储备', score: 4 },
  { id: 't015', internId: 'i15', title: 'CRM 系统数据录入', description: '将本周新增的10条客户线索录入CRM并标注跟进状态', category: 'practice', stage: 'practice', status: 'completed', dueDate: '2026-07-04', completedDate: '2026-07-03', score: 5 },
  { id: 't016', internId: 'i15', title: '销售方案PPT制作', description: '为一个潜在客户制作定制化的产品方案PPT', category: 'practice', stage: 'practice', status: 'in_progress', dueDate: '2026-07-14', score: undefined },

  // ---- 沈佳宜 (i16) ----
  { id: 't017', internId: 'i16', title: '客户跟进话术优化', description: '根据已有通话录音，分析并优化客户跟进话术', category: 'practice', stage: 'practice', status: 'in_progress', dueDate: '2026-07-10', score: undefined },
  { id: 't018', internId: 'i16', title: '行业知识学习', description: '阅读公司所在行业的3份研究报告，做知识卡片', category: 'learning', stage: 'practice', status: 'completed', dueDate: '2026-07-01', completedDate: '2026-06-29', mentorFeedback: '总结到位，对行业理解有明显提升', score: 5 },

  // ---- 丁浩然 (i17) ----
  { id: 't019', internId: 'i17', title: '产品知识手册学习', description: '完整阅读公司产品知识手册，完成在线测验（≥80分）', category: 'learning', stage: 'learning', status: 'pending', dueDate: '2026-07-08', score: undefined },
  { id: 't020', internId: 'i17', title: '电话沟通礼仪培训', description: '完成电话销售礼仪在线课程并提交学习笔记', category: 'learning', stage: 'learning', status: 'in_progress', dueDate: '2026-07-05', score: undefined },

  // ---- 通用任务 ----
  { id: 't021', internId: 'i07', title: '开发环境配置', description: '安装并配置开发所需的 IDE、SDK、数据库等工具', category: 'learning', stage: 'adaptation', status: 'completed', dueDate: '2026-06-10', completedDate: '2026-06-08', score: 4 },
  { id: 't022', internId: 'i12', title: '部门业务介绍学习', description: '阅读产品线介绍文档，了解公司主要业务方向', category: 'learning', stage: 'adaptation', status: 'in_progress', dueDate: '2026-07-05', score: undefined },
  { id: 't023', internId: 'i19', title: '销售流程全景学习', description: '学习从线索到回款的全流程，画出流程图', category: 'learning', stage: 'adaptation', status: 'pending', dueDate: '2026-07-06', score: undefined },
  { id: 't024', internId: 'i13', title: '产品原型工具入门', description: '学习 Figma 基础操作，完成一个简单页面的设计复刻', category: 'learning', stage: 'adaptation', status: 'in_progress', dueDate: '2026-07-05', score: undefined },
];

// ==================== 反馈数据 ====================
export const feedbacks: Feedback[] = [
  { id: 'f001', internId: 'i01', mentorId: 'm1', type: 'weekly_checkin', weekNumber: 4, content: '本周完成了登录模块的重构方案设计，总体思路清晰。在 Hooks 的使用上还需要加强熟练度，建议多写几个自定义 Hook 练手。与产品同学的沟通积极，能够主动确认需求边界。', strengths: ['主动沟通', '方案设计能力', '按时交付'], improvements: ['Hooks 熟练度', '异常处理考虑'], rating: 4, createdAt: '2026-06-28' },
  { id: 'f002', internId: 'i03', mentorId: 'm1', type: 'weekly_checkin', weekNumber: 3, content: '学习进度偏慢，Python 数据处理任务延迟了两天。需要加强时间管理能力。不过代码规范方面进步明显，注释写得不错。', strengths: ['代码规范', '注释习惯'], improvements: ['时间管理', '任务推进速度', '主动提问'], rating: 3, createdAt: '2026-06-21' },
  { id: 'f003', internId: 'i08', mentorId: 'm3', type: 'weekly_checkin', weekNumber: 4, content: '用户访谈表现出色，提问有深度，能够抓住用户表述中的关键矛盾点进行追问。PRD 初稿框架合理，细节补充后可以进入评审。', strengths: ['用户洞察', '逻辑表达', '文档质量'], improvements: ['交互细节考虑', '数据指标量化'], rating: 5, createdAt: '2026-06-28' },
  { id: 'f004', internId: 'i10', mentorId: 'm3', type: 'weekly_checkin', weekNumber: 2, content: '本周出勤正常但产出偏少。Axure 练习进度不到预计的60%，询问原因说是"不太会用工具"。遇到问题需要更主动地寻求帮助，不要等到周会才提。', strengths: ['态度端正', '出勤良好'], improvements: ['主动性', '工具学习效率', '问题求助意识'], rating: 2, createdAt: '2026-06-14' },
  { id: 'f005', internId: 'i15', mentorId: 'm5', type: 'monthly_review', weekNumber: 4, content: '第一个月整体表现优秀。客户拜访模拟中展现了较好的沟通天赋，CRM 数据录入零差错。建议接下来多参与实际客户会议，从旁听开始过渡到主导简单环节。', strengths: ['沟通能力', '细心负责', '学习意愿强'], improvements: ['产品知识深度', '商务谈判技巧'], rating: 5, createdAt: '2026-06-30' },
  { id: 'f006', internId: 'i05', mentorId: 'm2', type: 'weekly_checkin', weekNumber: 3, content: 'Java 基础语法练习完成度不足（计划10题只完成4题）。Spring Boot 入门项目还未启动。建议制定每日学习计划并严格执行。技术基础弱不是问题，但需要花更多时间。', strengths: ['诚实反馈进度'], improvements: ['学习计划', '自律性', '技术基础'], rating: 2, createdAt: '2026-06-21' },
];

// ==================== 预警数据 ====================
export const alerts: AlertItem[] = [
  { id: 'a001', internId: 'i05', internName: '刘子涵', type: 'progress_stuck', severity: 'high', message: '学习进度连续2周低于预期，当前整体进度30%（目标38%）', createdAt: '2026-06-28', resolved: false },
  { id: 'a002', internId: 'i03', internName: '张伟杰', type: 'overdue_task', severity: 'medium', message: 'Python数据处理任务已逾期2天未完成', createdAt: '2026-06-27', resolved: false },
  { id: 'a003', internId: 'i13', internName: '黄俊杰', type: 'progress_stuck', severity: 'medium', message: '适应期进度落后，PRD撰写技能仅12%（目标15%+）', createdAt: '2026-06-26', resolved: false },
  { id: 'a004', internId: 'i19', internName: '潘伟豪', type: 'no_checkin', severity: 'high', message: '已超过10天未提交周报，导师刘芳连续2周无签到记录', createdAt: '2026-06-28', resolved: false },
  { id: 'a005', internId: 'i17', internName: '丁浩然', type: 'low_engagement', severity: 'medium', message: '任务完成率仅30%，产品知识测验尚未开始', createdAt: '2026-06-27', resolved: false },
  { id: 'a006', internId: 'i07', internName: '吴天翊', type: 'overdue_task', severity: 'low', message: '开发环境配置已逾期1天', createdAt: '2026-06-26', resolved: true },
];

// ==================== 工具函数 ====================
export function getInternsByRole(role: string) {
  return interns.filter(i => i.role === role);
}

export function getInternsByMentor(mentorId: string) {
  return interns.filter(i => i.mentorId === mentorId);
}

export function getInternsByStatus(status: InternStatus) {
  return interns.filter(i => i.status === status);
}

export function getTasksByIntern(internId: string) {
  return tasks.filter((t: Task) => t.internId === internId);
}

export const getInternTasks = getTasksByIntern;

export function getFeedbacksByIntern(internId: string) {
  return feedbacks.filter((f: Feedback) => f.internId === internId);
}

export function getMentorById(id: string) {
  return mentors.find(m => m.id === id);
}

export function getActiveAlerts() {
  return alerts.filter(a => !a.resolved);
}

export function getCompletionRate(internId: string) {
  const ts = tasks.filter(t => t.internId === internId);
  if (ts.length === 0) return 0;
  return Math.round((ts.filter(t => t.status === 'completed').length / ts.length) * 100);
}

export function getAverageRating(internId: string) {
  const fs = feedbacks.filter(f => f.internId === internId);
  if (fs.length === 0) return 0;
  return Math.round((fs.reduce((sum, f) => sum + f.rating, 0) / fs.length) * 10) / 10;
}
