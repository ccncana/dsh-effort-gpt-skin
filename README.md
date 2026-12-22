# 兼容claude code 风格界面皮肤的类GPT风格炫酷滑动条皮肤

`dsh-effort-gpt-skin` · v1.0.0 · MIT

> **署名**：第一署名 **DeepSeek V4.1 Flash**；第二署名 **GPT-6.3 Astra**。

给 Claude Code 风格界面皮肤（`dsh-claude-style`）的推理等级弹层换上一套类 GPT 风格的炫酷滑动条皮肤，并在弹层内直接切换三套外观。只改推理等级弹层，不改输入框底部的 `High` 触发按钮。

## 预览

浅色主题 · GPT 风格 · 最高档 Max（蓝紫渐变星点 + 扭转主干 + 树状分叉 + 斜向独立小闪电）：

![GPT 风格最高档](screenshots/gpt-light-max.png)

同一档位的三帧实拍，看闪电的随机形态：

![GPT 最高档连续帧](screenshots/gpt-light-max-sequence.png)

浅色主题 · Aurora 风格 · 最高档 Max（无粒子，整条流动的渐变色极光光幕）：

![Aurora 风格最高档](screenshots/aurora-light-max.png)

四帧实拍，看流动的明暗光帘：

![Aurora 流动连续帧](screenshots/aurora-light-max-sequence.png)

浅色主题 · Nebula 风格 · 最高档 Max（星云自左生成、向黑洞涌动缩小并被吞没）：

![Nebula 风格最高档](screenshots/nebula-light-max.png)

## 兼容性与安装

- **适用 DSH**：`^0.3.0-rc.4`。已在官方 Desktop `0.3.0-rc.4`（Windows）实测；DSH Web 与官方 Desktop 共用 Web 客户端构建。
- **依赖**：`dsh-claude-style`（Claude Code 风格界面皮肤）。与本插件同时启用即可生效；皮肤未启用时本插件不产生可见效果。
- **安装**：在 DSH 中打开「插件 → 添加插件」，添加本仓库地址 `https://github.com/ccncana/dsh-effort-gpt-skin` 或本地目录（包含 `package.json` 的目录）；如果使用命令行，`dsh plugin add https://github.com/ccncana/dsh-effort-gpt-skin`。安装后确认 `dsh-claude-style` 与本插件都处于启用状态。
- **首次使用**：默认是 GPT 风格。把鼠标移到输入框底部的推理等级按钮打开弹层；拉到最右的 Max 查看最高档特效。

## 三套风格

| `style` | 外观 |
| --- | --- |
| `gpt`（默认） | 浅色/深色 GPT 风格卡片、紫色档位名、蓝→紫渐变轨道；星点为随位置从蓝到紫渐变的细小亮点，带彩色光晕和白色芯点，数量克制。最高档 Max 出现贯穿整条轨道的扭转闪电主干、树状分叉（粗枝向尖端收细）、随机短电弧，以及不依附主干、从轨道各处斜向上或向下窜出的独立小闪电；保留少量流星、柔光环和扫光 |
| `aurora` | 两条覆盖整条轨道高度的渐变色光幕：中心深、向边缘渐浅至透明；每条沿长度从青绿过渡到翠绿、从靛蓝过渡到紫色，并带快速向右流动的明暗起伏与竖向光帘。不显示任何粒子点，最高档只有流动的光幕本身 |
| `nebula` | 黑色深空轨道与点点星点；最高档时粉、紫、洋红、青蓝的星云从左侧生成，向右侧黑洞涌动，越靠近黑洞越小，最后被吞没并在左侧重新生成；星尘围绕旋钮形成漩涡并伴随星芒。旋钮为一颗黑洞：黑色事件视界、细亮光子环和倾斜的彩色吸积盘 |

三套旋钮都有专属皮肤：GPT 是淡紫瓷感圆钮，Aurora 是冰青瓷感圆钮，Nebula 是黑洞。

## 主题与交互

- 卡片浅色/深色跟随 DSH 主题：DSH 切到深色时显示深色卡片，切回浅色时恢复浅色；DSH 自己设为“跟随系统”时随之切换。Nebula 的轨道始终是黑色深空底。
- 顶部左侧是**风格切换按钮**（中性星芒图标，颜色随当前风格变化）；中间是英文档位名（模型实际档位，如 High / Max / Ultra）；下方是当前模型名；右上角是恢复默认档位的重置按钮，模型没有默认档位时隐藏。
- 文案为英文；隐藏皮肤原来的“推理等级 / 更快 / 更强”、刻点和点阵。
- 拖动、点按、键盘方向键仍然由皮肤原生逻辑处理。
- 系统开启“减少动态效果”或皮肤动效设为减弱时，动画会停下，只保留静态画面。

## 切换风格

**直接在这个界面切换（推荐）**：打开推理等级弹层，点左上角的星芒按钮。每次点击按 `GPT → Aurora → Nebula → GPT` 循环，弹层保持打开并立即换肤，当前推理档位不变；悬停按钮会显示当前风格（英文提示）。选择保存在浏览器 `localStorage` 的 `dsh-effort-gpt-skin:style` 键里，重载插件或重启 DSH 后仍保留。

**用配置切换**：本插件的配置项是 `style`，可选 `gpt`（默认）、`aurora`、`nebula`。插件安装后默认值由插件目录里的 `cordis.patch.yml` 提供：

```yaml
- insert:
    - id: effort-gpt-skin
      name: dsh-effort-gpt-skin
      config:
        style: gpt
```

把 `style` 改成 `aurora` 或 `nebula`，然后在 DSH 的插件管理里重载本插件（或重启 DSH）即可切换。配置值与上次不同时会清除浏览器里的界面选择，并按配置生效。

本机已验证的配置切换方式是改插件目录的 `cordis.patch.yml` 并重载插件。若希望在用户 profile 中保留自己的覆盖而不改插件目录，也可以尝试在 profile 的 `cordis.patch.yml` 中增加同 id 的覆盖行（与 `ui-skin-claude-style` 等覆盖行同样的写法，但本机未单独实测这条覆盖路径）：

```yaml
- id: effort-gpt-skin
  name: dsh-effort-gpt-skin
  config:
    style: aurora
```

## 启用与关闭

- 关闭或卸载本插件会移除全部注入的样式、节点（星芒按钮、模型名、粒子画布）和监听，推理条恢复到应用前的样子；不会改动 `dsh-claude-style` 的文件或配置。

## 限制与维护

- 本插件是对 `dsh-claude-style` 推理条 DOM（`.dsh-claude-effort-*`）的独立覆盖，不是官方接口。皮肤以后若重命名这些类或改掉结构，覆盖可能失效，需要适配一次。
- 只改推理等级弹层；模型选择器、输入框底部触发按钮和其他界面保持皮肤原样。
- 粒子、极光光幕、星云和闪电都用 canvas 绘制，只在弹层打开时运行；弹层关闭后停止动画并清空画布。
- 源码：`client.body.js`（逻辑与样式注入）、`styles.css`（三套外观的浅色/深色变量、覆盖规则与旋钮皮肤）。修改源文件后运行 `node build.mjs` 生成自包含的 `client.js`；不要直接改 `client.js`。构建脚本只依赖 Node 内置模块。
- 重载插件（如通过插件管理启用一次）后，新的 `client.js` 会热更新到已打开的页面；不需要重启 DSH。
- 致谢与图标：本项目为独立社区作品，不代表 DSH 或 Claude/OpenAI 官方；`dsh-claude-style` 为其作者的作品，本插件仅与其配合使用。

## 更新日志与许可

- 版本变化见 [CHANGELOG.md](CHANGELOG.md)。
- 许可证见 [LICENSE](LICENSE)（MIT）。
