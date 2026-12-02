# ComfyUI-DaSiWa-Nodes-CN

`ComfyUI-DaSiWa-Nodes` 的中文界面覆盖包（非入侵式）。不修改本体任何文件，删除本目录即可恢复英文。

## 目录

```
ComfyUI-DaSiWa-Nodes-CN/
├── __init__.py                 # 只声明 WEB_DIRECTORY，无节点
├── js/cn_overrides.js          # 容器作用域字典 + MutationObserver
└── locales/zh/nodeDefs.json    # 节点名 / 输入名 / 输出名 / 选项译文
```

## v2（2026-11-05）更新内容

对照本体 2026-11-03 的提交（自 2026-09-04 起 269 次提交、113 次改动 `js/`）修正：

**删除失效条目**

- `Prompt Mode:` —— 本体已无此标签，只剩 `Model Mode:`
- `Preview Prompt` —— 按钮已移除
- `REF2VA prompt builder — write freely; headers are added automatically` —— 已改为动态文案 `` `${mode()} simple prompt` ``
- `.ds-h3-prompt-mode-btn` 相关逻辑 —— 该类只剩内联 CSS，不再创建元素
- `nodeDefs`：`PathchComfyKitchenAttentionDaSiWa`（节点已移除）、`DaSiWa_LTX2LoraLoader.inputs.lora`（输入已改为 `stack_data` 体系）

**修正过期键值**

- `DaSiWa_RTX_UpscalerRefiner.outputs.IMAGE` → `outputs.images`（`RETURN_NAMES` 已改名）
- `DaSiWa_TorchResize.aspect_mode` 选项：`fit/fill/pad/stretch` → `Fit / Fill and crop / Fit and pad / Stretch`，`Long side crop` → `Long side with divisible crop`
- `DaSiWa_NodeStatusSwitch.trigger_on`：`->` → Unicode 箭头 `→`
- 删除 `DaSiWa_ResolutionScaleCalculator.aspect_mode.options.*`（该节点没有 `aspect_mode`，现为布尔控件 `scale_from_image`）

**补翻新增内容**

- 13 个新节点名：H3 ClipAssemble / Continuity（Append、Publish、Segment Prepare、Segment Decode）/ RefModExport / TiledUpscale / Transition（Guide、Render）/ TiledDiffusion / LLM Prompt Writer / RTX FrameGeneration / SeamlessLoop
- 新的导演面板按钮与 tooltip：`Insert Prompt Structure`、`Insert RefMod #`、`Prompt Forge`、裁剪播放、RefMod 设置、连续性提示等
- 种子控制、通配符构建器、视频合成预览、LoRA 加载器的新文案
- 动态状态行改为按词替换：`Auto 768px` → `自动 768px`、`32px H3 grid` → `32px H3 网格`

**实现方式调整**

- 从“逐个类名写死选择器”改为“DaSiWa 容器内字典翻译”（容器：`[class*="ds-h3"]`、`[class*="dasiwa-"]`、`[class*="ds-seed"]`），后续新增文案只需加词条；
- 同时翻译 `placeholder` / `title` / `aria-label`，覆盖大量 tooltip；
- 跳过 `SCRIPT/STYLE/CODE/PRE`，不监听 `characterData`，不会自触发死循环。

## 覆盖范围

- miniMax H3 导演面板：模型模式、宽高比 / 分辨率 / 输入缩放、提示词工具条、裁剪与预览、连续性、RefMod
- 种子控制：随机 / 固定 / 新种子 / 使用上一个 / 最近 10 个种子
- 通配符与预设构建器
- 增强视频合成预览：保存首/末帧、自动播放、静音、全屏
- 高级 LoRA 加载器的搜索框（`Search LoRAs...`）
- 节点名与关键输入名（`locales/zh/nodeDefs.json`）

## 安装 / 卸载

- 安装：整个目录放到 `ComfyUI/custom_nodes/`，重启 ComfyUI，浏览器刷新。
- 卸载：删除目录或改名加 `.disabled`，重启恢复英文。

## 已知限制

1. 当前 ComfyUI 前端 1.57.6 的节点翻译（`resolveNodeDefSlotText`）只处理插槽的 `name` 与 `tooltip`，输出槽按索引拼键；`outputs.<名称>` 与 `inputs.<名>.options.<值>` 这两类键在该版本里可能不生效——文件里保留它们是为了将来前端支持或其它兼容实现，不影响使用。
2. `label_on/label_off`（布尔控件文字）不在 i18n 支持范围内，无法通过 `nodeDefs` 翻译。
3. 只翻译界面文字，不翻译节点包内数据、文件名、模型名。
4. 本体升级后新增的文案不会自动翻译，把英文原句补进 `js/cn_overrides.js` 的 `SCOPED` 即可（匹配时会先 trim）。
