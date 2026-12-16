# SoulPlus-Next Bugfix（纯净修复版）

面向南加 / 魂加 / 北加 / 白加 / 东加等 Plus 系列论坛的**最小侵入 Bug 修复版**脚本。

本分支只做一件事：**紧跟上游《南加北加论坛强化脚本（凛+）》最新代码，仅修复已知 Bug**，不做任何激进改造或界面重做。适合偏好原汁原味、只想消除报错与异常的用户。

---

## 本分支包含什么

- 上游基线：`soul-plus-next.original.user.js`（上游原始代码镜像，零修改，用于差异比对）
- 可安装脚本：`soul-plus-next.bugfix.user.js`（上游最新代码 + 最小侵入修复）

### 最小侵入修复清单（5 处）

1. **Fetch 上下文修复**：`fetchWithRetry` 内显式绑定 `unsafeWindow`/`window`，修复 Chromium / Edge 下 `TypeError: Failed to execute 'fetch' on 'Window': Illegal invocation`。
2. **暗黑模式 CSS 语法修复**：修正 `color: color:` 拼写错误。
3. **原生暗黑适配**：`html.rinsp-dark-mode` 增加 `color-scheme: dark;`。
4. **Dark Reader 防二次反色**：`applyDarkTheme` 内动态注入 / 移除 `<meta name="darkreader-lock">`。
5. **购买异常兜底**：购买失败时不再无条件整页刷新，改为在销售框内展示失败原因；`content outdated` 时仍保持刷新行为。

### 额外安全项（非功能改动）

- **独立元数据与更新源**：`@name`、`@namespace`、`@updateURL`、`@downloadURL` 均指向本仓库 `bugfix` 分支，与凛版完全隔离。
- **冲突检测**：与凛版或增强版同时启用时，后加载的脚本自动停用并弹出顶部红色提示条。

---

## 安装

### 前提
安装任意一款支持 Userscript 的现代浏览器扩展：
- [Tampermonkey](https://www.tampermonkey.net/)
- [ScriptCat](https://docs.scriptcat.org/)
- [Violentmonkey](https://violentmonkey.github.io/)

### 安装地址
- [GitHub Raw（即时更新）](https://raw.githubusercontent.com/jiozhaoyue/soul-plus-next/bugfix/soul-plus-next.bugfix.user.js)
- [jsDelivr 镜像](https://cdn.jsdelivr.net/gh/jiozhaoyue/soul-plus-next@bugfix/soul-plus-next.bugfix.user.js)

> 请勿与凛版或 SoulPlus-Next 增强版同时启用。

---

## 自动更新

- 脚本头部内建 `@updateURL` / `@downloadURL`，指向本仓库 `bugfix` 分支。
- 与凛版更新地址完全独立，不会劫持或覆盖凛版更新。
- 如需完整增强、性能优化与范围受限广告屏蔽，请改用 [main 分支的增强版](https://github.com/jiozhaoyue/soul-plus-next)。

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

**Q: 这个分支和 main 分支有什么区别？**
A: `bugfix` 分支只做最小侵入修复并紧跟上游；`main` 分支是激进改造版，带现代化界面组件、增强功能与广告屏蔽。两者互不依赖。

**Q: 会和凛版同时启用冲突吗？**
A: 会检测并阻止。同一页面只允许一个脚本，后加载的脚本会自动停止并提示。

**Q: 上游凛版还在更新吗？**
A: 是的，上游《凛+》持续维护中。本分支会跟随上游最新代码重新应用最小修复。

---

## 开源许可与致谢

- 本项目基于 [MIT License](LICENSE) 开源。
- 致敬经典 Chrome 扩展 soul-plus-plus 原作者 FetchTheMoon。
- 感谢油猴移植版《南加北加论坛强化脚本（凛+）》维护者 遠坂凛（tousakarin）。
- 后续维护与修复由 jiozhaoyue 负责。

---

## 免责声明

本项目仅用于学习与个人使用，所有脚本按“现状”提供，不附带任何明示或暗示的担保。使用本脚本产生的任何后果由使用者自行承担。
