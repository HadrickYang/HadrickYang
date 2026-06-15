# 个人主页 · Personal Website

一个极简科技风的个人介绍网站，设计灵感来自 Apple 与 Notion：大量留白、克制的配色、细腻的动效。基于 Next.js 构建，可一键部署到 Vercel。

- 浅色为主、支持深色模式一键切换（跟随系统偏好，记忆上次选择）
- 四个板块：关于我 / 项目作品 / 技能工具栈 / 经历时间线
- 全站中文，响应式，移动端友好
- 滚动淡入动效、磨砂吸顶导航、卡片悬浮反馈
- 内容全部集中在一个文件，改文案不用碰代码

---

## 目录

- [技术栈](#技术栈)
- [快速开始](#快速开始)
- [如何修改内容](#如何修改内容)
- [如何修改配色与风格](#如何修改配色与风格)
- [部署到-vercel](#部署到-vercel)
- [项目结构](#项目结构)
- [常见问题](#常见问题)

---

## 技术栈

| 项目 | 选择 | 说明 |
| --- | --- | --- |
| 框架 | [Next.js 16](https://nextjs.org/)（App Router） | Vercel 原生支持，零配置部署 |
| 语言 | TypeScript | 类型安全 |
| 样式 | [Tailwind CSS 3](https://tailwindcss.com/) | 原子化 CSS，配色用 CSS 变量驱动明暗主题 |
| UI 库 | React 19 | — |
| 部署 | [Vercel](https://vercel.com/) | 推荐平台 |

整站为纯静态页面（SSG），无需服务器，加载快、托管成本低。

---

## 快速开始

需要本地安装 [Node.js](https://nodejs.org/) 18 或更高版本。

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev
# 打开浏览器访问 http://localhost:3000

# 3. 构建生产版本（部署前可本地验证）
npm run build

# 4. 本地预览生产版本
npm run start
```

可用脚本一览：

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 启动开发服务器，改动实时热更新 |
| `npm run build` | 构建生产版本到 `.next/` |
| `npm run start` | 本地运行已构建的生产版本 |
| `npm run lint` | 代码检查 |

---

## 如何修改内容

**你几乎只需要改一个文件：[`data/content.ts`](data/content.ts)**。所有文案、链接、项目、技能、经历都在里面，带中文注释，改完保存即可看到效果。

下面逐块说明：

### 1. 站点基础信息 `site`
浏览器标签标题、SEO 描述、部署域名。
```ts
export const site = {
  name: "你的名字",
  title: "你的名字 · 个人主页",   // 浏览器标签页显示
  description: "一句话介绍，用于搜索引擎",
  url: "https://your-domain.com", // 部署后填你的真实域名
};
```

### 2. 顶部导航 `nav`
导航项的文字和锚点。`href` 要对应板块的 `id`（`#about` / `#projects` / `#skills` / `#timeline`）。一般不用改。

### 3. 首屏 / 关于我 `hero`
大字名字、标语、自我介绍，以及首屏的快捷链接按钮。
```ts
export const hero = {
  greeting: "你好，我是",
  name: "你的名字",
  tagline: "一句话定位，如：开发者 · 产品构建者",
  intro: "两三句话的自我介绍。",
  links: [
    { label: "邮箱", href: "mailto:you@example.com" },
    { label: "GitHub", href: "https://github.com/yourname" },
  ],
};
```

### 4. 项目作品 `projects`
一个数组，每个对象是一张项目卡片。想加项目就复制一段、想删就删掉整段。
```ts
{
  title: "项目名称",
  description: "这个项目做了什么。",
  tags: ["Next.js", "TypeScript"], // 标签，任意数量
  href: "https://github.com/...",   // 点击卡片跳转的链接；用 "#" 表示暂无
  year: "2025",
},
```
> `href` 以 `http` 开头时会在新标签页打开，否则在当前页跳转。

### 5. 技能工具栈 `skills`
按分组展示。每组一个分类名 + 若干条目。
```ts
{
  category: "前端",
  items: ["TypeScript", "React", "Next.js"],
},
```

### 6. 经历时间线 `timeline`
按时间倒序（最新在最上面）。
```ts
{
  period: "2024 — 至今",
  role: "职位 / 学历",
  org: "公司 / 学校",
  detail: "一句话补充。",
},
```

### 7. 页脚 `footer`
结尾的招呼语、邮箱、底部链接。

---

## 如何修改配色与风格

### 换主题色 / 明暗配色
打开 [`app/globals.css`](app/globals.css)，所有颜色都是顶部的 CSS 变量（RGB 数值，空格分隔）。`:root` 是浅色，`.dark` 是深色。

```css
:root {
  --accent: 0 113 227;   /* 强调色，默认 Apple 蓝。改成你喜欢的 RGB */
  --canvas: 251 251 250; /* 页面底色 */
  --ink: 23 23 23;       /* 主文字颜色 */
  /* ... */
}
```
例如想换成绿色强调色，把 `--accent` 改成 `52 199 89` 即可。深色模式记得同步改 `.dark` 里的 `--accent`。

### 换字体
字体栈在 [`tailwind.config.ts`](tailwind.config.ts) 的 `fontFamily.sans`。默认优先用系统字体（苹果设备上是 SF Pro，中文是苹方），保证原生质感和加载速度。

### 调间距 / 圆角 / 动效
直接改对应组件里的 Tailwind 类名，组件都在 [`components/`](components/) 下，文件名见名知意。

---

## 部署到 Vercel

### 方式一：通过 Git（推荐）
1. 把项目推到 GitHub / GitLab / Bitbucket 仓库。
2. 登录 [vercel.com](https://vercel.com/)，点击 **Add New → Project**，导入该仓库。
3. Vercel 会自动识别为 Next.js 项目，**无需任何配置**，直接点 **Deploy**。
4. 几十秒后即可获得一个 `*.vercel.app` 域名。后续每次 `git push` 都会自动重新部署。

### 方式二：通过命令行
```bash
npm i -g vercel   # 安装 Vercel CLI
vercel            # 首次会引导登录并创建项目
vercel --prod     # 部署到生产环境
```

### 绑定自定义域名
在 Vercel 项目的 **Settings → Domains** 添加你的域名，按提示在域名服务商处配置 DNS 即可。绑定后记得把 `data/content.ts` 里的 `site.url` 改成新域名。

---

## 项目结构

```
.
├── app/
│   ├── globals.css        # 全局样式 + 明暗主题的 CSS 变量（改配色看这里）
│   ├── layout.tsx         # 根布局、SEO 元信息、防闪屏脚本
│   └── page.tsx           # 首页，组装各个板块
├── components/
│   ├── theme-provider.tsx # 明暗主题状态与切换逻辑
│   ├── navbar.tsx         # 吸顶导航 + 主题切换按钮
│   ├── hero.tsx           # 首屏 / 关于我
│   ├── projects.tsx       # 项目作品卡片
│   ├── skills.tsx         # 技能工具栈
│   ├── timeline.tsx       # 经历时间线
│   ├── footer.tsx         # 页脚
│   ├── reveal.tsx         # 滚动淡入动效封装
│   └── section-heading.tsx# 板块统一小标题
├── data/
│   └── content.ts         # ★ 所有网站内容都在这里，改文案只动这个文件
├── tailwind.config.ts     # Tailwind 配置（字体、颜色映射、动画）
├── next.config.js         # Next.js 配置
├── tsconfig.json          # TypeScript 配置
└── package.json           # 依赖与脚本
```

---

## 常见问题

**Q：切换深色模式后刷新会闪一下白屏吗？**
不会。`app/layout.tsx` 里有一段在页面渲染前同步执行的脚本，会提前把主题应用好。

**Q：如何加一个新板块（比如「博客」）？**
1. 在 `data/content.ts` 加对应数据；
2. 在 `components/` 仿照现有组件写一个新组件；
3. 在 `app/page.tsx` 里引入并放到合适位置；
4. （可选）在 `data/content.ts` 的 `nav` 里加导航项，`href` 用新板块的 `id`。

**Q：移动端表现如何？**
所有板块都做了响应式，导航在小屏会自动隐藏菜单项、保留主题切换按钮。

**Q：安全提示？**
项目使用的 Next.js 已升级到修复了已知漏洞的版本（16.x）。建议定期 `npm update` 保持依赖更新。

---

用 Next.js 构建。祝你布置出满意的个人主页 👋
