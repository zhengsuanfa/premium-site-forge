<div align="center">

<img src="assets/cover.jpg" alt="Premium Site Forge — 一句话生成 Awwwards 级科技官网" width="100%" />

# Premium Site Forge

**一句话 → 一个看起来拿过 Awwwards 的科技官网。**

一个给 Claude Code / Codex 用的 Agent Skill：自动调研顶级网站 → 发散 4 个视觉方向 → 用 Codex 生成预览图让你挑 → 一次性实现带 WebGL 流光、玻璃拟态、滚动叙事的完整官网 → 在真实浏览器里桌面 + 手机双端验收。

[快速开始](#-30-秒安装) · [看案例](#-案例novax--极光玻璃) · [工作流](#-它是怎么工作的) · [English](#english)

![Claude Code](https://img.shields.io/badge/Claude%20Code-Skill-7C5CFF?style=flat-square)
![Codex](https://img.shields.io/badge/Codex-image%20gen-22D3EE?style=flat-square)
![Stack](https://img.shields.io/badge/Vite%20·%20React%20·%20Tailwind%20v4%20·%20Motion-FF6363?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-white?style=flat-square)

</div>

---

## 为什么做这个

让 AI 写官网，最常见的结果是：**能用，但没有质感。** 紫色渐变、居中大标题、三张卡片——一眼 AI 味。

问题不在代码能力，而在**设计决策**：没有参考、没有方向、没有让人挑选的环节、没有在浏览器里真的看一眼。

Premium Site Forge 把一个资深设计师 + 前端的完整工作路径固化成了 Skill：

> 先像设计总监一样**调研和发散**，再像前端工程师一样**收敛和实现**，最后像 QA 一样**在浏览器里逐屏验收**。

你只需要说一句：

```text
做一个有质感的科技型官网
```

## ✨ 案例：NOVAX · 极光玻璃

> 下面所有画面都来自这个 Skill 的**一次真实运行**：一句话输入，4 个方向，选 C，一次性做完。品牌 NOVAX 为虚构占位。

<img src="examples/novax-aurora-glass/screenshots/desktop-01-hero.jpg" alt="首屏：WebGL 流光 + 玻璃控制台" width="100%" />

| | |
|---|---|
| <img src="examples/novax-aurora-glass/screenshots/desktop-03-bento.jpg" alt="功能 Bento" /> | <img src="examples/novax-aurora-glass/screenshots/desktop-04-bento-row2.jpg" alt="Codex 生成的 3D 图标" /> |
| <img src="examples/novax-aurora-glass/screenshots/desktop-05-flow-train.jpg" alt="滚动叙事：训练" /> | <img src="examples/novax-aurora-glass/screenshots/desktop-07-flow-edge.jpg" alt="滚动叙事：边缘" /> |
| <img src="examples/novax-aurora-glass/screenshots/desktop-08-stats.jpg" alt="数据计数" /> | <img src="examples/novax-aurora-glass/screenshots/desktop-09-cta.jpg" alt="极光 CTA" /> |

<p align="center">
  <img src="examples/novax-aurora-glass/screenshots/mobile-01-hero.jpg" width="23%" />
  <img src="examples/novax-aurora-glass/screenshots/mobile-03-chip.jpg" width="23%" />
  <img src="examples/novax-aurora-glass/screenshots/mobile-04-flow.jpg" width="23%" />
  <img src="examples/novax-aurora-glass/screenshots/mobile-06-cta.jpg" width="23%" />
</p>

**这一版里有什么：**

- 🌌 **手写 WebGL 流光着色器**（零依赖，~150 行）：丝绸般的珊瑚 / 紫 / 青色光带，跟随鼠标视差，自动压暗文字区
- 🪟 **玻璃拟态**：悬浮胶囊导航、毛玻璃控制台，`backdrop-filter` + 1px 高光描边 + 胶片颗粒
- ⌨️ **会自己干活的控制台**：自动输入命令 → 进度条点亮 → 返回真实感结果，鼠标驱动 3D 倾斜
- 🔦 **光斑追随 Bento**：光标照亮卡片和边框；卡片里的 3D 芯片 / 主机 / 终端 / 护盾全部由 **Codex 生成**并自动抠成透明图
- 📜 **吸顶滚动叙事**：训练 → 推理 → 边缘三段，光线随滚动推进，每段一个实时动画
- 🔢 数字滚动计数、无限 Logo 跑马灯、流光描边按钮、Lenis 平滑滚动、`prefers-reduced-motion` 全覆盖

## 🎨 它不是直接写代码——它先让你挑

同一句话，Skill 发散出 4 个**真正不同**的方向，并用 Codex 直接生成整页预览图：

| A · 暗黑精密 | B · 温润编辑 | C · 极光玻璃 ✅ | D · 工业仪表 |
|---|---|---|---|
| <img src="examples/novax-aurora-glass/previews/A-dark-precision.jpg" /> | <img src="examples/novax-aurora-glass/previews/B-warm-editorial.jpg" /> | <img src="examples/novax-aurora-glass/previews/C-aurora-glass.jpg" /> | <img src="examples/novax-aurora-glass/previews/D-industrial-instrument.jpg" /> |
| Linear / Resend / Vercel | Anthropic / Cursor | Raycast / Stripe / React Bits | Nothing / Teenage Eng. / Anime.js |

你选一个，它才开始实现。**这一步，是一次成型的关键。**

## 🧭 它是怎么工作的

```
一句话需求
   │
   ├─ 1 调研    后台子代理扫 Motion Sites · Godly · Awwwards · Aceternity · React Bits · Magic UI
   │            + Linear / Raycast / Stripe 等标杆，提取真实色值、字体、首屏构图、招牌动效
   ├─ 2 发散    合成 4 个差异明确的视觉方向（明暗 / 冷暖 / 字体性格 / 动效能量）
   ├─ 3 出图    Codex 并行生成 4 张整页预览图 → 你来选
   ├─ 4 实现    Vite + React + Tailwind v4 + Motion + Lenis，按区块蓝图一次性写完
   ├─ 5 素材    Codex 生成纯黑底 3D 渲染 → 亮度抠图 → 透明 WebP
   └─ 6 验收    真浏览器 1440 × 900 + 375 × 812 逐屏检查，对照 13 条踩坑清单修复
```

## 🚀 30 秒安装

**Claude Code（插件市场）**

```bash
/plugin marketplace add zhengsuanfa/premium-site-forge
/plugin install premium-site-forge@premium-site-forge
```

**或者手动复制（Claude Code / Codex 通用）**

```bash
git clone https://github.com/zhengsuanfa/premium-site-forge.git
cp -r premium-site-forge/skills/premium-site-forge ~/.claude/skills/     # Claude Code
cp -r premium-site-forge/skills/premium-site-forge ~/.codex/skills/      # Codex
```

然后直接说：

```text
做一个有质感的科技型官网，品牌叫 XXX，做 AI 算力的
```

**依赖**：Node 18+；出图需要 [Codex CLI](https://github.com/openai/codex)（`codex features list` 里 `image_generation` 为 true）；截图验收可选 `playwright-core` + 本机 Chrome。

**只想要这个官网？**

```bash
cd premium-site-forge/skills/premium-site-forge/templates/aurora-glass
npm install && npm run dev
```

## 📦 仓库里有什么

```
skills/premium-site-forge/
├── SKILL.md                  # 工作流本体：7 个阶段，每步做什么、何时停下来问你
├── references/
│   ├── reference-sites.md    # 13 个精选案例的视觉签名 + 调研子代理的任务书
│   ├── directions.md         # 4 个验证过的视觉方向（色值 / 字体 / 首屏 / 动效 / 适用行业）
│   ├── codex-prompts.md      # 整页预览图 & 3D 素材的提示词模板
│   ├── blueprint.md          # 8 个区块的职责 + 组件配方 + 各方向换皮指南
│   └── pitfalls.md           # 13 个真实踩过的坑和修法（WebGL / 混合模式 / 移动端…）
├── scripts/
│   ├── gen-previews.sh       # 并行调用 Codex 生成方向预览图
│   ├── gen-asset.sh          # 一条命令生成透明 3D 素材
│   ├── luma_key.py           # 纯黑底 → 透明 WebP（亮度抠图）
│   └── capture.mjs           # 桌面 + 手机自动截图验收
└── templates/aurora-glass/   # 本案例的完整源码，可直接运行
```

## 🙏 灵感来源

[Linear](https://linear.app) · [Raycast](https://raycast.com) · [Stripe](https://stripe.com) · [Vercel](https://vercel.com) · [Resend](https://resend.com) · [Aceternity UI](https://ui.aceternity.com) · [React Bits](https://reactbits.dev) · [Magic UI](https://magicui.design) · [Anime.js](https://animejs.com) · [Awwwards](https://www.awwwards.com) · [Godly](https://godly.website)

所有组件均为自行实现，未拷贝上述站点或组件库的代码与素材。

## English

**Premium Site Forge** is an Agent Skill for Claude Code and Codex that turns a one-line brief into an Awwwards-grade tech website. It researches real reference sites, synthesizes four distinct visual directions, renders a full-page mockup for each with Codex image generation so *you* pick one, then builds it (Vite · React · Tailwind v4 · Motion · Lenis) with a hand-written WebGL silk shader, glassmorphism, a live command palette, spotlight bento with Codex-generated 3D renders, sticky scroll storytelling — and verifies it in a real browser at desktop and mobile sizes against a checklist of 13 real-world pitfalls.

Install: `/plugin marketplace add zhengsuanfa/premium-site-forge`, or copy `skills/premium-site-forge` into `~/.claude/skills/` or `~/.codex/skills/`. Then just ask: *"build a premium landing page for our AI startup."*

## License

MIT © zhengsuanfa
