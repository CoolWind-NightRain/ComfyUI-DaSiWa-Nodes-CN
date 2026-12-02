import { app } from "../../scripts/app.js";

/*
 * ComfyUI-DaSiWa-Nodes 中文覆盖层（v2，2026-11-05）
 * ---------------------------------------------------------------
 * 相对 v1 的变化：
 *   - 从“逐个类名 + 精确选择器”改为“DaSiWa 容器内字典翻译”，新增文案不用再写选择器；
 *   - 删除本体已不存在的 4 条文案（Prompt Mode: / Preview Prompt / REF2VA 提示句）和
 *     已无元素的 .ds-h3-prompt-mode-btn 逻辑；
 *   - 补翻 2026-09 之后新增的按钮、提示与 tooltip（insert prompt structure / RefMod /
 *     Prompt Forge / 裁剪播放 / 种子控制 / 通配符 / 视频预览等）；
 *   - 动态状态行改为按词替换（Auto 768px、32px H3 grid）。
 * 不修改本体任何文件；删除本目录即可恢复英文。
 */

const SCOPED = {
	// ── 导演面板：模式 / 分辨率 / 提示词 ─────────────────────────────
	"Model Mode:": "模型模式：",
	"ASPECT": "宽高比",
	"RESOLUTION": "分辨率",
	"INPUT SCALING": "输入缩放",
	"CUSTOM": "自定义",
	"Native (ShortEdge 768px)": "原生（短边 768px）",
	"Native (ShortEdge 2048px)": "原生（短边 2048px）",
	"Off": "关闭",
	"Auto": "自动",
	"Target": "拉伸",
	"Target · Selected Aspect & Resolution": "目标 · 选定的宽高比与分辨率",
	"Fit": "适配",
	"Fill and crop": "填充并裁剪",
	"Fit and pad": "适配并填充",
	"Long side with divisible crop": "按长边并整除裁剪",
	"Insert Prompt Structure": "插入提示词结构",
	"Insert [Shot N]": "插入 [镜头 N]",
	"Insert RefMod #": "插入 RefMod #",
	"Prefill Labels & Summary": "预填标签与摘要",
	"Prompt Forge": "提示词锻造",
	"Write a prompt with a local LLM": "用本地 LLM 编写提示词",
	"External prompt detected — builder fields are disabled.": "检测到外部提示词 — 构建器字段已禁用。",
	"+ Add reference": "+ 添加参考",
	"INSERT IN PROMPT": "插入到提示词",
	"Create RefMod": "创建 RefMod",
	"SAVED REFERENCES": "已保存的参考",
	"Saved RefMod references": "已保存的 RefMod 参考",
	"Open saved RefMod reference settings": "打开已保存的 RefMod 参考设置",
	"Close RefMod settings": "关闭 RefMod 设置",
	"REFMOD": "REFMOD",
	"Describe the person, character, motion, voice, or concept represented by this reference.": "描述这个参考所代表的人物、角色、动作、声音或概念。",
	"Selecting a source activates continuity": "选择源后将启用连续性",
	"Match source settings": "匹配源设置",
	"∞ Continuity:": "∞ 连续性：",
	"Session ID": "会话 ID",
	"Remove all media, prompts and Forge drafts": "移除所有媒体、提示词与锻造草稿",
	"Clear": "清空",
	"Remove": "移除",
	"Done": "完成",
	"Cancel": "取消",
	"OK": "确定",
	"Close": "关闭",
	"Nothing to clear yet": "暂无可清空的内容",
	"Open preview and details": "打开预览与详情",
	"Close and save (Escape or click outside)": "关闭并保存（Esc 或点击外部）",
	"Current playback position in the full source file, in seconds.": "当前播放位置（完整源文件，单位秒）。",
	"Drag the highlighted crop to move it; drag either end marker to resize it.": "拖动高亮区域移动裁剪；拖动两端标记调整长度。",
	"Full source-duration scale": "完整源时长刻度",
	"Start:": "开始：",
	"End:": "结束：",
	"Play only the current crop range": "仅播放当前裁剪范围",
	"▶ Play crop": "▶ 播放裁剪",
	"Playing crop…": "正在播放裁剪…",
	"Seeking crop…": "正在定位裁剪…",
	"Open MiniMax H3 Director documentation on GitHub": "在 GitHub 打开 MiniMax H3 导演文档",

	// ── 种子控制 ────────────────────────────────────────────────
	"Random": "随机",
	"Fixed": "固定",
	"New": "新种子",
	"Use Last": "使用上一个",
	"Last 10 seeds": "最近 10 个种子",
	"Copy": "复制",
	"Copy seed": "复制种子",
	"No previous seeds": "没有历史种子",
	"External seed connected": "已连接外部种子",
	"Unsigned 64-bit seed": "无符号 64 位种子",
	"Roll a new seed and retain the selected mode": "生成新种子并保留所选模式",
	"Seed mode: Random rolls a new seed on every queue, Fixed keeps the current seed.": "种子模式：随机模式每次排队生成新种子，固定模式保持当前种子。",

	// ── 通配符 / 预设构建器 ─────────────────────────────────────
	"🎲 New Picks": "🎲 重新抽取",
	"🎲 Random Select": "🎲 随机选择",
	"Deselect All": "取消全部选择",
	"Collapse All": "全部折叠",
	"Collapse all Wildcards and Presets categories.": "折叠所有通配符与预设分类。",
	"New picks on every queue": "每次队列执行时重新抽取",
	"Replace the current selection with 1–10 random available Presets and Wildcards.": "用 1–10 个随机可用的预设与通配符替换当前选择。",
	"Resolve every {A|B|C} choice again while keeping the current seed.": "保持当前种子，重新解析每个 {A|B|C} 选项。",
	"Disable every selected wildcard and preset; saved weights remain unchanged.": "禁用所有已选通配符与预设；已保存的权重不变。",
	"Loading wildcard library…": "正在加载通配符库…",
	"Complete Prompt Preview": "完整提示词预览",
	"Negative Prompt Preview": "负向提示词预览",

	// ── 视频合成预览 ────────────────────────────────────────────
	"Save first frame": "保存首帧",
	"Save last frame": "保存末帧",
	"Autoplay": "自动播放",
	"Mute": "静音",
	"Download": "下载",
	"Fullscreen": "全屏",
	"Open video preview in fullscreen": "全屏打开视频预览",
	"Seek video preview": "定位视频预览",
	"Preview unavailable (PyAV transcode or browser decoder failed)": "预览不可用（PyAV 转码或浏览器解码失败）",

	// ── LoRA 加载器 ─────────────────────────────────────────────
	"Re-fetch from Civitai": "从 Civitai 重新获取",
	"Toggle selection": "切换选择",

	// ── H3 Forge ───────────────────────────────────────────────
	"Pick a model first.": "请先选择模型。",
	"Regenerate": "重新生成",
	"Waiting for the Cast card being read…": "正在等待读取角色卡…",
	"Nobody was found: this model may not give boxes. Use Add character to box them yourself.": "没有检测到人物：该模型可能不输出框。请用“添加角色”自己框选。",
};

// 少数不在 DaSiWa 容器里的文案（litegraph 搜索框）
const GLOBAL = {
	"Search LoRAs...": "搜索 LoRA...",
};

// 动态片段：同一段状态行里逐词替换
const TOKENS = [
	["Auto 768px", "自动 768px"],
	["32px H3 grid", "32px H3 网格"],
	["External width/height overwrite", "外部宽度/高度覆盖"],
];

const ATTRS = ["placeholder", "title", "aria-label"];
const SCOPE_SEL = '[class*="ds-h3"],[class*="dasiwa-"],[class*="ds-seed"]';

function translate(original, scoped) {
	const trimmed = original.trim();
	if (!trimmed) return null;

	let out = GLOBAL[trimmed];
	if (out === undefined && scoped) out = SCOPED[trimmed];

	if (out === undefined && scoped) {
		let next = trimmed;
		for (const [from, to] of TOKENS) next = next.split(from).join(to);
		if (next !== trimmed) out = next;
	}

	if (out === undefined || out === trimmed) return null;

	const lead = original.slice(0, original.indexOf(trimmed));
	const tail = original.slice(original.indexOf(trimmed) + trimmed.length);
	return lead + out + tail;
}

function isScoped(el) {
	for (let node = el; node && node !== document.body; node = node.parentElement) {
		if (node.nodeType === 1 && node.matches && node.matches(SCOPE_SEL)) return true;
	}
	return false;
}

function translateNode(node, scoped) {
	if (node.nodeType === 3) {
		const next = translate(node.nodeValue, scoped);
		if (next !== null) node.nodeValue = next;
		return;
	}
	if (node.nodeType !== 1) return;
	if (/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE|PRE)$/.test(node.tagName)) return;

	for (const attr of ATTRS) {
		const value = node.getAttribute && node.getAttribute(attr);
		if (!value) continue;
		const next = translate(value, scoped);
		if (next !== null) node.setAttribute(attr, next);
	}

	for (const child of node.childNodes) translateNode(child, scoped);
}

function translateSubtree(root) {
	if (!root || root.nodeType === 8) return;
	const host = root.nodeType === 1 ? root : root.parentElement;
	const scoped = isScoped(host);
	if (root.nodeType === 1) {
		for (const child of root.childNodes) translateNode(child, scoped);
	} else {
		translateNode(root, scoped);
	}
}

function sweep() {
	for (const root of document.querySelectorAll(SCOPE_SEL)) translateSubtree(root);
}

let scheduled = false;
function scheduleSweep(delay = 150) {
	if (scheduled) return;
	scheduled = true;
	setTimeout(() => {
		scheduled = false;
		try {
			sweep();
		} catch (e) {
			console.warn("[DaSiWa-CN] sweep failed:", e);
		}
	}, delay);
}

const observer = new MutationObserver((mutations) => {
	for (const m of mutations) {
		if (m.type === "childList") {
			for (const added of m.addedNodes) translateSubtree(added);
		} else if (m.type === "attributes" && ATTRS.includes(m.attributeName)) {
			translateSubtree(m.target);
		}
	}
	scheduleSweep();
});

function boot() {
	try {
		translateNode(document.body, false);
	} catch (e) {
		console.warn("[DaSiWa-CN] initial pass failed:", e);
	}
	observer.observe(document.body, {
		childList: true,
		subtree: true,
		attributes: true,
		attributeFilter: ATTRS,
	});
	scheduleSweep(0);
	setInterval(() => scheduleSweep(0), 2000);
}

app.registerExtension({
	name: "DaSiWa.CN.Overrides",
	async setup() {
		boot();
	},
});
