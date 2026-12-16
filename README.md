# SoulPlus-Next (魂+ Next)

面向南加 / 魂加 / 北加 / 白加 / 东加等 Plus 系列论坛（South-Plus、Soul-Plus、North-Plus 及相关镜像站）的现代化全功能体验增强脚本。

本项目继承自经典浏览器扩展 [FetchTheMoon/soul-plus-plus-chrome-extension](https://github.com/FetchTheMoon/soul-plus-plus-chrome-extension)（Soul++）与油猴移植版《南加北加论坛强化脚本（凛+）》（SleazyFork ID: 454120，**上游仍在持续维护**）。SoulPlus-Next 在紧跟上游最新代码的基础上，提供两个独立的分支版本：

- **SoulPlus-Next（增强版，`main` 分支）**：激进改进，内置多项体验增强、性能优化、范围受限广告屏蔽与现代化界面组件层；采用 TypeScript + esbuild + Preact 工程化构建。
- **SoulPlus-Next Bugfix（纯净修复版，`bugfix` 分支）**：保守跟随上游，仅以最小侵入修复已知 Bug，方便偏好原汁原味的用户；独立分支、独立更新源，与 `main` 互不影响。

---

## 为什么选择 SoulPlus-Next

- **不与上游冲突**：元数据、更新源、存储键与上游完全独立，`@namespace`、`@updateURL`、`@downloadURL` 均指向本仓库，绝不会劫持或覆盖凛版更新。
- **绝不与凛版同时运行**：内置冲突检测，若检测到凛版或另一分支同时启用，后加载的脚本会自动停用并弹出醒目提示，避免双重注入。
- **范围受限广告屏蔽**：只隐藏页面顶部 `#header` 内已知的固定推广位，**不拦截任何网络请求、不删除页面 DOM 节点**，与 uBlock Origin / AdGuard 等反广告扩展和平共存、互不干扰。
- **上游同步**：增强版完整同步上游最新代码，同时叠加自身增强；Bugfix 版基于上游最新源码，仅保留 5 处最小修复。

---

## 版本对比

| 特性 | SoulPlus-Next（增强版） | SoulPlus-Next Bugfix（纯净修复版） | 上游《凛+》 |
| :--- | :---: | :---: | :---: |
| 跟随上游最新代码 | 是（叠加增强） | 是（仅最小修复） | 上游本体 |
| Fetch 上下文修复（Illegal invocation） | 是 | 是 | 否 |
| 购买失败不整页刷新、即时展示原因 | 是 | 是 | 否 |
| 暗黑模式 `color: color:` 语法修复 | 是 | 是 | 否 |
| `color-scheme: dark` 原生暗黑适配 | 是 | 是 | 否 |
| Dark Reader 防二次反色（`darkreader-lock`） | 是 | 是 | 否 |
| 跨镜像域名 GM 配置同步 | 是 | 否 | 否 |
| 免刷新回帖草稿自动清理 | 是 | 否 | 否 |
| J / K 快捷翻页 + 弹窗防误触 | 是 | 否 | 否 |
| 长列表 `content-visibility` 性能优化 | 是 | 否 | 否 |
| 贤者模式图片遮罩增强（防闪烁） | 是 | 否 | 否 |
| 范围受限顶部广告屏蔽（可开关） | 是 | 否 | 否 |
| 同时启用冲突检测与提示 | 是 | 是 | 否 |
| 独立更新源（不占用凛版） | 是 | 是 | 凛版自身更新源 |

> 上游《凛+》持续维护中。SoulPlus-Next 只做增量增强，不替代、不冒充上游。

---

## 核心功能

### 1. 免刷新交互与智能草稿保护（增强版）
- **购买免刷新**：异步拉取售价元数据并就地完成购买，不清空当前浏览上下文。
- **回帖免刷新**：异步提交回帖并定位到新增楼层。
- **草稿自动保存与恢复**：输入内容实时保存到本地草稿池，意外关闭页面后可自动还原；回帖成功后自动清理草稿，避免旧草稿反复弹出。

### 2. 现代暗黑模式与反色保护（双版本）
- 原生声明 `color-scheme: dark`，统一滚动条、表单控件与输入框的深色渲染。
- 动态注入 `darkreader-lock`，防止 Dark Reader 等第三方反色扩展导致文字发白或双重反色。
- 修复原版 CSS 语法错误（`color: color:`），消除控制台样式告警。

### 3. 极速键盘导航与弹窗防误触（增强版）
- 支持 `J` / `K` 键快速翻页，无延迟。
- 弹窗上下文感知：当处于图墙、设置面板、搜索输入等状态时自动抑制快捷键，避免误翻页。

### 4. 跨镜像域名配置同步（增强版）
- 南+ 镜像域名众多（`south-plus.net`、`south-plus.org`、`soul-plus.net`、`north-plus.net`、`white-plus.net`、`east-plus.net` 等）。
- 配置存储以 GM 存储作为跨域单一事实来源，切换镜像站不丢失偏好设置。

### 5. 渲染性能与贤者模式（增强版）
- 使用 `content-visibility: auto` 延迟绘制屏幕外的长楼层与列表，改善滚动帧率。
- SFW 贤者模式对敏感图片即时脱敏、替换头像，并消除懒加载图片时的明暗闪烁。

### 6. 范围受限广告屏蔽（增强版）
- 仅隐藏 `#header` 内已知的固定推广位（顶部 logo 右侧推广链接、导航下方推广图条等），不触及帖子内容与站点原生图片。
- 可在脚本设置中随时开关，亦可关闭以完全还原原貌。
- **不拦截网络请求、不移除 DOM 节点、不注入任何外部规则列表**，可与反广告扩展同时使用而不冲突。

### 7. 冲突检测（双版本）
- 当检测到同一页面同时启用了凛版或 SoulPlus-Next 的另一分支时，后加载的脚本会自动停止并向页面顶部弹出红色提示条，提醒用户只保留一个脚本。
- 冲突检测通过 DOM 共享标记与上游特征文本完成，不依赖脚本沙箱共享变量，兼容 Tampermonkey、ScriptCat、Violentmonkey。

---

## 工程化构建（仅 main 增强版）

增强版源码位于 `src/`，采用 **TypeScript + esbuild + Preact** 构建：

- `src/legacy/legacy-core.js`：现有完整的用户脚本实现（渐进式迁移尚未拆分完，保持功能不回归）。
- `src/modern/`：Preact 现代化界面组件层（顶部快捷工具条、设置面板、开关绑定与现代化皮肤样式）。
- `src/main.ts`：入口，加载 legacy 核心并在 DOM 就绪后挂载现代组件层。
- `src/userscript.meta.js`：userscript 元数据头部。

```bash
npm install          # 安装 esbuild / typescript / preact
npm run build        # 构建生成 soul-plus-next.user.js
npm run typecheck    # TypeScript 类型检查
npm run check        # 语法检查
```

构建产物 `soul-plus-next.user.js` 为自包含 IIFE，无外部依赖，可直接安装；`legacy-core.js` 的原有功能与全部修复保持不变。

> `bugfix` 分支为独立分支，不包含此工程化层，保持单文件最小侵入形态。

---

## 仓库文件说明

| 文件名 | 说明 |
| :--- | :--- |
| [soul-plus-next.user.js](soul-plus-next.user.js) | **增强版**：上游最新代码 + 全部增强功能、广告屏蔽、冲突检测与现代化界面组件 |
| [soul-plus-next.original.user.js](soul-plus-next.original.user.js) | **上游基线存档**：上游原始代码镜像（零修改），用于差异比对与合规审查 |
| `bugfix` 分支 | **纯净修复版**：独立分支维护（上游最新代码 + 5 处最小侵入修复 + 冲突检测），见 [bugfix 分支](https://github.com/jiozhaoyue/soul-plus-next/tree/bugfix) |

---

## 安装

### 前提
安装任意一款支持 Userscript 的现代浏览器扩展：
- [Tampermonkey](https://www.tampermonkey.net/)
- [ScriptCat](https://docs.scriptcat.org/)
- [Violentmonkey](https://violentmonkey.github.io/)

### 安装地址

**增强版 SoulPlus-Next**
- [GitHub Raw（即时更新）](https://raw.githubusercontent.com/jiozhaoyue/soul-plus-next/main/soul-plus-next.user.js)
- [jsDelivr 镜像](https://cdn.jsdelivr.net/gh/jiozhaoyue/soul-plus-next@main/soul-plus-next.user.js)

**纯净修复版 SoulPlus-Next Bugfix（独立 `bugfix` 分支）**
- [GitHub Raw（即时更新）](https://raw.githubusercontent.com/jiozhaoyue/soul-plus-next/bugfix/soul-plus-next.bugfix.user.js)
- [jsDelivr 镜像](https://cdn.jsdelivr.net/gh/jiozhaoyue/soul-plus-next@bugfix/soul-plus-next.bugfix.user.js)

> 请只安装其中一个分支，不要与凛版同时启用。

---

## 自动更新

- 脚本头部内建 `@updateURL` 与 `@downloadURL`，统一指向本仓库 `main` 分支，**与凛版的更新地址完全独立**。
- 向 `main` 分支提交代码后，GitHub Actions 自动构建、类型检查并校验增强版脚本；`bugfix` 分支同样有独立校验与发布流程。
- 客户端在脚本管理器例行检查更新时自动拉取最新版本。

---

## 更新日志

### 当前版本
- 上游基线同步至最新代码（跟随上游持续维护）。
- 新增范围受限顶部广告屏蔽，支持设置面板开关，不改动 DOM、不拦截网络。
- 新增跨脚本冲突检测：与凛版或另一分支同时启用时自动停用后加载者并顶部提示。
- 重写全部元数据与文档，彻底剔除对凛版更新 URL 的引用，准确标注上游维护状态。
- 清理界面中残留的旧项目名称，统一为“魂+ Next / SoulPlus-Next”。

### 更早版本
- 修复 Chromium / Edge 下 `Illegal invocation` 异步错误。
- 修复暗黑模式 CSS 语法错误并注入 `darkreader-lock` 防止与 Dark Reader 冲突。
- 购买异常时在销售框显示失败原因，不再无条件整页刷新。
- 增强版新增免刷新回帖草稿清理、J/K 快捷翻页弹窗防误触、跨镜像 GM 配置同步、长列表 `content-visibility` 优化与贤者模式遮罩增强。

---

## 支持的镜像域名

- south-plus.net / south-plus.org
- soul-plus.net
- north-plus.net
- white-plus.net
- east-plus.net
- level-plus.net
- snow-plus.net
- spring-plus.net
- summer-plus.net
- blue-plus.net
- imoutolove.me

---

## 常见问题

**Q: 会和反广告插件（uBlock Origin、AdGuard 等）冲突吗？**
A: 不会。本脚本的广告屏蔽只通过 CSS 隐藏 `#header` 内固定的已知推广位，不拦截网络请求、不移除 DOM 节点、不添加任何规则列表，与反广告扩展的功能互不重叠。

**Q: 可以和凛版同时安装吗？**
A: 可以同时安装，但同一页面只应启用一个。若同时启用，后加载的脚本会自动停止并弹出红色提示条，请到脚本管理器停用另一个后刷新。

**Q: 两个分支该选哪个？**
A: 想要完整增强、性能优化与广告屏蔽选「增强版」；只想保守跟随上游、只修 Bug 选「纯净修复版」。

**Q: 脚本会自动更新到凛版吗？**
A: 不会。本仓库所有脚本的 `@updateURL` / `@downloadURL` 均指向 `jiozhaoyue/soul-plus-next`，与凛版更新源完全隔离。

---

## 开源许可与致谢

- 本项目基于 [MIT License](LICENSE) 开源。
- 致敬经典 Chrome 扩展 soul-plus-plus 原作者 FetchTheMoon。
- 感谢油猴移植版《南加北加论坛强化脚本（凛+）》维护者 遠坂凛（tousakarin），上游仍在持续更新。
- 后续维护、增强与重构由 jiozhaoyue 负责。

---

## 免责声明

本项目仅用于学习与个人使用，所有脚本按“现状”提供，不附带任何明示或暗示的担保。使用本脚本产生的任何后果由使用者自行承担。
