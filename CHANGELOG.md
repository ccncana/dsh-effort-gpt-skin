# 更新日志 · dsh-effort-gpt-skin

本项目采用语义化版本号。以下按版本记录用户可见的变化。

## 2.1.0 — 2026-12-31 · GPT 闪电双模式、球状闪电与黑洞吸积盘重做

**作者**：ccncana、DeepSeek V4.1 Flash（小 D）；本轮视觉迭代由用户实机验收反馈驱动，验收测试脚本由 `workbuddy/hy4.1-flash`（免费模型）协作编写并经主代理验收复跑。  
**许可**：MITNC-1.1（`LicenseRef-MITNC-1.1`）；2.0.3 的许可/文档升级与 2.1.0 一并同步到 GitHub。

### 新增

- **GPT 主题双闪电模式**：最高档新增 `Arc`（多向电弧簇，默认）与 `Plasma`（等离子碎闪），独立弹层左上角星芒按钮右侧新增胶囊切换按钮（仅 GPT 显示）；也可用配置 `lightning: arc | plasma` 指定默认值，手动选择保存在 `localStorage` 的 `dsh-effort-gpt-skin:lightning`。
  - `Arc`：中点位移分形电弧簇；空闲 16 / 拖动 20 簇上限，12 / 20 槽位均匀分布覆盖整条；每簇 5–7 条主弧 + 子叉，寿命约 1.3–1.9s，扩散/衰减/闪烁整体减速 3 倍；内芯按簇从 8 色电光色板（紫、青、电光蓝、洋红、粉、金、薄荷绿、橙）随机，光晕使用青→蓝→紫→洋红高对比渐变；整体粗细翻倍；移除中心光斑与星芒。
  - `Plasma`：小爆裂电火花数量约 3 倍、无大爆裂；寿命 1.36–2.4s、出现间隔 ×2/3；尺寸翻倍、中心白热亮芯与紫色系改为逐簇随机 8 色；同屏上限 18/22。
- **GPT 球状闪电旋钮**：深色球体 + 双层内联 SVG 电丝（外圈锯齿电弧环、中心星芒、8 条径向分支电丝、亮节点）；第二层 6.8s/圈慢转，外圈光晕 4.2s 呼吸；减少动态效果时停止动画。
- **Nebula 黑洞旋钮**：纯黑事件视界按钮 + 按钮外扁平吸积盘（中心白→外缘近黑渐变、5 股螺旋细纹、外缘渐隐、6.2s/圈旋转高光）；贴边奶白/暖金亮环与金橙→紫渐变光晕；弹层卡片裁剪超出部分。
- **GPT 星尘**：背景粒子 52 → 26。

### 修复

- **独立入口圆钮中心小点**：当前档位刻度 `.dg-effort-tick[data-active]` 的 `z-index:4` 高于圆钮 `z-index:3`，圆钮中心显示成主题色“洞”；独立入口圆钮层级提到 5。
- **Aurora 圆钮回退原生白色**：重构 GPT 滑钮样式时误覆盖 Aurora/Nebula 规则，已恢复 Aurora 冰青瓷感滑钮规则。
- Nebula 吸积盘经多轮调整：去掉内嵌黑色覆盖圆与多余斜切白光/光子环，改为纯黑视界 + 外部椭圆盘；修正边界过窄/过厚、尖角、同心环与卡片溢出，最终为扁平椭圆 + 螺旋蚊香纹 + 卡片内裁剪。

### 验证

- 自动化：`test-effort-readonly` **68**、`gpt-rc4-state-tests` **33**、`test-effort-labels` **16**、新增 `test-gpt-lightning` **28**（Arc/Plasma 随机生成、300 帧模拟、余烬生命周期、Node mock 性能），共 **145** 项通过。
- 真机：2026-12-31 在本机 DSH `0.4.1-alpha.1` 桌面版逐项验收三种主题、Arc/Plasma 模式、球状闪电滑钮、Nebula 黑洞吸积盘、Aurora 滑钮，以及关闭 Claude 风格后的独立入口（含修复后的中心点）。
- Node mock 2D ctx 统计（仅 JS/路径构建，非 GPU 实测）：最终 Arc 约 0.2ms/帧、约 700 次 stroke/帧；Plasma 约 0.14ms/帧、约 500 次 stroke/帧。

### 发布

- 版本号 `2.0.3` → `2.1.0`；npm 发布 `2.1.0`，GitHub Release `v2.1.0` 一并同步 2.0.3 的 MITNC-1.1 许可/文档变更（GitHub 上一 Release 为 `v2.0.2`）。

## 2.0.3 — 2026-12-30 · 许可证升级为 MITNC-1.1

**许可**：`MIT + No Capture License（MITNC-1.1，LicenseRef-MITNC-1.1）` 替换原 MITNC-1.0；此前已发布版本（`2.0.0-beta.1`–`2.0.2`）继续按 MITNC-1.0 提供，`1.0.0`、`1.1.0` 继续按 MIT 提供；本版仅将版本号由 `2.0.2` 升至 `2.0.3`，运行时未变。

### 许可变更

- **`LICENSE` 替换为官方 v1.1 全文**：取自 [the-shop/mitnc v1.1](https://github.com/the-shop/mitnc/blob/v1.1/LICENSE)（SHA-256 与官方发布清单一致），仅将版权行替换为 `the dsh-effort-gpt-skin authors`，条款未改。
- **1.1 要点**：由点名排除 Anthropic 改为按行为排除（以公开第三方作品训练通用模型，却非对称限制合法研究，或对前沿模型做非对称 VIP 门控）；新增云中间商有限覆盖、明确安全港、30 天可验证纠正后的自动恢复，以及非排除方临时使用 AI 服务的边界。
- **许可仍属 source-available**，不是 OSI 开源许可；`package.json` 继续使用 `SEE LICENSE IN LICENSE`，无需改动。
- **文档同步**：README 版本行与“许可证”段落同步为 1.1，并注明 1.0 发行物不追溯；本次只改版本号、许可与文档，不改 `client.body.js`、`styles.css`、`index.js`、`client.js`、`cordis.patch.yml`，无需重建。

## 2.0.2 — 2026-12-28 · 核对支持 DSH 0.4.0-rc.1

**作者**：ccncana、DeepSeek V4.1 Flash（小 D）。本次核对没有 GPT 参与，项目历史贡献署名与版权行不变。  
**许可**：MITNC-1.0（`LicenseRef-MITNC-1.0`）；1.0.0、1.1.0 发行物仍按原 MIT 提供。  
**状态**：正式兼容性核对维护版，接替 `2.0.1` 作为最新稳定发行；`2.0.1`、`2.0.0`、`2.0.0-beta.1` 保留为历史。

### 兼容性核对（目标：官方最新 `0.4.0-rc.1`）

- **版本确认**：截至 2026-12-28，`@deepseek-ai/dsh` 的 npm `latest` / `next` 均为 `0.4.0-rc.1`（`alpha` 为 `0.4.0-alpha.3`），GitHub 最新 Release 为 `dsh-v0.4.0-rc.1`；官方没有发布 `0.4.1-rc.1`。本次按实际最新的 `0.4.0-rc.1` 核对。官方 npm tarball 已下载，SHA-512 与 registry integrity 一致。
- **不需要改版本声明**：`engines.dsh` 与 `dsh.engines.dsh` 保持 `^0.3.0-rc.4 || ^0.4.0-alpha.1`。用 semver 7.7.4 实测：该范围接受 `0.4.0-alpha.1`、`0.4.0-alpha.3`、`0.4.0-rc.1`、`0.4.0`、`0.4.1`，拒绝 `0.5.0-alpha.1`；官方 rc.1 的 `dsh-app-boot` 实际以 `semver.satisfies(runtimeVersion, range, { includePrerelease: true })` 检查 `engines.dsh`。若改成 `^0.4.0-rc.1` 反而会拒绝仍受支持的 alpha 预发布，因此保持并集不变。
- **运行时接口复核**：对照 npm 官方 `0.4.0-rc.1` 发布源码，`api-session-controller` 的 `commands.ts`（含 `selectModel`）、模型选择 `ModelSelect.tsx` / `directory.ts`、`client-ui-session`、`client-ui-slots`、`client-ui-renderer`（含 `useDocumentPortal`、`scoped-slots`、`document-portal`）与 `0.4.0-alpha.1` 逐字节相同（SHA-256 一致）。`selectModel` 顺序仍为 `resolveAgent → serializeImageAdmission → requireModel → resolveCallConfig → agent.model.select`；安全拒绝白名单仍只认 `session/writer-held`、`session/not-found`，未扩大；`session/agent-busy` 仍保守锁定。`ModelDirectory.select()` 仍返回异步 `RemoteResult`。官方原生菜单自 alpha.1 起也允许 continuable 子代理选择模型（`modelSelectable`），本插件继续只对普通会话（`subagentAddress === undefined`）放开写入，continuable 子代理保持只读，让原生菜单承担该场景的选择。
- **输入区 DOM 复核**：`client-ui-conversation` 的 `InputBar.tsx` 相对 alpha.1 仅新增 `data-composer-session`、attachments 外层 `div`、向 `DraftEditor` 传入 `renderSlot`，并为 `conversation.input.model` 加一层 `div.model` 包裹；`conversation.input.right` / `conversation.input.model` 槽位、`[data-composer-card]`、`[data-conversation-scroll]` 与原生单 button 触发器（`type=button`、`aria-haspopup="menu"`、`aria-expanded`、`disabled={locked}`、内联 `--dsh-model-anchor`）保持不变。`Off` 隐藏集合仍为 `deepseek-account` / `deepseek-official`。
- **附带核对**：`@deepseek-ai/dsh-web-app` 的 `standard.patch.yml` 在 rc.1 与 alpha.1 无差异；独立的自制 `dsh-claude-preset-lite` 的引擎范围同样接受 rc.1，其记忆层所用 `defineTool` 与 `systemPrompt.section()` 在 rc.1 仍存在。本版不修改该独立插件。

### 未改与验证

- **未改运行时**：`client.body.js`、`styles.css`、`index.js`、`cordis.patch.yml`、`LICENSE` 不变；重建 `client.js` 与 `2.0.0` / `2.0.1` 字节一致（222,188 bytes，SHA-256 `18b9135cd34b42f9745496b5c3ea85d25695e64e125d7c775827b57998f3ac84`）。
- **自动测试**：`test-effort-readonly.mjs` 68 项、`gpt-rc4-state-tests.mjs` 33 项、`test-effort-labels.mjs` 16 项全部通过。
- **未做真机**：本机运行的是 `0.4.0-alpha.1`（Desktop 内置），没有安装 `0.4.0-rc.1`，因此 rc.1 的结论来自官方发布源码比对与 semver 检查，不是 rc.1 真机 UI 验证。此前跳过的触屏、高对比/强制颜色、极窄输入区/200% 缩放、多会话并发窗口、热重载等专项矩阵仍属于已知限制，不因本版改变。

## 2.0.1 — 2026-12-25 · 适配 DSH 0.4.x

**作者**：ccncana、DeepSeek V4.1 Flash（小 D）、GPT（ChatGPT / OpenAI；早期版本署名 GPT-6.3 Astra）。  
**许可**：MITNC-1.0（`LicenseRef-MITNC-1.0`）；1.0.0、1.1.0 发行物仍按原 MIT 提供。  
**状态**：正式兼容性维护版，接替 `2.0.0` 作为最新稳定发行；`2.0.0` 与 `2.0.0-beta.1` 保留为历史。

### 兼容性更新

- **放宽 DSH 版本声明**：`package.json` 的 `engines.dsh` 与 `dsh.engines.dsh` 同步由 `^0.3.0-rc.4` 更新为 `^0.3.0-rc.4 || ^0.4.0-alpha.1`。旧的 `^0.3.0-rc.4` 按 0.x 规则只接受到 `<0.4.0`；而单独写成 `>=0.3.0-rc.4 <0.5.0` 会因 SemVer 预发布规则漏掉 `0.4.0-alpha.1`。并集保留对 `0.3.0-rc.4`、`0.3.0-rc.5`、`0.3.0` 的支持，接受从 `0.4.0-alpha.1` 起的 0.4.x 预发布与正式版，并拒绝 `0.3.0-rc.3`、`0.5.0-alpha.1` 及更高版本。
- **官方指南复核**：截至 2026-12-25，官方 0.4.x 仅发布预发布 `0.4.0-alpha.1`。核对其官方升级指南后，未发现涉及本插件所用槽位、服务或事件监听的破坏项：`conversation.input.right` / `conversation.input.model` 仍由输入栏渲染，渲染器仍写入 `data-slot`，`data-composer-card`、`data-conversation-scroll` 保留；`useDocumentPortal` 仍是标准属性，`slots.inject()` / `slots.register()`、`ctx.inject()` / `ctx.effect()` 用法不变。Cordis 关联服务键名分隔符、监听器选项等 0.4 调整不涉及本插件（本插件未使用关联服务键，也未调用 `ctx.on()` / `ctx.once()`）。
- **模型选择与写入链复核**：0.4.0-alpha.1 仍提供 `uiSession.adapter.current`、`sessions.subagentAddress()`、`modelDirectories.directoryFor(sessionId)` 及其 `directory.store` / `select()`；`ModelDirectory.select()` 的异步 `RemoteResult` 返回结构与 rc.5 相同，插件的写入控制器已按该结构结算。原生模型选择器仍只有一个 `button[type=button][aria-haspopup="menu"]`，仍带 `aria-expanded`、`disabled={locked}` 与内联 `--dsh-model-anchor`。`SessionController.selectModel` 的写入顺序与安全拒绝码保持，插件仍只把 `session/writer-held`、`session/not-found` 作为“明确未应用”释放，白名单未扩大。
- **Claude 皮肤协调**：作者已实测 `dsh-claude-style` 与 DSH 0.4 无冲突；启用时继续 Claude 优先，独立模式在未启用或未接管时工作。

### 验证与范围

- `client.body.js`、`styles.css` 未改，重建的 `client.js` 与 `2.0.0` 字节一致（SHA-256 `18b9135cd34b42f9745496b5c3ea85d25695e64e125d7c775827b57998f3ac84`）。自动测试重新通过：v2 行为 `68` 项、文案映射回归 `16` 项。
- 作者在另一台 0.4.x 机器强制加载实测无使用障碍。本机安装为 DSH Desktop `0.3.0-rc.5`，未在本机安装 `0.4.0-alpha.1` 做完整真机矩阵；0.4.x 结论来自官方升级指南、发布源码与作者实机反馈。
- 版本范围按 SemVer 覆盖整个 0.4.x，但后续 0.4.x 若改动原生选择器 DOM、目录服务或错误语义仍需复核。此前跳过的触屏、高对比/强制颜色、极窄输入区/200% 缩放、多会话并发窗口、热重载等专项矩阵仍属于已知限制，不因本版改变。

## 2.0.0 — 2026-12-24 · 独立模式正式版

**作者**：ccncana、DeepSeek V4.1 Flash（小 D）、GPT（ChatGPT / OpenAI；早期版本署名 GPT-6.3 Astra）。  
**许可**：MITNC-1.0（`LicenseRef-MITNC-1.0`）；1.0.0、1.1.0 发行物仍按原 MIT 提供。  
**状态**：由 `2.0.0-beta.1` 完成确认后发布的正式版，功能与 Beta 候选一致，作为最新稳定发行（Latest）；Beta 标签作为历史保留。

### 正式版内容

- **独立 Effort 入口**：无需启用 `dsh-claude-style` 也能使用。主体是跟随主题的渐变药丸，只显示当前档位与必要时态文字（`Read-only`、`Applying…`、`Unconfirmed`、`Conflict`）；删去 `Effort` 前缀与 `Draft preview` 徽标。弹层固定在入口按钮上方约 8px，宽度固定为 `min(360px, calc(100vw - 16px))`，拖动与短提示出现时不会撑宽或撑高。
- **模式协调**：每个输入区独立判定，Claude 优先（连续约 120 ms 无接管信号才显示独立入口）；启用 Claude 皮肤时保留原弹层/触发按钮增强与档位显示名映射，不启用时使用独立模式。
- **草稿预览与显式确认**：点档位、拖滑块、键盘操作只更新预览；`Current` 始终为保存值，只有 `Confirm` 提交。正常预览、拖动、确认成功不显示解释性灰字；只保留只读、繁忙、已是当前值、档位不可用、草稿过期、显式保存默认档位等必要单行短提示，并预留一行高度避免松手时跳动。
- **连续跟手滑块**：主指针拖动填充、圆钮与粒子连续跟随；标题与读屏文本按最近档位离散预览，中点取较高档；松手只定稿草稿，约 150 ms ease-out 吸附；取消/失焦/状态变化恢复或清空。保留原生 range 键盘与辅助技术语义；缺省、未知、被原生过滤值不画假位置；支持零档只读、单档仅按钮、密集档位只留圆点与当前预览。
- **三套独立主题**：GPT、Aurora、Nebula 弹层与专属旋钮皮肤，支持亮/暗主题、星芒按钮/本地配置切换、减少动态效果时停止动画与过渡、强制颜色模式系统配色。
- **写入安全**：同会话共享写状态并正面核实宿主与目录条件；同会话换目录时，未决锁由服务层继承为只读，旧控制器不能再发，迟到回调不能误解锁。只有 rc.4 宿主写入前明确抛出的 `session/writer-held`、`session/not-found` 按未应用释放；其余失败/超时/冲突保守保持只读，提示到原生模型菜单核对，不自动重试。
- **验证记录**：v2 自动测试 `68` 项与既有文案映射回归 `16` 项通过；重建后的 `client.js` 复跑 `68` 项通过；桌面主路径、视觉、拖动、吸附与尺寸稳定已做实际使用确认。

### 兼容范围与限制

- 适用 DSH `^0.3.0-rc.4`；写权限指纹基于 Windows Desktop 0.3.0-rc.4，其他版本可能只读或需要适配。`dsh-claude-style`（0.23.5 参考）变为可选。
- 主要面向 DSH Desktop 鼠标键盘桌面使用；**未做**触屏、高对比/强制颜色、窄输入区/200% 缩放、多会话并发窗口、热重载等专项适配矩阵。中文输入法在作者日常使用中未见问题，未建系统化矩阵；第三方部署如遇环境兼容问题可自行调整或反馈。
- 结果未确认、受阻或冲突后，该会话入口可能持续只读直到重载插件；重载会清除内存锁，不承诺跨重载保留未决请求。原生模型菜单始终可用。
- 仓库内旧截图拍摄于 1.0.0（Claude 叠加入口形态），仅作三套视觉参考；2.0 独立模式真实界面以安装后的入口与弹层为准。

## 2.0.0-beta.1 — 2026-12-23 · 独立模式 Beta 预发布

**作者**：ccncana、DeepSeek V4.1 Flash（小 D）、GPT（ChatGPT / OpenAI；早期版本署名 GPT-6.3 Astra）。  
**许可**：自本预发布起改为 MITNC-1.0（`LicenseRef-MITNC-1.0`）；1.0.0、1.1.0 发行物仍按原 MIT 提供。  
**状态**：公开 Beta 预发布，完整真机验收矩阵仍在收尾；稳定版请继续使用 `v1.1.0`。

### 新功能

- **独立 Effort 入口**：未启用 `dsh-claude-style` 也能使用推理强度弹层。入口为跟随主题的渐变药丸，只显示当前档位与必要状态文字（`Read-only`、`Applying…`、`Unconfirmed`、`Conflict`），去掉 `Effort` 前缀与 `Draft preview` 徽标；弹层锚定在入口正上方约 8px，宽度固定为 `min(360px, calc(100vw - 16px))`，拖动与短提示出现时不再撑宽或撑高。
- **模式协调**：按每个输入区独立判定，Claude 皮肤正在接管时优先 Claude；连续约 120 ms 无接管信号才显示独立入口。启用 Claude 皮肤时原弹层/触发按钮增强与档位显示名映射继续保留；不启用时走独立弹层。
- **三套独立弹层主题**：GPT、Aurora、Nebula 复用粒子/极光/星云视觉引擎与各自旋钮皮肤，支持亮/暗主题与星芒按钮/本地配置切换，独立弹层不再依赖 Claude 皮肤的基础样式。
- **草稿预览与显式确认**：点档位、拖滑块、键盘改变只更新预览；`Current` 始终是保存值，只有 `Confirm` 会提交。确认成功、提交中、未确认、冲突、明确未应用分别给出可见文字提示。
- **连续跟手滑块**：主指针在轨道上连续拖动填充/圆钮/粒子，标题与读屏文本按最近档位离散预览（中点取较高档）；松手只定稿草稿，约 150 ms ease-out 吸附（拖动中不延迟），取消/失焦/状态变化恢复或清空。保留原生 range 的方向键/Home/End 与辅助技术语义；缺省/未知/被过滤值不画假位置，提供真实档位按钮，零档只读、单档仅按钮、密集档位只留圆点与当前预览。
- **写入安全**：同会话共享写状态；正面核实原生模型选择器、普通会话、目录、路由与候选档位等后才允许提交。同会话换目录时，在途/未确认/受阻/冲突锁由服务层继承为只读，旧控制器不能再发，迟到回调不能误解锁。只有 rc.4 宿主在写入前明确抛出的 `session/writer-held`、`session/not-found` 作为未应用释放；其余失败/超时/冲突保守保持只读，请到原生模型菜单核对，不自动重试。
- **精简提示与稳定布局**：移除正常预览/草稿/拖动/确认后的解释性灰字；只保留只读、繁忙、已是当前值、档位不可用、草稿过期与“显式保存默认档位”等一行必要短句，并预留一行高度，使松手出现提示时弹层高度不变。强制颜色模式改用系统颜色；减少动态效果时停止粒子与过渡动画。

### 兼容性与升级

- 适用 DSH `^0.3.0-rc.4`（Windows Desktop 0.3.0-rc.4 实测）；写权限指纹针对 rc.4，其他版本可能只读或需要适配。
- `dsh-claude-style` 变为可选（0.23.5 测试）；未启用时提供独立模式，启用时保留 Claude 优先增强。
- 从 1.1.0 升级直接更新插件文件并重载即可（旧发行物保持 MIT）；本 Beta 仅作为预发布验证，不建议在生产环境依赖未确认后的自动恢复。

### 已知限制（Beta）

- 全量真机矩阵仍在收尾：触屏、IME、强制颜色/高对比、窄输入区/200% 缩放、多会话并发、热重载等组合尚未全部真机确认；自动测试使用 Node VM 假 DOM/假存储，不等同于真实浏览器验收。
- 结果未确认、受阻或冲突后，本插件该会话入口可能持续只读直到重载插件；重载会清除内存中的锁记录，不承诺跨重载保留未决请求状态。原生模型菜单始终可用。
- 仓库内现有截图拍摄于 1.0.0（Claude 叠加形态），不是 2.0 独立界面；正式版发布前将补齐独立模式视觉资料。

## 1.1.0 — 2026-12-22 · 档位名称统一与底部触发按钮配色

**署名**：第一署名 DeepSeek V4.1 Flash；第二署名 GPT-6.3 Astra。

### 新功能

- **GPT 风格档位显示名**：不再只照搬模型源的原始文案，而是按实际推理档位的程序 `id` 统一显示名。`low / light / minimal → Low`，`medium → Medium`，`high / on → High`，`xhigh → Extra high`，`max / ultra → Ultra`。例如三档模型显示 `Low / High / Ultra`，五档模型显示 `Low / Medium / High / Extra high / Ultra`。
- **三处文案同步**：弹窗大标题、拖动时的切换预览、输入框底部触发按钮使用同一套映射；切换模型源时自动按新源的真实档位重新计算。只改显示文字，不增减档位、不改顺序、不改拖动与提交的真实档位。
- **跨模型源兼容**：英文、中文或自定义显示名都按 `id` 识别，例如 `id: high, name: 高` 显示为 `High`，`id: max, name: 最大` 显示为 `Ultra`。无法确定语义的自定义 `id` 以及 `off / none / close` 等关闭项保留原名，不按位置猜测。
- **冲突保护**：同一目标名有多个候选时只映射优先级最高的一项，例如同时提供 `low` 与 `light` 时只有 `low` 显示 Low；源同时提供 `max` 与 `ultra` 时 `ultra` 保持 Ultra，`max` 保留原名，避免两个 Ultra。若映射后的名称会与另一个档位的原名重名，会自动撤销造成冲突的映射，确保不同档位仍可区分。
- **底部触发按钮配色跟随皮肤**：原皮肤底部的 `High / Ultra` 等触发文字不再固定为橙红色，而是随当前风格和明暗主题着色。GPT 为蓝到紫渐变，Aurora 为青、蓝、绿渐变，Nebula 为玫红、洋红到紫罗兰渐变；深色主题使用更亮的色阶，浅色主题使用更深的色值保证可读。点击星芒按钮切换风格时底部文字颜色同步切换，关闭插件后恢复原皮肤配色。

### 优化与修复

- **文字更新性能**：档位文案改为接管原皮肤三个文字节点的写入，原皮肤读回的仍是它自己写入的原始名称，因此不会反复纠正或重写。不新增整页文字监听、轮询、定时器或动画循环；只有当原皮肤本来就要更新文字时才做一次轻量映射，实际显示文字未变化时不写 DOM。
- **外部访问器兼容**：若文字节点已被其他插件用可配置的访问器包装，会先保存并在卸载时恢复；无法配置或不兼容的自定义属性直接跳过；若之后又有别的包装层盖在我们上面，卸载只停用自身映射并恢复显示文字，不删除后装的包装。
- **模型源切换刷新**：档位列表变化时只刷新一次当前已显示的标签；节点移除后释放引用并还原原始文字。

### 兼容性

- 适用 DSH：`^0.3.0-rc.4`；需要同时启用 `dsh-claude-style`（0.23.5 实测）。本版仍是原皮肤的配套增强，不能脱离原皮肤独立提供推理条；独立运行模式留待后续版本。
- 升级覆盖：从 1.0.0 直接更新本插件文件并重载即可，风格选择仍保存在原来的 `localStorage` 键中。

### 已知限制

- 仍通过覆盖 `dsh-claude-style` 的弹窗与底部按钮 DOM 实现，不是官方接口；皮肤未来若重命名类名或改结构，可能需要适配。
- 未知自定义 `id` 无法可靠判断语义，按设计保留源名称，不会统一成 GPT 名称。
- 右上角重置按钮仅在模型提供默认档位选项时由皮肤显示；其他模型的档位数量与名称由皮肤原生数据决定，未逐一实机验证。
- README 中的预览截图拍摄于 1.0.0，画面结构与特效相同；1.1.0 起最高档标题会由截图中的 `Max` 显示为 `Ultra`。

## 1.0.0 — 2026-12-21 · 首次公开发布

**署名**：第一署名 DeepSeek V4.1 Flash；第二署名 GPT-6.3 Astra。

### 新功能

- **三套推理条皮肤，可在弹层内直接切换**：点击推理等级弹层左上角的星芒按钮，按 `GPT → Aurora → Nebula → GPT` 原地循环，弹层保持打开、当前档位不变并立即换肤；选择保存在浏览器 `localStorage`，重载插件或重启后保留。也可通过 `style` 配置指定默认外观。
- **GPT 风格**：蓝→紫渐变轨道与同色渐变星点，粒子带彩色光晕和白色芯点；最高档 Max 出现贯穿整条轨道的扭转闪电主干、向尖端收细的树状分叉、随机短电弧，以及不依附主干、从轨道各处斜向上或向下窜出的独立小闪电；保留少量流星与柔光环。
- **Aurora 极光风格**：两条覆盖整条轨道高度的渐变色光幕，中心深、向边缘渐浅至透明；每条沿长度从青绿过渡到翠绿、从靛蓝过渡到紫色。完全移除粒子点，并加快光幕流动与竖向明暗光帘的流动速度。
- **Nebula 星云风格**：轨道为黑色深空底与点点星点；最高档时粉、紫、洋红、青蓝的星云从左侧生成，向右侧黑洞涌动，越靠近黑洞越小，被吞没后在左侧重新生成；星尘围绕黑洞形成漩涡。旋钮为黑洞造型：黑色事件视界、细亮光子环与倾斜的彩色吸积盘。
- **专属旋钮皮肤**：GPT 为淡紫瓷感圆钮，Aurora 为冰青瓷感圆钮，Nebula 为黑洞。
- **明暗主题**：卡片浅色/深色跟随 DSH 主题；DSH 设为跟随系统时随之切换。
- **英文文案与个性化头部**：顶部显示英文档位名、当前模型名；右上角恢复默认档位按钮复用皮肤原生逻辑；隐藏原皮肤的“推理等级 / 更快 / 更强”、刻点与点阵。
- **完整可逆**：禁用或卸载插件会移除全部注入的样式、星芒按钮、模型名与粒子画布，恢复皮肤原生推理条；不改动 `dsh-claude-style` 的文件或配置。
- **无障碍与性能**：减少动态效果时停止动画并保留静态画面；粒子、闪电、极光和星云只在弹层打开时绘制，关闭后停止动画并清空画布。

### 兼容性

- 适用 DSH：`^0.3.0-rc.4`。已在官方 Desktop 0.3.0-rc.4（Windows）实测；Web 与官方 Desktop 共用 Web 客户端构建。
- 需要同时启用 `dsh-claude-style`（Claude Code 风格界面皮肤）。仅覆盖推理等级弹层，不改输入框底部触发按钮、模型选择器和其他界面。

### 已知限制

- 通过覆盖 `dsh-claude-style` 的弹层 DOM（`.dsh-claude-effort-*`）实现，不是官方接口；皮肤未来若重命名类名或改结构，可能需要适配。
- 右上角重置按钮仅在模型提供默认档位选项时由皮肤显示；未针对所有模型逐一实测其可见状态。
- 当前模型 Deepseek-V4.1-Flash 上完成完整视觉验收；其他模型的档位数量与名称由皮肤原生数据决定。
