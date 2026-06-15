// =============================================================
//  网站内容配置 —— 你只需要改这一个文件，就能更新整站内容
//  所有文案、链接、项目、技能、经历都集中在这里
// =============================================================

/** 站点基础信息（用于浏览器标签、SEO、页脚） */
export const site = {
  name: "杨佳禾", // 你的名字
  title: "杨佳禾 · 个人主页", // 浏览器标签页标题
  description: "一名热爱构建产品的开发者的个人主页。", // SEO 描述
  url: "https://your-domain.com", // 部署后的域名（用于 SEO，可后改）
};

/** 顶部导航：label 是显示文字，href 对应页面内的板块 id */
export const nav = [
  { label: "关于", href: "#about" },
  { label: "项目", href: "#projects" },
  { label: "技能", href: "#skills" },
  { label: "经历", href: "#timeline" },
];

/** 首屏 / 关于我 */
export const hero = {
  greeting: "你好，我是", // 小标题
  name: "杨佳禾", // 大字名字
  tagline: "开发者 · 产品构建者 · 终身学习者", // 一句话标语
  intro:
    "我专注于把复杂的想法变成简洁好用的产品。喜欢干净的设计、清晰的代码，以及恰到好处的细节。",
  // 首屏的几个快捷链接（社交 / 联系方式）
  links: [
    { label: "邮箱", href: "mailto:you@example.com" },
    { label: "GitHub", href: "https://github.com/yourname" },
    { label: "微信 / 其他", href: "#" },
  ],
};

/** 项目 / 作品。每个项目一张卡片 */
export const projects = [
  {
    title: "项目一名称",
    description: "一句话描述这个项目做了什么、解决了什么问题。",
    tags: ["Next.js", "TypeScript", "设计"],
    href: "https://github.com/yourname/project-one",
    year: "2025",
  },
  {
    title: "项目二名称",
    description: "另一个项目的简介。突出你的角色和成果。",
    tags: ["React", "Node.js"],
    href: "#",
    year: "2024",
  },
  {
    title: "项目三名称",
    description: "可以继续往下加，或删掉不需要的条目。",
    tags: ["Python", "数据"],
    href: "#",
    year: "2023",
  },
];

/** 技能 / 工具栈，按分组展示 */
export const skills = [
  {
    category: "前端",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "后端",
    items: ["Node.js", "Python", "PostgreSQL"],
  },
  {
    category: "工具",
    items: ["Git", "Figma", "Vercel", "Docker"],
  },
];

/** 经历 / 时间线，按时间倒序排列 */
export const timeline = [
  {
    period: "2024 — 至今",
    role: "高级开发工程师",
    org: "某公司",
    detail: "负责核心产品的前端架构与体验优化。",
  },
  {
    period: "2021 — 2024",
    role: "全栈开发工程师",
    org: "某公司",
    detail: "从 0 到 1 参与多个产品的设计与开发。",
  },
  {
    period: "2017 — 2021",
    role: "计算机科学 学士",
    org: "某大学",
    detail: "主修软件工程，专注于人机交互方向。",
  },
];

/** 页脚联系方式 */
export const footer = {
  note: "随时欢迎交流合作。",
  email: "you@example.com",
  links: [
    { label: "GitHub", href: "https://github.com/yourname" },
    { label: "邮箱", href: "mailto:you@example.com" },
  ],
};
