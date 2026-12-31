# dsh-effort-gpt-skin

`dsh-effort-gpt-skin` · **v2.1.0** · MITNC-1.1

> **作者**：**ccncana**、**DeepSeek V4.1 Flash（小 D）**、**GPT（ChatGPT / OpenAI；早期版本署名 GPT-6.3 Astra）**。详见[分工与致谢](#分工与致谢)。
> 本项目为独立社区作品，未经 DeepSeek、DSH、Anthropic、Claude 或 OpenAI 官方背书。

为 DSH 的推理强度控件换上一套三主题视觉皮肤（GPT / Aurora / Nebula）。

**2.0 增加独立 Effort 入口。** 未启用 `dsh-claude-style` 时也可以直接从输入框底部打开：入口只显示当前档位（例如 `High`），点击后在按钮正上方展开弹层。选择档位只更新预览，点击 **Confirm** 才会提交；权限不足时仍可查看当前值。若结果未确认或发生冲突，请在原生模型菜单核对。显式选择默认档位会保存该档位。

启用了 `dsh-claude-style` 时，原有的 Claude 风格弹层增强与档位显示名映射继续保留，并由 Claude 优先接管；两种形态互不叠加出错。

## 版本状态

- 当前为正式版 **`v2.1.0`**（2026-12-31）。这是视觉与特效升级版：GPT 主题新增 `Arc` / `Plasma` 两种最高档闪电模式与切换按钮（默认 `Arc`），GPT 旋钮重做为电丝球状闪电，Nebula 旋钮重做为事件视界 + 螺旋吸积盘黑洞，Aurora 旋钮恢复冰青瓷感；GPT 星尘粒子减半（52 → 26）。`v2.0.3`（MITNC-1.1 许可升级）及其之前版本作为历史保留；`2.0.3` 的版本号/文档变更与 `2.1.0` 一并同步到 GitHub。`v2.0.2` 面向官方 DSH `0.4.0-rc.1` 的兼容性复核由 ccncana 与 DeepSeek V4.1 Flash（小 D）完成，无外部评审参与。
- 自动测试覆盖：v2 行为 `68` 项、rc.4 状态测试 `33` 项、既有文案映射回归 `16` 项、GPT 闪电特效验收 `28` 项通过（共 145 项）；闪电验收含 Arc/Plasma 各 20 次随机生成、4 组 300 帧模拟与 Node mock 2D ctx 性能测量（非 GPU 实测）。2026-12-31 在本机 DSH `0.4.1-alpha.1` 桌面版上对 `2.1.0` 的三种主题、Arc/Plasma 模式、球状闪电滑钮、黑洞吸积盘与关闭 Claude 风格后的独立入口做了实机体验确认；0.4.1-alpha.1 兼容性以 DSH 运行时实际加载与界面检查为准。
- 本项目聚焦 DSH Desktop 的鼠标键盘桌面使用，**不做完整的跨环境适配矩阵**；未专项验证的环境见[已知限制](#已知限制)。遇到问题请到 [Issues](https://github.com/ccncana/dsh-effort-gpt-skin/issues) 反馈。
- **旧版 `v1.1.0`（MIT）发行物继续保留**，不追溯变更许可；自正式 `2.0.0` 起采用 MITNC 系列许可；`2.0.0`–`2.0.2` 已发布版本仍按当时版本（1.0）提供，自 `2.0.3` 起适用 MITNC-1.1。

## 预览

> 以下仓库内截图拍摄于 1.0.0，展示三套视觉与粒子特效（Claude 皮肤弹层叠加效果）；当时最高档显示名为 `Max`，1.1.0 起映射为 `Ultra`。它们不是 2.0 独立模式截图，2.0 的界面已改为独立入口与精简弹层。

浅色主题 · GPT 风格 · 最高档（蓝紫渐变星点 + 扭转主干 + 树状分叉 + 斜向独立小闪电）：

![GPT 风格最高档](screenshots/gpt-light-max.png)

同一档位的三帧实拍，看闪电的随机形态：

![GPT 最高档连续帧](screenshots/gpt-light-max-sequence.png)

浅色主题 · Aurora 风格 · 最高档（无粒子，整条流动的渐变色极光光幕）：

![Aurora 风格最高档](screenshots/aurora-light-max.png)

四帧实拍，看流动的明暗光帘：

![Aurora 流动连续帧](screenshots/aurora-light-max-sequence.png)

浅色主题 · Nebula 风格 · 最高档（星云自左生成、向黑洞涌动缩小并被吞没）：

![Nebula 风格最高档](screenshots/nebula-light-max.png)

## 兼容性与安装

- **适用 DSH**：`^0.3.0-rc.4 || ^0.4.0-alpha.1`，覆盖 `0.3.0-rc.4` 及之后的 0.3.x，以及从 `0.4.0-alpha.1` 起的 0.4.x 预发布和正式版；不包含 `0.5.0-alpha.1` 及更高版本。`^0.3.0-rc.4` 单独使用不会匹配 `0.4.0-alpha.1`，因此使用两个范围的并集。截至 **2026-12-28**，官方 npm `latest` / `next` 与 GitHub 最新 Release 为 **`0.4.0-rc.1`**（npm `alpha` 为 `0.4.0-alpha.3`）；官方没有 `0.4.1-rc.1`。现有范围已直接接受 `0.4.0-rc.1`，本次不需要也不应该缩窄它。
- **0.4.0-alpha.1 适配依据（2026-12-25）**：对照该版本官方升级指南与发布源码，插件使用的 `conversation.input.right` / `conversation.input.model` 槽位与 `data-slot`、`data-composer-card`、`data-conversation-scroll` 标记，`useDocumentPortal`、`uiSession.adapter.current`、`sessions.subagentAddress`、`modelDirectories.directoryFor()`、`directory.store`、异步 `directory.select()` 的返回结构与原生模型选择器的关键 DOM 特征均保持。作者已在另一台 0.4.x 机器实测加载无使用障碍，并确认 `dsh-claude-style` 与 0.4 无冲突。
- **0.4.0-rc.1 复核（2026-12-28）**：已下载官方 `@deepseek-ai/dsh@0.4.0-rc.1`（tarball SHA-512 与 registry integrity 一致）并比对发布源码。`api-session-controller` 的 `commands.ts`（含 `selectModel`）、模型选择 `ModelSelect.tsx` / `directory.ts`、`client-ui-session`、`client-ui-slots`、`client-ui-renderer`（`useDocumentPortal`、`scoped-slots`、`document-portal`）与 `0.4.0-alpha.1` 逐字节相同。`InputBar.tsx` 只新增 `data-composer-session`、attachments 外层容器、向 `DraftEditor` 传入 `renderSlot`，并为 `conversation.input.model` 加了一层 `div.model` 包裹；本插件依赖的槽位、composer 卡片、滚动容器与原生模型按钮指纹均保持。`selectModel` 顺序、`RemoteResult` 结构与 `session/writer-held` / `session/not-found` 白名单未变（`session/agent-busy` 仍保守锁定）。官方 rc.1 的 `dsh-app-boot` 以 `semver.satisfies(runtimeVersion, range, { includePrerelease: true })` 检查 `engines.dsh`；semver 7.7.4 实测现有范围接受 `0.4.0-rc.1`。官方原生菜单自 alpha.1 起也允许 continuable 子代理选择模型，本插件仍只对普通会话（`subagentAddress === undefined`）放开写入，continuable 子代理保持只读，由其原生菜单承担选择。
- **依赖**：`dsh-claude-style` **变为可选**（0.23.5 参考）。
  - 启用它：保留 Claude 优先的原弹层/触发按钮增强与档位显示名映射。
  - 不启用或未安装：使用独立 Effort 入口、独立弹层与三套主题；不会报错。
- **安装**：在 DSH 中打开「插件 → 添加插件」，添加本仓库地址 `https://github.com/ccncana/dsh-effort-gpt-skin` 或本地目录（包含 `package.json`）。命令行：`dsh plugin add https://github.com/ccncana/dsh-effort-gpt-skin`。`main` 分支与最新发行版为正式 `2.1.0`；历史发行 `v2.0.3`、`v2.0.2`、`v2.0.1`、`v2.0.0`、`v2.0.0-beta.1` 与旧稳定版 `v1.1.0` 仍可从各自发行页获取（`v2.0.3` 的 npm 版本已发布，GitHub 版本同步在 `v2.1.0`）。
- **首次使用**：默认 GPT 风格。未启用 Claude 皮肤时，在输入框底部找到只显示档位的入口按钮（例如 `High`）；点击打开预览弹层。启用 Claude 皮肤时沿用原皮肤入口与弹层，由本插件增强显示。

## 2.0 主要能力

### 独立入口与模式协调

- 插件按**每个输入区**独立判定当前形态：Claude 皮肤正在接管时优先让 Claude 显示；连续约 120 ms 没有接管信号且处于可独立显示的状态时，才显示独立入口。
- 严格限定为普通会话可写；只读、子代理、授权不足或宿主状态不明确时不会猜测写入。
- 独立入口是主题渐变药丸，**只显示当前档位**（去掉 `Effort` 前缀与 `Draft preview` 徽标）。只读、提交中、未确认、冲突会附可见状态文字（`Read-only`、`Applying…`、`Unconfirmed`、`Conflict`），并在 `title` 中说明原因。
- 弹层锚定在入口按钮正上方约 8px，宽度固定为 `min(360px, calc(100vw - 16px))`，拖动或短提示出现时不会改变宽度/高度；窗口缩放、滚动时重新贴合。

### 草稿预览与显式确认

- 弹层顶部标题只是**预览**；`Current` 始终显示当前保存值，`Confirm` 是唯一提交入口。
- 点档位按钮、拖动滑块、键盘改变都只产生草稿预览，不直接写模型；`Confirm` 仅在草稿有效、不同于当前值和有写权限时可用。
- 确认成功显示绿色状态条；未确认/超时/冲突/明确未应用分别显示对应文字，提示到原生模型菜单核对。确认成功后选择新档位会进入下一份草稿。
- 缺省（`Default`）、未知自定义值、被原生菜单过滤的保存值不会在滑块上画假位置；提供真实可聚焦的档位按钮，允许显式选择。**没有清除协议**：不会发送 `Default`、空串或无效值；在缺省态显式选择默认档位会保存为明确档位，并显示 `Saves an explicit value instead of using the default.`。
- 正常预览、拖动与确认成功不显示解释性灰字；只读、繁忙、已是当前值、档位不可用、草稿过期等必要原因才显示一行短提示。

### 连续跟手与原生可访问性

- 桌面指针在轨道上拖动时，填充、圆钮和粒子随指针**连续跟手**；标题、读屏文本和选中刻度按最近的档位**离散预览**（中点取较高档）。
- 松手只把最终档位定稿为草稿，不提交；松手约 150ms ease-out 吸附回刻度，拖动中不延迟。取消拖动、窗口失焦或状态变化会恢复/清空草稿。
- 原生 range 保留方向键逐档、`Home`/`End` 首末等键盘与辅助技术语义，不拦截输入法组合。
- 减少动态效果时停止粒子动画与吸附过渡，立即落位；强制颜色模式使用系统颜色，不依赖颜色单独表达状态。

### 写入安全与只读保护

- 写入门禁正面核实：处于独立模式、绑定有效、宿主可交互、同输入区原生模型选择器可用、普通会话、目录就绪、路由可用、目标在原生可选列表中且与当前值不同。任一关键证据缺失都不会发送。
- 同一会话的提交状态按宿主实例共享；在途、未确认、受阻或冲突时入口保持只读，不能重发或选择新档位。
- 同一会话切换目录时，旧目录尚未结算的锁由服务层继承为只读，旧控制器不能再发送，迟到回调不会解锁；已确认或明确未应用的终态允许新目录正常使用。
- 写入结算白名单只包含 `SessionController.selectModel` 在写入前由 `resolveAgent` 返回的 `session/writer-held`、`session/not-found`，作为“明确未应用”释放。已复核 `0.4.0-alpha.1` 的写入顺序（`resolveAgent → serializeImageAdmission → requireModel → resolveCallConfig → agent.model.select`）与安全拒绝码，白名单未扩大；其他失败、抛错、超时或冲突都保守保持只读。完整插件重载会销毁内存锁，不能宣称跨重载保留未决请求状态。

### 三套独立主题

| `style` | 外观 |
| --- | --- |
| `gpt`（默认） | 蓝→紫渐变轨道、26 颗星尘；最高档可选两种闪电：`Arc` 多向电弧簇（默认，8 色随机内芯 + 青蓝紫洋红渐变光晕）或 `Plasma` 等离子碎闪（8 色随机亮芯/光斑，慢节奏长停留） |
| `aurora` | 青、蓝、绿渐变的流动极光光幕，不显示粒子点 |
| `nebula` | 黑色深空轨道、星点与星云；圆钮为纯黑事件视界 + 旋转的金色吸积盘（中心白→外缘近黑的渐变、5 股螺旋细纹、亮金边环，外缘渐淡并裁剪在卡片内） |

- 三套旋钮皮肤：GPT 电丝球状闪电（蓝紫金白电丝球 + 轨道电弧环与内部电纹，缓慢自转与光晕呼吸）、Aurora 冰青瓷感、Nebula 黑洞（纯黑视界 + 外圈吸积盘 + 奶白/暖金亮边）。
- 浅色/深色跟随 DSH 主题；独立入口、弹层与选中态同步换肤。
- 独立弹层左上角星芒按钮循环 `GPT → Aurora → Nebula → GPT`，保留当前草稿预览；也可用配置 `style: gpt | aurora | nebula` 指定默认值。浏览器手动选择保存在 `localStorage` 的 `dsh-effort-gpt-skin:style`。
- **GPT 闪电子模式（2.1.0）**：仅 `gpt` 主题显示的第二枚胶囊按钮位于星芒按钮右侧，点击在 `Arc ↔ Plasma` 间切换；选择保存在 `localStorage` 的 `dsh-effort-gpt-skin:lightning`，也可用配置 `lightning: arc | plasma` 指定默认值（默认 `arc`）。
  - `Arc`：多向电弧簇；空闲最多 16 簇/拖动 20 簇，平均分布到 12/20 个槽位；簇寿命约 1.3–1.9s、扩散与闪烁减速；内芯从 8 色电光色板按簇随机，光晕为青→蓝→紫→洋红渐变；中心光斑与星芒已移除。
  - `Plasma`：小爆裂电火花；无大爆裂，数量为初版的约 3 倍；单簇寿命 1.36–2.4s、低频慢闪；大小翻倍、中心亮度提高，颜色逐簇从同一 8 色色板随机。
  - 两种模式都使用 `prefers-reduced-motion` / `data-dsh-claude-motion="reduced"` 停用动画。

## Claude 皮肤模式下的原有增强

启用 `dsh-claude-style` 时仍保留 1.x 的功能：

- **档位显示名统一**：按真实档位 `id` 映射显示名，而不是按固定档数猜测：

  | 模型源档位 `id` | 界面显示名 |
  | --- | --- |
  | `low` / `light` / `minimal` | `Low` |
  | `medium` | `Medium` |
  | `high` / `on` | `High` |
  | `xhigh` | `Extra high` |
  | `max` / `ultra` | `Ultra` |

  无法确定语义的自定义 `id`、`off / none / close` 等保留原名；映射结果若会与另一档位原名冲突则撤销该映射。弹层大标题、拖动预览、底部触发按钮使用同一套映射。
- **底部触发文字配色随主题**：GPT 蓝→紫、Aurora 青→蓝→绿、Nebula 玫红→紫；关闭插件恢复原皮肤配色。
- 原皮肤中的推理条弹层继续使用三套视觉；独立入口此时隐藏，不出现双入口或双弹层。
- 关闭或卸载本插件会移除注入样式、节点与监听，恢复原皮肤显示；不改动 `dsh-claude-style` 的文件或配置。

## 已知限制

- **适配范围**：核心实测环境是 DSH Desktop 0.3.0-rc.4 / rc.5 + 鼠标键盘的单会话桌面使用；0.4.x 的兼容结论来自官方 `0.4.0-alpha.1` 升级指南与发布源码核对、`0.4.0-rc.1` 发布源码核对（2026-12-28）以及 2026-12-31 在本机 **DSH `0.4.1-alpha.1`** 上对 `2.1.0` 的实机界面确认。本项目是轻量社区插件，**未做**触屏、高对比/强制颜色、极窄输入区/200% 缩放、多会话并发窗口、热重载等专项适配矩阵；相关的少量 CSS/逻辑或自动化替身覆盖不等同于真实环境保证。第三方部署如遇特定环境问题，可自行调整，或到 Issues 反馈。
- **中文输入法**：作者日常中文输入使用中未发现问题；未单独建立系统化 IME 自动化矩阵。
- 0.4.x 发布节奏较快：`0.4.0-alpha.1` 之后已有 `0.4.0-alpha.2`、`0.4.0-alpha.3`、`0.4.0-rc.1` 等预发布。版本范围按 SemVer 接受 0.4.0 系列及其后的 0.4.x；`0.4.0-alpha.2` 至 `0.4.0-alpha.3` 未逐版单独复核。若后续版本改动原生模型选择器 DOM、目录服务或 SessionController 的错误语义，仍需重新核对；未知或不匹配的宿主指纹下不会猜测写入。
- 超时、未知失败或冲突后，本插件的会话入口可能一直保持只读直到重载插件；原生模型菜单始终可用于核对与修改，本插件不会自动重试。
- 被原生菜单过滤的档位、未知自定义值、单档/零档与密集档位的显示按可用档位自适应；原生关闭项保留源名称或隐藏，不强行改写。
- Claude 皮肤改写 DOM 时依赖其公开行为之外的结构（不是官方接口）；作者已确认当前使用的 `dsh-claude-style` 与 DSH 0.4（`0.4.0-alpha.1` 时期）无冲突，但 `0.4.0-rc.1` 组合未真机复核，皮肤未来升级仍可能需要适配；未复制其源码，其自身仍按 MIT 许可。
- 仓库内旧截图拍摄于 1.0.0，仅作三套视觉风格参考；2.0/2.1 的真实界面（球状闪电滑钮、黑洞吸积盘、Arc/Plasma 闪电）以安装后的独立入口/弹层为准。
- GPT/Plasma 闪电画在 26px 高的小 canvas 上；Node mock 2D ctx 统计 Arc 约 0.2ms/帧、约 700 次 stroke/帧，Plasma 约 0.14ms/帧、约 500 次 stroke/帧（仅 JS/路径开销，非 GPU 帧耗时）；未对低端 GPU/高刷新率屏幕做量化。
- 滑钮特效依赖 CSS `@property`、`mask-composite: intersect` 与内联 SVG 背景；不支持这些特性的旧浏览器内核可能缺少旋转高光或外缘渐隐，需要较新的 Chromium/Electron 内核。

## 开发与构建

```powershell
node build.mjs
```

- 源码：`client.body.js`（逻辑与视觉）、`styles.css`（主题与覆盖规则）；`client.js` 为 `build.mjs` 生成的自包含产物，不要直接改它。
- 自动化测试位于工作区 `_scratch-effort-skin/`（不随插件发行）：`test-effort-readonly.mjs`（68 项）、`gpt-rc4-state-tests.mjs`（33 项）、`test-effort-labels.mjs`（16 项）、`test-gpt-lightning.mjs`（28 项，由 `workbuddy/hy4.1-flash` 免费模型协作编写并经主代理验收复跑）。
- 视觉素材源：GPT 旋钮内联 SVG 的源文件在 `_scratch-effort-skin/knob-ball-layerA.svg` / `knob-ball-layerB.svg`，Nebula 螺旋盘纹源在 `_scratch-effort-skin/knob-nebula-spiral.svg`（均不随包发行，已内联进 `styles.css`）。
- 修改后重建 `client.js` 并在 DSH 中重载插件生效。

## 分工与致谢

- **ccncana**：项目发起、需求与产品方向、实机体验测试与验收反馈。
- **DeepSeek V4.1 Flash（小 D）**：工程实现、自动测试、构建与发布。
- **GPT（ChatGPT / OpenAI；早期版本署名 GPT-6.3 Astra）**：架构设计、技术评审、状态机与风险把关、文档建议。

版权行使用项目集体署名 `Copyright (c) 2026 the dsh-effort-gpt-skin authors`，涵盖以上三位作者。署名用于记录实际贡献与致谢；本项目不代表 DeepSeek、DSH、Anthropic、Claude 或 OpenAI 官方出品或背书，相关官方不承担本项目的维护责任。

## 许可证

- 自 **`2.0.0-beta.1`** 起，本项目采用 MITNC 系列许可：`2.0.0-beta.1` 至 `2.0.2` 按 **MIT + NO CLAUDE License（MITNC-1.0）**，自 **`2.0.3`** 起改用 **MIT + No Capture License（MITNC-1.1）**，SPDX：`LicenseRef-MITNC-1.1`；完整条款见 [LICENSE](LICENSE)。已发布版本的许可不追溯改变。
- 1.1 改为按行为排除、不点名任何公司：对不属于 Excluded Party 的个人、公司和研究者授予 MIT 风格的广泛权利（含商用、修改、分发与出售），仅对“以公开第三方作品训练通用模型、却非对称限制合法研究或 VIP 门控前沿模型”的受控集团保留权利；非排除方仍可将作品用于自己的 AI 工具会话。属于 **source-available（源码可用）**，因对特定行为方限制，不属于 OSI 定义的开源许可。
- 许可原文来自 [the-shop/mitnc](https://github.com/the-shop/mitnc) 的 [`v1.1` 标签](https://github.com/the-shop/mitnc/blob/v1.1/LICENSE)（Copyright (c) 2026 The Shop）；本项目仅将版权人行替换为项目作者集体，条款未改。`package.json` 按官方 README 对 npm/Node 的建议使用 `SEE LICENSE IN LICENSE`。
- 旧版本 `v1.0.0`、`v1.1.0` 的发行物继续按其原 **MIT** 许可提供，`2.0.0-beta.1`–`2.0.2` 继续按 MITNC-1.0 提供，均不追溯变更。
- 本 README 不构成法律意见；如有合规要求请咨询专业律师。
