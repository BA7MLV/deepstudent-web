class LayoutRegistryClass {
  engines = /* @__PURE__ */ new Map();
  /**
   * 注册布局引擎
   * @param engine 布局引擎实例
   */
  register(engine) {
    if (this.engines.has(engine.id)) {
      console.warn(`Layout engine "${engine.id}" is already registered. Overwriting.`);
    }
    this.engines.set(engine.id, engine);
  }
  /**
   * 注销布局引擎
   * @param id 布局引擎 ID
   */
  unregister(id) {
    return this.engines.delete(id);
  }
  /**
   * 获取布局引擎
   * @param id 布局引擎 ID
   */
  get(id) {
    return this.engines.get(id);
  }
  /**
   * 检查布局引擎是否已注册
   * @param id 布局引擎 ID
   */
  has(id) {
    return this.engines.has(id);
  }
  /**
   * 获取所有布局引擎
   */
  getAll() {
    return Array.from(this.engines.values());
  }
  /**
   * 获取所有布局引擎信息（不包含 calculate 方法）
   */
  getAllInfo() {
    return this.getAll().map((engine) => ({
      id: engine.id,
      name: engine.name,
      nameEn: engine.nameEn,
      description: engine.description,
      category: engine.category,
      directions: engine.directions,
      defaultDirection: engine.defaultDirection
    }));
  }
  /**
   * 按类别获取布局引擎
   * @param category 布局类别
   */
  getByCategory(category) {
    return this.getAll().filter((engine) => engine.category === category);
  }
  /**
   * 按类别获取布局引擎信息
   * @param category 布局类别
   */
  getInfoByCategory(category) {
    return this.getAllInfo().filter((info) => info.category === category);
  }
  /**
   * 清空注册表
   */
  clear() {
    this.engines.clear();
  }
  /**
   * 获取注册的布局引擎数量
   */
  get size() {
    return this.engines.size;
  }
}
const LayoutRegistry = new LayoutRegistryClass();

const defaultTheme = {
  node: {
    root: {
      background: "#1E3A34",
      foreground: "#F2F7F5",
      border: "1px solid #1E3A34",
      borderRadius: 10,
      fontSize: 18,
      fontWeight: "600",
      padding: "10px 20px",
      shadow: "0 6px 20px -4px rgba(20, 40, 36, 0.14), 0 2px 6px -1px rgba(20, 40, 36, 0.06)"
    },
    branch: {
      background: "#FBFCFC",
      foreground: "#182220",
      border: "1px solid rgba(30, 58, 52, 0.11)",
      borderRadius: 8,
      fontSize: 14.5,
      fontWeight: "500",
      padding: "7px 14px",
      shadow: "0 2px 5px -1px rgba(20, 40, 36, 0.05), 0 1px 2px 0 rgba(20, 40, 36, 0.03)"
    },
    leaf: {
      background: "transparent",
      foreground: "#41524E",
      border: "transparent",
      borderRadius: 6,
      fontSize: 13,
      padding: "4px 6px 5px"
    }
  }};

({
  node: {
    branch: {
      fontSize: defaultTheme.node.branch.fontSize},
    leaf: {
      fontSize: defaultTheme.node.leaf.fontSize,
      padding: defaultTheme.node.leaf.padding
    }
  }});

const MM_NODE_LINE_HEIGHT_RATIO = 1.5;
function parsePaddingSums(padding) {
  if (!padding) return void 0;
  const parts = padding.trim().split(/\s+/).map((p) => Number.parseFloat(p));
  if (parts.length === 0 || parts.some(Number.isNaN)) return void 0;
  const [top, right = top, bottom = top, left = right] = parts;
  return { x: left + right, y: top + bottom };
}
function getThemeFontMetrics(theme, isRoot) {
  const level = isRoot ? "root" : "branch";
  const fallback = defaultTheme.node[level];
  const style = theme?.node?.[level] ?? fallback;
  const fontSize = style.fontSize ?? fallback.fontSize;
  const padding = parsePaddingSums(style.padding) ?? parsePaddingSums(fallback.padding);
  return {
    fontSize,
    lineHeight: Math.ceil(fontSize * MM_NODE_LINE_HEIGHT_RATIO),
    fontWeight: style.fontWeight,
    paddingX: padding.x,
    paddingY: padding.y
  };
}

const NODE_DECORATION_ALLOWANCE = 16;
const ROOT_TEXT_RENDER_ALLOWANCE = 12;
const NOTE_FONT_SIZE = 12;
const NOTE_LINE_HEIGHT_RATIO = 1.25;
function getSiblingGap(config) {
  const gap = config.siblingGap;
  return Number.isFinite(gap) ? gap : config.verticalGap;
}
function getLevelGap(config) {
  const gap = config.levelGap;
  return Number.isFinite(gap) ? gap : config.horizontalGap;
}
const DEFAULT_DEPTH_GAP_SCALING = { ratio: 0.9, min: 0.6 };
function depthGapScale(config, depth) {
  if (depth <= 0) return 1;
  const raw = config.depthGapScaling;
  if (raw === false) return 1;
  let ratio = DEFAULT_DEPTH_GAP_SCALING.ratio;
  let min = DEFAULT_DEPTH_GAP_SCALING.min;
  if (raw) {
    if (Number.isFinite(raw.ratio) && raw.ratio > 0 && raw.ratio <= 1) ratio = raw.ratio;
    if (Number.isFinite(raw.min) && raw.min > 0 && raw.min <= 1) min = raw.min;
  }
  return Math.max(min, Math.pow(ratio, depth));
}
function getDepthHorizontalGap(config, depth) {
  return config.horizontalGap * depthGapScale(config, depth);
}
function getDepthVerticalGap(config, depth) {
  return config.verticalGap * depthGapScale(config, depth);
}
const DEFAULT_LAYOUT_CONFIG = {
  horizontalGap: 80,
  // Tighter horizontal gap (was 100)
  verticalGap: 24,
  // ★ 2026-01-31 修复：增加垂直间距避免重叠 (was 18)
  nodeMinWidth: 60,
  // ★ 2026-01-31 增加最小宽度防止文字竖排 (was 40)
  nodeMaxWidth: 300,
  nodeHeight: 34,
  // Slightly smaller (was 36)
  rootNodeHeight: 44,
  direction: "right"
};

const GENERAL_BINDINGS = [
  { action: "undo", labelKey: "undo", keys: ["mod+z"] },
  { action: "redo", labelKey: "redo", keys: ["mod+shift+z", "mod+y"] },
  { action: "save", labelKey: "save", keys: ["mod+s"] },
  { action: "search", labelKey: "search", keys: ["mod+f"] },
  { action: "escape", labelKey: "escape", keys: ["Escape"] }
];
const CANVAS_BINDINGS = [
  { action: "addSibling", labelKey: "addSiblingOrEdit", keys: ["Enter"] },
  {
    action: "addChild",
    labelKey: "addChild",
    keys: ["Tab", "mod+Enter"],
    keymapKeys: { classic: ["Tab", "mod+shift+Enter"] }
  },
  {
    action: "toggleComplete",
    labelKey: "toggleComplete",
    keys: [],
    keymapKeys: { classic: ["mod+Enter"] }
  },
  { action: "edit", labelKey: "editNode", keys: ["F2", "Space"] },
  { action: "note", labelKey: "editNote", keys: ["shift+Enter"] },
  { action: "delete", labelKey: "deleteNode", keys: ["Backspace", "Delete"] },
  { action: "duplicate", labelKey: "duplicate", keys: ["mod+d"] },
  {
    action: "navigate",
    labelKey: "navigate",
    keys: ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]
  },
  { action: "moveUp", labelKey: "moveUp", keys: ["mod+ArrowUp", "alt+ArrowUp"] },
  { action: "moveDown", labelKey: "moveDown", keys: ["mod+ArrowDown", "alt+ArrowDown"] },
  // 画布缩进入口是 Alt+→（单选 Tab 保留为「加子节点」；多选 Tab 批量缩进）
  { action: "indent", labelKey: "indent", keys: ["alt+ArrowRight"] },
  { action: "outdent", labelKey: "outdent", keys: ["shift+Tab", "alt+ArrowLeft"] },
  {
    action: "collapse",
    labelKey: "collapse",
    keys: ["mod+[", "alt+["],
    keymapKeys: { classic: ["alt+["] }
  },
  {
    action: "expand",
    labelKey: "expand",
    keys: ["mod+]", "alt+]"],
    keymapKeys: { classic: ["alt+]"] }
  },
  {
    action: "collapseAll",
    labelKey: "collapseAll",
    keys: ["mod+shift+[", "alt+shift+["],
    keymapKeys: { classic: ["alt+shift+["] }
  },
  {
    action: "expandAll",
    labelKey: "expandAll",
    keys: ["mod+shift+]", "alt+shift+]"],
    keymapKeys: { classic: ["alt+shift+]"] }
  },
  {
    action: "drillIn",
    labelKey: "drillIn",
    keys: [],
    keymapKeys: { classic: ["mod+]"] }
  },
  {
    action: "drillOut",
    labelKey: "drillOut",
    keys: [],
    keymapKeys: { classic: ["mod+["] }
  },
  { action: "bold", labelKey: "bold", keys: ["mod+b"] },
  { action: "italic", labelKey: "italic", keys: ["mod+i"] },
  { action: "underline", labelKey: "underline", keys: ["mod+u"] },
  // 关联线：以当前聚焦节点为起点进入连线模式（点击目标节点完成，Esc 取消）
  { action: "associationStart", labelKey: "associationStart", keys: ["mod+l"] },
  { action: "copy", labelKey: "copy", keys: ["mod+c"] },
  { action: "cut", labelKey: "cut", keys: ["mod+x"] },
  { action: "paste", labelKey: "paste", keys: ["mod+v"] },
  { action: "pasteAsText", labelKey: "pasteAsText", keys: ["mod+shift+v"] },
  { action: "selectAll", labelKey: "selectAll", keys: ["mod+a"] },
  // navigate 行已覆盖 ←/→，单列会在帮助面板重复 → hidden
  { action: "focusParent", labelKey: "navigate", keys: ["ArrowLeft"], hidden: true },
  { action: "focusFirstChild", labelKey: "navigate", keys: ["ArrowRight"], hidden: true }
];
const OUTLINE_BINDINGS = [
  { action: "addSibling", labelKey: "addSiblingOrSplit", keys: ["Enter"] },
  {
    action: "addChild",
    labelKey: "addChild",
    keys: ["mod+Enter"],
    keymapKeys: { classic: ["mod+shift+Enter"] }
  },
  {
    action: "toggleComplete",
    labelKey: "toggleComplete",
    keys: [],
    keymapKeys: { classic: ["mod+Enter"] }
  },
  {
    action: "note",
    labelKey: "editNote",
    keys: ["mod+shift+Enter"],
    keymapKeys: { classic: ["shift+Enter"] }
  },
  { action: "indent", labelKey: "indent", keys: ["Tab", "alt+ArrowRight"] },
  { action: "outdent", labelKey: "outdent", keys: ["shift+Tab", "alt+ArrowLeft"] },
  { action: "delete", labelKey: "deleteNode", keys: ["Backspace", "Delete"] },
  { action: "moveUp", labelKey: "moveUp", keys: ["mod+ArrowUp", "alt+ArrowUp"] },
  { action: "moveDown", labelKey: "moveDown", keys: ["mod+ArrowDown", "alt+ArrowDown"] },
  {
    action: "navigate",
    labelKey: "navigate",
    keys: ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]
  },
  {
    action: "collapse",
    labelKey: "collapse",
    keys: ["mod+[", "alt+["],
    keymapKeys: { classic: ["alt+["] }
  },
  {
    action: "expand",
    labelKey: "expand",
    keys: ["mod+]", "alt+]"],
    keymapKeys: { classic: ["alt+]"] }
  },
  {
    action: "drillIn",
    labelKey: "drillIn",
    keys: [],
    keymapKeys: { classic: ["mod+]"] }
  },
  {
    action: "drillOut",
    labelKey: "drillOut",
    keys: [],
    keymapKeys: { classic: ["mod+["] }
  },
  // 大纲编辑态无文本选区时，Cmd+C/X/V 作用于节点树（有选区时保持原生文本行为）
  { action: "copy", labelKey: "copy", keys: ["mod+c"] },
  { action: "cut", labelKey: "cut", keys: ["mod+x"] },
  { action: "paste", labelKey: "paste", keys: ["mod+v"] },
  { action: "pasteAsText", labelKey: "pasteAsText", keys: ["mod+shift+v"] }
];
const RECITE_BINDINGS = [
  {
    action: "reciteNavigate",
    labelKey: "reciteNavigate",
    keys: ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]
  },
  { action: "reciteReveal", labelKey: "reciteReveal", keys: ["Enter", "Space"] },
  { action: "reciteExit", labelKey: "reciteExit", keys: ["Escape"] }
];
function resolveShortcutKeys(binding, keymap) {
  return binding.keymapKeys?.[keymap] ?? binding.keys;
}
function toLegacyRecord(groups) {
  const record = {};
  for (const bindings of groups) {
    for (const binding of bindings) {
      const keys = resolveShortcutKeys(binding, "deep-student");
      if (keys.length === 0) continue;
      const existing = record[binding.action] ?? [];
      const merged = [...existing];
      for (const key of keys) {
        if (!merged.includes(key)) merged.push(key);
      }
      record[binding.action] = merged;
    }
  }
  return record;
}
({
  ...toLegacyRecord([GENERAL_BINDINGS, CANVAS_BINDINGS, OUTLINE_BINDINGS, RECITE_BINDINGS])});
toLegacyRecord([GENERAL_BINDINGS, OUTLINE_BINDINGS]);
toLegacyRecord([GENERAL_BINDINGS, CANVAS_BINDINGS]);

const DEFAULT_FONT_FAMILY = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
const MAX_GLYPH_LRU_CAPACITY = 32768;
const MAX_WRAP_LRU_CAPACITY = 16384;
const MAX_CACHEABLE_TEXT_LENGTH = 512;
const ASCII_WIDTH_RATIOS = (() => {
  const table = new Float32Array(128);
  table.fill(0.56);
  for (let i = 0; i < 32; i++) {
    table[i] = 0;
  }
  table[9] = 1.12;
  table[32] = 0.28;
  for (const ch of "!'|.,:;`ilI") {
    table[ch.charCodeAt(0)] = 0.3;
  }
  for (const ch of "()[]{}jft") {
    table[ch.charCodeAt(0)] = 0.36;
  }
  for (const ch of '"r-\\/^*') {
    table[ch.charCodeAt(0)] = 0.42;
  }
  table["1".charCodeAt(0)] = 0.5;
  for (const ch of "023456789") {
    table[ch.charCodeAt(0)] = 0.56;
  }
  for (const ch of "abcdeghknopqsuvxyz") {
    table[ch.charCodeAt(0)] = 0.56;
  }
  table["m".charCodeAt(0)] = 0.84;
  table["w".charCodeAt(0)] = 0.8;
  for (const ch of "+=<>~$?&_#") {
    table[ch.charCodeAt(0)] = 0.58;
  }
  table["%".charCodeAt(0)] = 0.86;
  table["@".charCodeAt(0)] = 0.92;
  for (const ch of "ABCDEFGHJKLNOPQRSTUVXYZ") {
    table[ch.charCodeAt(0)] = 0.68;
  }
  table["M".charCodeAt(0)] = 0.88;
  table["W".charCodeAt(0)] = 0.92;
  return table;
})();
function isFullWidthBmpCode(code) {
  if (code < 11904) return false;
  return code <= 40959 || // CJK 部首、标点 (3000..303F)、平片假名、注音、扩展 A、统一表意文字 (4E00..9FFF)
  code >= 44032 && code <= 55215 || // 韩文音节
  code >= 63744 && code <= 64255 || // CJK 兼容表意文字
  code >= 65072 && code <= 65103 || // CJK 竖排兼容标点
  code >= 65280 && code <= 65376 || // 全角 ASCII 与全角标点
  code >= 65504 && code <= 65510;
}
function isBoldWeight(fontWeight) {
  if (!fontWeight) return false;
  if (fontWeight === "bold" || fontWeight === "bolder") return true;
  const numeric = Number.parseInt(fontWeight, 10);
  return Number.isFinite(numeric) && numeric >= 600;
}
function normalizeFontWeight(fontWeight) {
  if (!fontWeight) return "400";
  const trimmed = fontWeight.trim();
  return trimmed.length > 0 ? trimmed : "400";
}
let sharedMeasureCtx = null;
let canvasBackendProbed = false;
let activeCtxFont = "";
function getCanvasMeasureContext() {
  if (canvasBackendProbed) {
    return sharedMeasureCtx;
  }
  canvasBackendProbed = true;
  let candidate = null;
  try {
    if (typeof OffscreenCanvas !== "undefined") {
      const offscreen = new OffscreenCanvas(1, 1);
      candidate = offscreen.getContext("2d");
    }
  } catch {
    candidate = null;
  }
  if (!candidate) {
    try {
      if (typeof document !== "undefined" && typeof document.createElement === "function") {
        const canvas = document.createElement("canvas");
        canvas.width = 1;
        canvas.height = 1;
        candidate = canvas.getContext("2d");
      }
    } catch {
      candidate = null;
    }
  }
  if (candidate) {
    try {
      candidate.font = `400 16px ${DEFAULT_FONT_FAMILY}`;
      const mWidth = candidate.measureText("M").width;
      if (typeof mWidth === "number" && Number.isFinite(mWidth) && mWidth > 0) {
        sharedMeasureCtx = candidate;
        activeCtxFont = candidate.font;
      } else {
        sharedMeasureCtx = null;
      }
    } catch {
      sharedMeasureCtx = null;
    }
  }
  return sharedMeasureCtx;
}
function measureSliceByTable(text, start, end, fontSize, bold) {
  const latinScale = bold ? fontSize * 1.05 : fontSize;
  const cjkScale = bold ? fontSize * 1.02 : fontSize;
  let width = 0;
  for (let i = start; i < end; i++) {
    const code = text.charCodeAt(i);
    if (code < 128) {
      width += ASCII_WIDTH_RATIOS[code] * latinScale;
    } else if (code >= 55296 && code <= 56319) {
      if (i + 1 < end) {
        const low = text.charCodeAt(i + 1);
        if (low >= 56320 && low <= 57343) {
          i++;
        }
      }
      width += cjkScale;
    } else if (isFullWidthBmpCode(code)) {
      width += cjkScale;
    } else if (code >= 65377 && code <= 65500) {
      width += 0.5 * cjkScale;
    } else {
      width += 0.58 * latinScale;
    }
  }
  return width;
}
const ZERO_WIDTH_LATEX_COMMANDS = /* @__PURE__ */ new Set([
  "left",
  "right",
  "bigl",
  "bigr",
  "Bigl",
  "Bigr",
  "biggl",
  "biggr",
  "Biggl",
  "Biggr",
  "big",
  "Big",
  "bigg",
  "Bigg",
  "displaystyle",
  "textstyle",
  "scriptstyle",
  "scriptscriptstyle",
  "limits",
  "nolimits",
  "nonumber",
  "notag",
  "strut",
  "mathstrut",
  "relax"
]);
const ACCENT_LATEX_COMMANDS = /* @__PURE__ */ new Set([
  "hat",
  "check",
  "tilde",
  "acute",
  "grave",
  "dot",
  "ddot",
  "breve",
  "bar",
  "vec",
  "widehat",
  "widetilde",
  "overline",
  "underline",
  "overbrace",
  "underbrace",
  "overrightarrow",
  "overleftarrow"
]);
const WRAPPER_LATEX_COMMANDS = /* @__PURE__ */ new Set([
  "text",
  "textbf",
  "textit",
  "textrm",
  "textsf",
  "texttt",
  "mathrm",
  "mathbf",
  "mathit",
  "mathsf",
  "mathtt",
  "mathcal",
  "mathbb",
  "mathfrak",
  "mathscr",
  "operatorname",
  "boldsymbol",
  "bm",
  "boxed",
  "cancel",
  "bcancel",
  "xcancel",
  "ce"
]);
const FUNCTION_LATEX_COMMANDS = /* @__PURE__ */ new Set([
  "sin",
  "cos",
  "tan",
  "cot",
  "sec",
  "csc",
  "arcsin",
  "arccos",
  "arctan",
  "sinh",
  "cosh",
  "tanh",
  "ln",
  "log",
  "lg",
  "exp",
  "lim",
  "limsup",
  "liminf",
  "sup",
  "inf",
  "max",
  "min",
  "det",
  "dim",
  "ker",
  "deg",
  "gcd",
  "hom",
  "arg",
  "Pr",
  "mod"
]);
const BIG_OP_LATEX_COMMANDS = /* @__PURE__ */ new Set([
  "sum",
  "prod",
  "coprod",
  "int",
  "iint",
  "iiint",
  "oint",
  "bigcup",
  "bigcap",
  "bigoplus",
  "bigotimes",
  "bigsqcup",
  "bigvee",
  "bigwedge"
]);
const ARROW_LATEX_COMMANDS = /* @__PURE__ */ new Set([
  "rightarrow",
  "leftarrow",
  "Rightarrow",
  "Leftarrow",
  "leftrightarrow",
  "Leftrightarrow",
  "iff",
  "implies",
  "impliedby",
  "mapsto",
  "longrightarrow",
  "longleftarrow",
  "Longrightarrow",
  "Longleftarrow",
  "longleftrightarrow",
  "Longleftrightarrow",
  "longmapsto",
  "hookrightarrow",
  "hookleftarrow",
  "uparrow",
  "downarrow",
  "Uparrow",
  "Downarrow"
]);
const BINARY_REL_LATEX_COMMANDS = /* @__PURE__ */ new Set([
  "leq",
  "le",
  "geq",
  "ge",
  "neq",
  "ne",
  "approx",
  "equiv",
  "sim",
  "simeq",
  "cong",
  "propto",
  "pm",
  "mp",
  "times",
  "div",
  "cdot",
  "ast",
  "star",
  "circ",
  "bullet",
  "oplus",
  "ominus",
  "otimes",
  "oslash",
  "odot",
  "in",
  "notin",
  "ni",
  "subset",
  "subseteq",
  "supset",
  "supseteq",
  "cup",
  "cap",
  "setminus",
  "vee",
  "land",
  "lor",
  "wedge",
  "perp",
  "parallel",
  "mid",
  "vdash",
  "models"
]);
function skipLatexSpaces(src, idx, end) {
  let pos = idx;
  while (pos < end) {
    const c = src.charCodeAt(pos);
    if (c === 32 || c === 9 || c === 10 || c === 13) pos++;
    else break;
  }
  return pos;
}
function matchBalancedGroup(src, idx, end, openCode, closeCode) {
  const pos = skipLatexSpaces(src, idx, end);
  if (pos >= end || src.charCodeAt(pos) !== openCode) return null;
  let depth = 1;
  let cursor = pos + 1;
  while (cursor < end && depth > 0) {
    const ch = src.charCodeAt(cursor);
    if (ch === 92) {
      cursor += 2;
      continue;
    }
    if (ch === openCode) depth++;
    else if (ch === closeCode) depth--;
    cursor++;
  }
  if (depth !== 0) {
    return { contentStart: pos + 1, contentEnd: end, nextIndex: end };
  }
  return { contentStart: pos + 1, contentEnd: cursor - 1, nextIndex: cursor };
}
function measureLatexArgEm(src, idx, end) {
  const pos = skipLatexSpaces(src, idx, end);
  if (pos >= end) return { em: 0, nextIndex: end };
  const group = matchBalancedGroup(src, pos, end, 123, 125);
  if (group) {
    return {
      em: estimateLatexSliceEm(src, group.contentStart, group.contentEnd, false),
      nextIndex: group.nextIndex
    };
  }
  if (src.charCodeAt(pos) === 92) {
    return measureLatexCommandEm(src, pos, end);
  }
  const code = src.charCodeAt(pos);
  if (code >= 55296 && code <= 56319 && pos + 1 < end) {
    return { em: 1, nextIndex: pos + 2 };
  }
  return {
    em: code < 128 ? Math.max(0.35, ASCII_WIDTH_RATIOS[code]) : isFullWidthBmpCode(code) ? 1 : 0.6,
    nextIndex: pos + 1
  };
}
function measureLatexCommandEm(src, backslashPos, end) {
  let cursor = backslashPos + 1;
  if (cursor >= end) return { em: 0, nextIndex: end };
  const firstCode = src.charCodeAt(cursor);
  if (!(firstCode >= 65 && firstCode <= 90 || firstCode >= 97 && firstCode <= 122)) {
    cursor++;
    if (firstCode === 44) return { em: 0.17, nextIndex: cursor };
    if (firstCode === 58 || firstCode === 59) return { em: 0.28, nextIndex: cursor };
    if (firstCode === 33) return { em: -0.12, nextIndex: cursor };
    if (firstCode === 32) return { em: 0.33, nextIndex: cursor };
    if (firstCode === 124) return { em: 0.5, nextIndex: cursor };
    return { em: 0.52, nextIndex: cursor };
  }
  while (cursor < end) {
    const c = src.charCodeAt(cursor);
    if (c >= 65 && c <= 90 || c >= 97 && c <= 122) cursor++;
    else break;
  }
  const cmd = src.slice(backslashPos + 1, cursor);
  if (ZERO_WIDTH_LATEX_COMMANDS.has(cmd)) {
    const nextNonSpace = skipLatexSpaces(src, cursor, end);
    if ((cmd === "left" || cmd === "right") && nextNonSpace < end && src.charCodeAt(nextNonSpace) === 46) {
      return { em: 0, nextIndex: nextNonSpace + 1 };
    }
    return { em: 0, nextIndex: cursor };
  }
  if (cmd === "frac" || cmd === "dfrac" || cmd === "tfrac" || cmd === "cfrac") {
    const num = measureLatexArgEm(src, cursor, end);
    const den = measureLatexArgEm(src, num.nextIndex, end);
    const scale = cmd === "tfrac" ? 0.82 : 0.92;
    return {
      em: Math.max(num.em, den.em) * scale + 0.34,
      nextIndex: den.nextIndex
    };
  }
  if (cmd === "binom" || cmd === "dbinom" || cmd === "tbinom") {
    const top = measureLatexArgEm(src, cursor, end);
    const bottom = measureLatexArgEm(src, top.nextIndex, end);
    return {
      em: Math.max(top.em, bottom.em) * 0.9 + 0.76,
      nextIndex: bottom.nextIndex
    };
  }
  if (cmd === "sqrt") {
    let afterOpt = cursor;
    let indexEm = 0;
    const optGroup = matchBalancedGroup(src, cursor, end, 91, 93);
    if (optGroup) {
      indexEm = Math.max(0, estimateLatexSliceEm(src, optGroup.contentStart, optGroup.contentEnd, false) * 0.5 - 0.25);
      afterOpt = optGroup.nextIndex;
    }
    const radicand = measureLatexArgEm(src, afterOpt, end);
    return {
      em: 0.82 + indexEm + radicand.em,
      nextIndex: radicand.nextIndex
    };
  }
  if (ACCENT_LATEX_COMMANDS.has(cmd)) {
    const arg = measureLatexArgEm(src, cursor, end);
    return { em: Math.max(0.55, arg.em), nextIndex: arg.nextIndex };
  }
  if (WRAPPER_LATEX_COMMANDS.has(cmd)) {
    const group = matchBalancedGroup(src, cursor, end, 123, 125);
    if (group) {
      const keepSpaces = cmd.startsWith("text");
      const innerEm = estimateLatexSliceEm(src, group.contentStart, group.contentEnd, keepSpaces);
      const pad = cmd === "boxed" ? 0.5 : 0;
      return { em: innerEm + pad, nextIndex: group.nextIndex };
    }
    const arg = measureLatexArgEm(src, cursor, end);
    return { em: arg.em, nextIndex: arg.nextIndex };
  }
  if (cmd === "color") {
    const colorGroup = matchBalancedGroup(src, cursor, end, 123, 125);
    return { em: 0, nextIndex: colorGroup ? colorGroup.nextIndex : cursor };
  }
  if (cmd === "textcolor") {
    const colorGroup = matchBalancedGroup(src, cursor, end, 123, 125);
    const body = measureLatexArgEm(src, colorGroup ? colorGroup.nextIndex : cursor, end);
    return { em: body.em, nextIndex: body.nextIndex };
  }
  if (cmd === "overset" || cmd === "underset" || cmd === "stackrel") {
    const a = measureLatexArgEm(src, cursor, end);
    const b = measureLatexArgEm(src, a.nextIndex, end);
    return { em: Math.max(a.em * 0.72, b.em), nextIndex: b.nextIndex };
  }
  if (cmd === "begin") {
    const envGroup = matchBalancedGroup(src, cursor, end, 123, 125);
    if (envGroup) {
      const envName = src.slice(envGroup.contentStart, envGroup.contentEnd).trim();
      const closeTag = `\\end{${envName}}`;
      const closeIdx = src.indexOf(closeTag, envGroup.nextIndex);
      const bodyEnd = closeIdx !== -1 && closeIdx <= end ? closeIdx : end;
      const nextIdx = closeIdx !== -1 && closeIdx <= end ? closeIdx + closeTag.length : end;
      const body = src.slice(envGroup.nextIndex, bodyEnd);
      const rows = body.split("\\\\");
      let maxRowEm = 0;
      for (let r = 0; r < rows.length; r++) {
        const cells = rows[r].split("&");
        let rowEm = 0;
        for (let c = 0; c < cells.length; c++) {
          const cell = cells[c];
          rowEm += estimateLatexSliceEm(cell, 0, cell.length, false);
          if (c > 0) rowEm += 0.85;
        }
        if (rowEm > maxRowEm) maxRowEm = rowEm;
      }
      const bracketPad = envName.includes("matrix") || envName === "cases" ? 1 : 0.3;
      return { em: maxRowEm + bracketPad, nextIndex: nextIdx };
    }
  }
  if (cmd === "quad") return { em: 1, nextIndex: cursor };
  if (cmd === "qquad") return { em: 2, nextIndex: cursor };
  if (cmd === "dots" || cmd === "cdots" || cmd === "ldots" || cmd === "ddots" || cmd === "vdots") {
    return { em: 1, nextIndex: cursor };
  }
  if (cmd === "to" || cmd === "gets") return { em: 0.85, nextIndex: cursor };
  if (ARROW_LATEX_COMMANDS.has(cmd)) return { em: 1.1, nextIndex: cursor };
  if (BINARY_REL_LATEX_COMMANDS.has(cmd)) return { em: 0.82, nextIndex: cursor };
  if (BIG_OP_LATEX_COMMANDS.has(cmd)) return { em: 1.12, nextIndex: cursor };
  if (FUNCTION_LATEX_COMMANDS.has(cmd)) {
    return { em: cmd.length * 0.52 + 0.16, nextIndex: cursor };
  }
  return { em: 0.66, nextIndex: cursor };
}
function estimateLatexSliceEm(src, start, end, preserveSpaces) {
  let totalEm = 0;
  let i = start;
  while (i < end) {
    const code = src.charCodeAt(i);
    if (code === 32 || code === 9 || code === 10 || code === 13) {
      if (preserveSpaces) totalEm += 0.28;
      i++;
      continue;
    }
    if (code === 123) {
      const group = matchBalancedGroup(src, i, end, 123, 125);
      if (group) {
        totalEm += estimateLatexSliceEm(src, group.contentStart, group.contentEnd, preserveSpaces);
        i = group.nextIndex;
        continue;
      }
      i++;
      continue;
    }
    if (code === 125) {
      i++;
      continue;
    }
    if (code === 94 || code === 95) {
      const firstKind = code;
      const firstArg = measureLatexArgEm(src, i + 1, end);
      let scriptEm = firstArg.em * 0.7;
      let nextPos = skipLatexSpaces(src, firstArg.nextIndex, end);
      if (nextPos < end) {
        const secondCode = src.charCodeAt(nextPos);
        if ((secondCode === 94 || secondCode === 95) && secondCode !== firstKind) {
          const secondArg = measureLatexArgEm(src, nextPos + 1, end);
          scriptEm = Math.max(scriptEm, secondArg.em * 0.7);
          nextPos = secondArg.nextIndex;
        }
      }
      totalEm += scriptEm;
      i = nextPos;
      continue;
    }
    if (code === 92) {
      const cmdRes = measureLatexCommandEm(src, i, end);
      totalEm += cmdRes.em;
      i = cmdRes.nextIndex;
      continue;
    }
    if (!preserveSpaces && (code === 43 || code === 61 || code === 60 || code === 62)) {
      totalEm += 0.8;
      i++;
      continue;
    }
    if (!preserveSpaces && code === 45) {
      totalEm += 0.72;
      i++;
      continue;
    }
    if (code >= 55296 && code <= 56319) {
      if (i + 1 < end) {
        const low = src.charCodeAt(i + 1);
        if (low >= 56320 && low <= 57343) i++;
      }
      totalEm += 1;
      i++;
      continue;
    }
    if (code < 128) {
      totalEm += ASCII_WIDTH_RATIOS[code];
    } else if (isFullWidthBmpCode(code)) {
      totalEm += 1;
    } else {
      totalEm += 0.6;
    }
    i++;
  }
  return Math.max(0, totalEm);
}
function scanLatexSpans(text) {
  const firstDollar = text.indexOf("$");
  if (firstDollar === -1) return null;
  const len = text.length;
  let spans = null;
  let i = firstDollar;
  while (i < len) {
    if (text.charCodeAt(i) !== 36) {
      i++;
      continue;
    }
    if (i > 0 && text.charCodeAt(i - 1) === 92) {
      i++;
      continue;
    }
    if (i + 1 < len && text.charCodeAt(i + 1) === 36) {
      let close = i + 2;
      let found = -1;
      while (close + 1 < len) {
        if (text.charCodeAt(close) === 36 && text.charCodeAt(close + 1) === 36 && text.charCodeAt(close - 1) !== 92) {
          found = close;
          break;
        }
        close++;
      }
      if (found !== -1 && found > i + 2) {
        if (!spans) spans = [];
        spans.push({
          start: i,
          end: found + 2,
          bodyStart: i + 2,
          bodyEnd: found,
          displayMode: true
        });
        i = found + 2;
        continue;
      }
      i += 2;
      continue;
    }
    if (i + 1 < len) {
      const afterOpen = text.charCodeAt(i + 1);
      const isOpenSpace = afterOpen === 32 || afterOpen === 9 || afterOpen === 10 || afterOpen === 13;
      if (!isOpenSpace && afterOpen !== 36) {
        let close = i + 2;
        let found = -1;
        while (close < len) {
          const ch = text.charCodeAt(close);
          if (ch === 10 || ch === 13) break;
          if (ch === 36 && text.charCodeAt(close - 1) !== 92) {
            const beforeClose = text.charCodeAt(close - 1);
            const isBeforeSpace = beforeClose === 32 || beforeClose === 9;
            const afterClose = close + 1 < len ? text.charCodeAt(close + 1) : 0;
            const isAfterDigit = afterClose >= 48 && afterClose <= 57;
            if (!isBeforeSpace && !isAfterDigit) {
              found = close;
            }
            break;
          }
          close++;
        }
        if (found !== -1) {
          if (!spans) spans = [];
          spans.push({
            start: i,
            end: found + 1,
            bodyStart: i + 1,
            bodyEnd: found,
            displayMode: false
          });
          i = found + 1;
          continue;
        }
      }
    }
    i++;
  }
  return spans;
}
const widthBuckets = /* @__PURE__ */ new Map();
let lastFontKey = "";
let lastWidthBucket = null;
const wrapBuckets = /* @__PURE__ */ new Map();
let lastWrapKey = "";
let lastWrapBucket = null;
function getWidthBucket(fontKey) {
  if (fontKey === lastFontKey && lastWidthBucket !== null) {
    return lastWidthBucket;
  }
  let bucket = widthBuckets.get(fontKey);
  if (!bucket) {
    if (widthBuckets.size >= 16) {
      const oldestFont = widthBuckets.keys().next().value;
      if (oldestFont !== void 0) widthBuckets.delete(oldestFont);
    }
    bucket = /* @__PURE__ */ new Map();
    widthBuckets.set(fontKey, bucket);
  }
  lastFontKey = fontKey;
  lastWidthBucket = bucket;
  return bucket;
}
function getWrapBucket(wrapKey) {
  if (wrapKey === lastWrapKey && lastWrapBucket !== null) {
    return lastWrapBucket;
  }
  let bucket = wrapBuckets.get(wrapKey);
  if (!bucket) {
    if (wrapBuckets.size >= 32) {
      const oldestKey = wrapBuckets.keys().next().value;
      if (oldestKey !== void 0) wrapBuckets.delete(oldestKey);
    }
    bucket = /* @__PURE__ */ new Map();
    wrapBuckets.set(wrapKey, bucket);
  }
  lastWrapKey = wrapKey;
  lastWrapBucket = bucket;
  return bucket;
}
function readLruNumber(bucket, key) {
  const value = bucket.get(key);
  if (value === void 0) return void 0;
  bucket.delete(key);
  bucket.set(key, value);
  return value;
}
function writeLruNumber(bucket, key, value) {
  if (bucket.size >= MAX_GLYPH_LRU_CAPACITY && !bucket.has(key)) {
    const oldest = bucket.keys().next().value;
    if (oldest !== void 0) bucket.delete(oldest);
  }
  bucket.set(key, value);
}
function measurePlainSegmentUncached(segment, fontSize, weight, bold) {
  if (!segment) return 0;
  const ctx = getCanvasMeasureContext();
  if (ctx) {
    const targetFont = `${weight} ${fontSize}px ${DEFAULT_FONT_FAMILY}`;
    if (activeCtxFont !== targetFont) {
      ctx.font = targetFont;
      activeCtxFont = targetFont;
    }
    const measured = ctx.measureText(segment).width;
    if (typeof measured === "number" && Number.isFinite(measured) && measured > 0) {
      return measured;
    }
  }
  return measureSliceByTable(segment, 0, segment.length, fontSize, bold);
}
function measurePlainSegmentCached(segment, fontSize, weight, bold, bucket) {
  if (!segment) return 0;
  if (segment.length <= MAX_CACHEABLE_TEXT_LENGTH) {
    const hit = readLruNumber(bucket, segment);
    if (hit !== void 0) return hit;
    const width = measurePlainSegmentUncached(segment, fontSize, weight, bold);
    writeLruNumber(bucket, segment, width);
    return width;
  }
  return measurePlainSegmentUncached(segment, fontSize, weight, bold);
}
function measureMindMapTextWidth(text, fontSize, fontWeight) {
  if (!text || !(fontSize > 0)) {
    return 0;
  }
  const weight = normalizeFontWeight(fontWeight);
  const fontKey = `${weight}|${fontSize}`;
  const bucket = getWidthBucket(fontKey);
  if (text.length <= MAX_CACHEABLE_TEXT_LENGTH) {
    const cached = readLruNumber(bucket, text);
    if (cached !== void 0) {
      return cached;
    }
  }
  const bold = isBoldWeight(weight);
  const latexSpans = scanLatexSpans(text);
  let totalWidth = 0;
  if (!latexSpans) {
    totalWidth = measurePlainSegmentUncached(text, fontSize, weight, bold);
  } else {
    let cursor = 0;
    for (let i = 0; i < latexSpans.length; i++) {
      const span = latexSpans[i];
      if (span.start > cursor) {
        totalWidth += measurePlainSegmentCached(
          text.slice(cursor, span.start),
          fontSize,
          weight,
          bold,
          bucket
        );
      }
      const mathScale = span.displayMode ? fontSize * 1.18 : fontSize * 1.06;
      const latexEm = estimateLatexSliceEm(text, span.bodyStart, span.bodyEnd, false);
      totalWidth += latexEm * mathScale;
      cursor = span.end;
    }
    if (cursor < text.length) {
      totalWidth += measurePlainSegmentCached(
        text.slice(cursor),
        fontSize,
        weight,
        bold,
        bucket
      );
    }
  }
  if (text.length <= MAX_CACHEABLE_TEXT_LENGTH) {
    writeLruNumber(bucket, text, totalWidth);
  }
  return totalWidth;
}
function isBreakableCjkOrSymbol(code) {
  return code >= 11904;
}
function layoutParagraphLines(paragraph, maxWidth, fontSize, weight, bold, bucket) {
  if (!paragraph) {
    return { lines: 1, maxLineWidth: 0 };
  }
  const fullWidth = measureMindMapTextWidth(paragraph, fontSize, weight);
  if (fullWidth <= maxWidth) {
    return { lines: 1, maxLineWidth: fullWidth };
  }
  const latexSpans = scanLatexSpans(paragraph);
  let spanIdx = 0;
  let lines = 1;
  let currentLineWidth = 0;
  let maxLineWidth = 0;
  const len = paragraph.length;
  let i = 0;
  const pushAtomWidth = (atomWidth, isTrailingSpace) => {
    if (atomWidth <= 0) return;
    if (currentLineWidth === 0) {
      if (atomWidth <= maxWidth) {
        currentLineWidth = atomWidth;
      } else {
        const fullChunks = Math.floor(atomWidth / maxWidth);
        const remainder = atomWidth - fullChunks * maxWidth;
        maxLineWidth = maxWidth;
        if (remainder > 1e-6) {
          lines += fullChunks;
          currentLineWidth = remainder;
        } else {
          lines += Math.max(0, fullChunks - 1);
          currentLineWidth = maxWidth;
        }
      }
      return;
    }
    if (currentLineWidth + atomWidth <= maxWidth) {
      currentLineWidth += atomWidth;
      return;
    }
    if (currentLineWidth > maxLineWidth) {
      maxLineWidth = currentLineWidth;
    }
    lines += 1;
    if (isTrailingSpace) {
      currentLineWidth = Math.min(atomWidth, maxWidth);
      return;
    }
    if (atomWidth <= maxWidth) {
      currentLineWidth = atomWidth;
    } else {
      const fullChunks = Math.floor(atomWidth / maxWidth);
      const remainder = atomWidth - fullChunks * maxWidth;
      maxLineWidth = maxWidth;
      if (remainder > 1e-6) {
        lines += fullChunks;
        currentLineWidth = remainder;
      } else {
        lines += Math.max(0, fullChunks - 1);
        currentLineWidth = maxWidth;
      }
    }
  };
  while (i < len) {
    if (latexSpans && spanIdx < latexSpans.length && i === latexSpans[spanIdx].start) {
      const span = latexSpans[spanIdx++];
      const mathScale = span.displayMode ? fontSize * 1.18 : fontSize * 1.06;
      const formulaWidth = estimateLatexSliceEm(paragraph, span.bodyStart, span.bodyEnd, false) * mathScale;
      pushAtomWidth(formulaWidth, false);
      i = span.end;
      continue;
    }
    const nextSpanStart = latexSpans && spanIdx < latexSpans.length ? latexSpans[spanIdx].start : len;
    const code = paragraph.charCodeAt(i);
    if (code === 32 || code === 9) {
      let end = i + 1;
      while (end < nextSpanStart) {
        const c = paragraph.charCodeAt(end);
        if (c === 32 || c === 9) end++;
        else break;
      }
      const spaceWidth = measurePlainSegmentCached(paragraph.slice(i, end), fontSize, weight, bold, bucket);
      pushAtomWidth(spaceWidth, true);
      i = end;
      continue;
    }
    if (code >= 55296 && code <= 56319) {
      let end = i + 1;
      if (end < nextSpanStart) {
        const low = paragraph.charCodeAt(end);
        if (low >= 56320 && low <= 57343) end++;
      }
      const charWidth = measurePlainSegmentCached(paragraph.slice(i, end), fontSize, weight, bold, bucket);
      pushAtomWidth(charWidth, false);
      i = end;
      continue;
    }
    if (isBreakableCjkOrSymbol(code)) {
      const charWidth = measurePlainSegmentCached(paragraph.slice(i, i + 1), fontSize, weight, bold, bucket);
      pushAtomWidth(charWidth, false);
      i += 1;
      continue;
    }
    let wordEnd = i + 1;
    while (wordEnd < nextSpanStart) {
      const c = paragraph.charCodeAt(wordEnd);
      if (c === 32 || c === 9 || isBreakableCjkOrSymbol(c) || c >= 55296 && c <= 56319) {
        break;
      }
      if (paragraph.charCodeAt(wordEnd - 1) === 45) {
        break;
      }
      wordEnd++;
    }
    const word = paragraph.slice(i, wordEnd);
    const wordWidth = measurePlainSegmentCached(word, fontSize, weight, bold, bucket);
    if (wordWidth <= maxWidth) {
      pushAtomWidth(wordWidth, false);
    } else {
      for (let k = i; k < wordEnd; k++) {
        const cw = measurePlainSegmentCached(paragraph.slice(k, k + 1), fontSize, weight, bold, bucket);
        pushAtomWidth(cw, false);
      }
    }
    i = wordEnd;
  }
  if (currentLineWidth > maxLineWidth) {
    maxLineWidth = currentLineWidth;
  }
  return {
    lines,
    maxLineWidth: Math.min(maxWidth, maxLineWidth)
  };
}
function measureMindMapWrappedLines(text, maxWidth, fontSize, fontWeight) {
  if (!text || !(fontSize > 0)) {
    return { lines: 0, maxLineWidth: 0 };
  }
  const safeMaxWidth = Math.max(1, maxWidth);
  const weight = normalizeFontWeight(fontWeight);
  const wrapKey = `${weight}|${fontSize}|${safeMaxWidth}`;
  const wrapBucket = getWrapBucket(wrapKey);
  if (text.length <= MAX_CACHEABLE_TEXT_LENGTH) {
    const hit = wrapBucket.get(text);
    if (hit !== void 0) {
      wrapBucket.delete(text);
      wrapBucket.set(text, hit);
      return hit;
    }
  }
  let result;
  if (text.indexOf("\n") === -1) {
    const singleWidth = measureMindMapTextWidth(text, fontSize, weight);
    if (singleWidth <= safeMaxWidth) {
      result = { lines: 1, maxLineWidth: singleWidth };
    } else {
      const widthBucket = getWidthBucket(`${weight}|${fontSize}`);
      result = layoutParagraphLines(text, safeMaxWidth, fontSize, weight, isBoldWeight(weight), widthBucket);
    }
  } else {
    const widthBucket = getWidthBucket(`${weight}|${fontSize}`);
    const bold = isBoldWeight(weight);
    const paragraphs = text.split("\n");
    let totalLines = 0;
    let widest = 0;
    for (let i = 0; i < paragraphs.length; i++) {
      const pMetrics = layoutParagraphLines(paragraphs[i], safeMaxWidth, fontSize, weight, bold, widthBucket);
      totalLines += pMetrics.lines;
      if (pMetrics.maxLineWidth > widest) {
        widest = pMetrics.maxLineWidth;
      }
    }
    result = { lines: totalLines, maxLineWidth: widest };
  }
  if (text.length <= MAX_CACHEABLE_TEXT_LENGTH) {
    if (wrapBucket.size >= MAX_WRAP_LRU_CAPACITY && !wrapBucket.has(text)) {
      const oldest = wrapBucket.keys().next().value;
      if (oldest !== void 0) wrapBucket.delete(oldest);
    }
    wrapBucket.set(text, result);
  }
  return result;
}

const tierAppliedConfigs = /* @__PURE__ */ new WeakSet();
function resolveSpacingTierMultipliers(tier) {
  if (tier === "compact") {
    return { h: 0.76, v: 0.72 };
  }
  if (tier === "spacious") {
    return { h: 1.32, v: 1.35 };
  }
  return { h: 1, v: 1 };
}
function applySpacingTierToConfig(config) {
  if (!config) {
    return config;
  }
  const targetTier = config.spacingTier ?? "default";
  const appliedTier = config._spacingTierApplied;
  if (appliedTier === targetTier) {
    return config;
  }
  if (!appliedTier && targetTier === "default") {
    return config;
  }
  if (!appliedTier && tierAppliedConfigs.has(config)) {
    return config;
  }
  const prevScale = appliedTier ? resolveSpacingTierMultipliers(appliedTier) : { h: 1, v: 1 };
  const nextScale = resolveSpacingTierMultipliers(targetTier);
  const ratioH = nextScale.h / prevScale.h;
  const ratioV = nextScale.v / prevScale.v;
  if (ratioH === 1 && ratioV === 1) {
    return config;
  }
  const sem = config;
  const scaled = {
    ...config,
    horizontalGap: Math.round(config.horizontalGap * ratioH * 1e3) / 1e3,
    verticalGap: Math.round(config.verticalGap * ratioV * 1e3) / 1e3,
    ...typeof sem.levelGap === "number" && Number.isFinite(sem.levelGap) ? { levelGap: Math.round(sem.levelGap * ratioH * 1e3) / 1e3 } : {},
    ...typeof sem.siblingGap === "number" && Number.isFinite(sem.siblingGap) ? { siblingGap: Math.round(sem.siblingGap * ratioV * 1e3) / 1e3 } : {},
    _spacingTierApplied: targetTier
  };
  tierAppliedConfigs.add(scaled);
  return scaled;
}
const MAX_HELPER_DEPTH = 500;
let defaultMetricsCache = null;
function defaultFontMetrics(isRoot) {
  if (!defaultMetricsCache) {
    defaultMetricsCache = {
      root: getThemeFontMetrics(null, true),
      branch: getThemeFontMetrics(null, false)
    };
  }
  return isRoot ? defaultMetricsCache.root : defaultMetricsCache.branch;
}
function normalizeLayoutRoot(root) {
  return Array.isArray(root.children) ? root : { ...root, children: [] };
}
function resolveNodeFontSize(node, isRoot) {
  const heading = node.style?.headingLevel;
  if (heading === "h1") return 22;
  if (heading === "h2") return 18;
  if (heading === "h3") return 16;
  return node.style?.fontSize || defaultFontMetrics(isRoot).fontSize;
}
function resolveNodeFontWeight(node, isRoot) {
  if (node.style?.fontWeight === "bold") return "700";
  if (node.style?.fontWeight === "normal") return "400";
  return defaultFontMetrics(isRoot).fontWeight || (isRoot ? "600" : "500");
}
function resolveNodeHPadding(isRoot) {
  return defaultFontMetrics(isRoot).paddingX + (isRoot ? ROOT_TEXT_RENDER_ALLOWANCE : NODE_DECORATION_ALLOWANCE);
}
const MAX_PER_NODE_SIZE_VARIANTS = 4;
const intrinsicNodeSizeCache = /* @__PURE__ */ new WeakMap();
let cachedSizeKeyConfig = null;
let cachedRootPrefix = "";
let cachedBranchPrefix = "";
let hotIntrinsicNode = null;
let hotIntrinsicKey = "";
let hotIntrinsicEntry = null;
function resolveStaticSizeKey(node, config, isRoot) {
  if (config !== cachedSizeKeyConfig) {
    cachedSizeKeyConfig = config;
    cachedRootPrefix = `1|${config.nodeMinWidth}|${config.nodeMaxWidth}|${config.rootNodeHeight}`;
    cachedBranchPrefix = `0|${config.nodeMinWidth}|${config.nodeMaxWidth}|${config.nodeHeight}`;
  }
  const prefix = isRoot ? cachedRootPrefix : cachedBranchPrefix;
  if (node.text) {
    return prefix;
  }
  return config.unnamedNodeLabel ? `${prefix}|${config.unnamedNodeLabel}` : prefix;
}
function matchesIntrinsicNodeState(entry, node, refsLen, styleFontSize, styleFontWeight, headingLevel) {
  return entry.textRef === node.text && entry.noteRef === node.note && entry.refsLen === refsLen && entry.fontSize === styleFontSize && entry.fontWeight === styleFontWeight && entry.headingLevel === headingLevel;
}
function getIntrinsicNodeSize(node, config, isRoot) {
  const sizeKey = resolveStaticSizeKey(node, config, isRoot);
  const refsLen = node.refs ? node.refs.length : 0;
  const styleFontSize = node.style?.fontSize;
  const styleFontWeight = node.style?.fontWeight;
  const headingLevel = node.style?.headingLevel;
  if (node === hotIntrinsicNode && sizeKey === hotIntrinsicKey && hotIntrinsicEntry !== null && matchesIntrinsicNodeState(hotIntrinsicEntry, node, refsLen, styleFontSize, styleFontWeight, headingLevel)) {
    return hotIntrinsicEntry;
  }
  const primary = intrinsicNodeSizeCache.get(node);
  if (primary) {
    if (primary.sizeKey === sizeKey && matchesIntrinsicNodeState(primary, node, refsLen, styleFontSize, styleFontWeight, headingLevel)) {
      hotIntrinsicNode = node;
      hotIntrinsicKey = sizeKey;
      hotIntrinsicEntry = primary;
      return primary;
    }
    const alt = primary.overflow?.get(sizeKey);
    if (alt !== void 0 && matchesIntrinsicNodeState(alt, node, refsLen, styleFontSize, styleFontWeight, headingLevel)) {
      hotIntrinsicNode = node;
      hotIntrinsicKey = sizeKey;
      hotIntrinsicEntry = alt;
      return alt;
    }
  }
  const baseHeight = isRoot ? config.rootNodeHeight : config.nodeHeight;
  const unnamedFallback = node.text ? "" : config.unnamedNodeLabel || "";
  const fontSize = resolveNodeFontSize(node, isRoot);
  const fontWeight = resolveNodeFontWeight(node, isRoot);
  const rawText = node.text || unnamedFallback;
  const textWidth = measureMindMapTextWidth(rawText, fontSize, fontWeight);
  const padding = resolveNodeHPadding(isRoot);
  const rawWidth = textWidth + padding;
  const finalWidth = node.note ? Math.max(rawWidth, 100) : rawWidth;
  const width = Math.max(config.nodeMinWidth, Math.min(finalWidth, config.nodeMaxWidth));
  const textLineHeight = Math.ceil(fontSize * MM_NODE_LINE_HEIGHT_RATIO);
  const contentWidth = Math.max(1, width - padding);
  const textLines = rawText.length === 0 ? 1 : rawText.indexOf("\n") === -1 && rawWidth <= config.nodeMaxWidth ? 1 : Math.max(1, measureMindMapWrappedLines(rawText, contentWidth + 0.5, fontSize, fontWeight).lines);
  let height = baseHeight + (textLines - 1) * textLineHeight;
  if (node.note) {
    const noteContentWidth = Math.max(1, width - 16);
    const noteLines = Math.max(
      1,
      measureMindMapWrappedLines(node.note, noteContentWidth + 0.5, NOTE_FONT_SIZE, "400").lines
    );
    const noteLineHeight = Math.ceil(NOTE_FONT_SIZE * NOTE_LINE_HEIGHT_RATIO);
    height += noteLines * noteLineHeight + 4;
  }
  if (refsLen > 0) {
    height += refsLen * 24 + 4;
  }
  const entry = {
    sizeKey,
    width,
    height,
    textRef: node.text,
    noteRef: node.note,
    refsLen,
    fontSize: styleFontSize,
    fontWeight: styleFontWeight,
    headingLevel
  };
  if (!primary) {
    intrinsicNodeSizeCache.set(node, entry);
  } else if (primary.sizeKey === sizeKey) {
    entry.overflow = primary.overflow;
    intrinsicNodeSizeCache.set(node, entry);
  } else {
    let overflow = primary.overflow;
    if (!overflow) {
      overflow = /* @__PURE__ */ new Map();
      primary.overflow = overflow;
    } else if (overflow.size >= MAX_PER_NODE_SIZE_VARIANTS) {
      overflow.clear();
    }
    overflow.set(sizeKey, entry);
  }
  hotIntrinsicNode = node;
  hotIntrinsicKey = sizeKey;
  hotIntrinsicEntry = entry;
  return entry;
}
function calculateNodeWidth(node, config = DEFAULT_LAYOUT_CONFIG, isRoot = false) {
  const macroWidth = config.macroNodeWidths?.[node.id];
  if (typeof macroWidth === "number" && Number.isFinite(macroWidth) && macroWidth > 0) {
    return macroWidth;
  }
  const effectiveIsRoot = isRoot && !config.subRootAsBranch;
  return getIntrinsicNodeSize(node, config, effectiveIsRoot).width;
}
function calculateNodeHeight(node, isRoot, config = DEFAULT_LAYOUT_CONFIG) {
  const measuredHeight = config.measuredNodeHeights?.[node.id];
  if (typeof measuredHeight === "number" && Number.isFinite(measuredHeight) && measuredHeight > 0) {
    return measuredHeight;
  }
  const effectiveIsRoot = isRoot && !config.subRootAsBranch;
  return getIntrinsicNodeSize(node, config, effectiveIsRoot).height;
}
const MAX_METRIC_CACHE_SLOTS = 8;
const subtreeHeightCacheSlots = /* @__PURE__ */ new Map();
const subtreeWidthCacheSlots = /* @__PURE__ */ new Map();
function resolveDepthScalingKey(config) {
  const raw = config.depthGapScaling;
  if (raw === false) return "off";
  if (!raw) return "def";
  const ratio = Number.isFinite(raw.ratio) && raw.ratio > 0 && raw.ratio <= 1 ? raw.ratio : DEFAULT_DEPTH_GAP_SCALING.ratio;
  const min = Number.isFinite(raw.min) && raw.min > 0 && raw.min <= 1 ? raw.min : DEFAULT_DEPTH_GAP_SCALING.min;
  return `${ratio}:${min}`;
}
function hasAnyRecordEntries(record) {
  if (!record) return false;
  for (const _ in record) {
    return true;
  }
  return false;
}
function getSubtreeHeightCacheMap(config, baseSiblingGap) {
  const macroWidths = config.macroNodeWidths;
  if (hasAnyRecordEntries(macroWidths)) {
    return /* @__PURE__ */ new WeakMap();
  }
  const tierKey = config.spacingTier ?? "default";
  const metricKey = `${tierKey}|${config.nodeMinWidth}|${config.nodeMaxWidth}|${config.nodeHeight}|${config.rootNodeHeight}|${config.unnamedNodeLabel ?? ""}|${baseSiblingGap}|${resolveDepthScalingKey(config)}`;
  let slot = subtreeHeightCacheSlots.get(metricKey);
  if (slot) {
    subtreeHeightCacheSlots.delete(metricKey);
    subtreeHeightCacheSlots.set(metricKey, slot);
  } else {
    if (subtreeHeightCacheSlots.size >= MAX_METRIC_CACHE_SLOTS) {
      const oldestKey = subtreeHeightCacheSlots.keys().next().value;
      if (oldestKey !== void 0) {
        subtreeHeightCacheSlots.delete(oldestKey);
      }
    }
    slot = {
      unmeasuredMap: /* @__PURE__ */ new WeakMap(),
      heightsRef: null,
      measuredMap: /* @__PURE__ */ new WeakMap()
    };
    subtreeHeightCacheSlots.set(metricKey, slot);
  }
  const heights = config.measuredNodeHeights;
  if (!hasAnyRecordEntries(heights)) {
    return slot.unmeasuredMap;
  }
  if (slot.heightsRef !== heights) {
    slot.heightsRef = heights;
    slot.measuredMap = /* @__PURE__ */ new WeakMap();
  }
  return slot.measuredMap;
}
function getSubtreeWidthCacheMap(config, baseSiblingGap) {
  const macroWidths = config.macroNodeWidths;
  if (hasAnyRecordEntries(macroWidths)) {
    return /* @__PURE__ */ new WeakMap();
  }
  const tierKey = config.spacingTier ?? "default";
  const metricKey = `${tierKey}|${config.nodeMinWidth}|${config.nodeMaxWidth}|${config.unnamedNodeLabel ?? ""}|${baseSiblingGap}|${resolveDepthScalingKey(config)}`;
  let map = subtreeWidthCacheSlots.get(metricKey);
  if (map) {
    subtreeWidthCacheSlots.delete(metricKey);
    subtreeWidthCacheSlots.set(metricKey, map);
    return map;
  }
  if (subtreeWidthCacheSlots.size >= MAX_METRIC_CACHE_SLOTS) {
    const oldestKey = subtreeWidthCacheSlots.keys().next().value;
    if (oldestKey !== void 0) {
      subtreeWidthCacheSlots.delete(oldestKey);
    }
  }
  map = /* @__PURE__ */ new WeakMap();
  subtreeWidthCacheSlots.set(metricKey, map);
  return map;
}
function computeSubtreeHeightCached(node, config, isRoot, depth, baseSiblingGap, cacheMap) {
  if (depth > MAX_HELPER_DEPTH) {
    console.warn(`[helpers] calculateSubtreeHeight depth exceeds limit (${MAX_HELPER_DEPTH})`);
    return config.nodeHeight;
  }
  const children = node.children;
  const childrenLen = children ? children.length : 0;
  const isCollapsed = !!node.collapsed;
  if (!isRoot) {
    const cached = cacheMap.get(node);
    if (cached !== void 0 && cached.depth === depth && cached.childrenLen === childrenLen && cached.collapsed === isCollapsed) {
      return cached.value;
    }
  }
  const nodeHeight = calculateNodeHeight(node, isRoot, config);
  let result;
  if (isCollapsed || !children || childrenLen === 0) {
    result = nodeHeight;
  } else {
    const siblingGap = baseSiblingGap * depthGapScale(config, depth);
    let totalHeight = 0;
    for (let i = 0; i < childrenLen; i++) {
      totalHeight += computeSubtreeHeightCached(
        children[i],
        config,
        false,
        depth + 1,
        baseSiblingGap,
        cacheMap
      );
      if (i < childrenLen - 1) {
        totalHeight += siblingGap;
      }
    }
    result = Math.max(nodeHeight, totalHeight);
  }
  if (!isRoot) {
    cacheMap.set(node, { depth, value: result, childrenLen, collapsed: isCollapsed });
  }
  return result;
}
function calculateSubtreeHeight(node, config = DEFAULT_LAYOUT_CONFIG, isRoot = false, depth = 0, baseSiblingGap) {
  const effectiveConfig = applySpacingTierToConfig(config);
  const resolvedSiblingGap = baseSiblingGap ?? effectiveConfig.verticalGap;
  const cacheMap = getSubtreeHeightCacheMap(effectiveConfig, resolvedSiblingGap);
  return computeSubtreeHeightCached(node, effectiveConfig, isRoot, depth, resolvedSiblingGap, cacheMap);
}
function computeSubtreeWidthCached(node, config, isRoot, depth, baseSiblingGap, cacheMap) {
  if (depth > MAX_HELPER_DEPTH) {
    console.warn(`[helpers] calculateSubtreeWidth depth exceeds limit (${MAX_HELPER_DEPTH})`);
    return calculateNodeWidth(node, config, isRoot);
  }
  const children = node.children;
  const childrenLen = children ? children.length : 0;
  const isCollapsed = !!node.collapsed;
  if (!isRoot) {
    const cached = cacheMap.get(node);
    if (cached !== void 0 && cached.depth === depth && cached.childrenLen === childrenLen && cached.collapsed === isCollapsed) {
      return cached.value;
    }
  }
  const nodeWidth = calculateNodeWidth(node, config, isRoot);
  let result;
  if (isCollapsed || !children || childrenLen === 0) {
    result = nodeWidth;
  } else {
    const siblingGap = baseSiblingGap * depthGapScale(config, depth);
    let childrenWidth = 0;
    for (let i = 0; i < childrenLen; i++) {
      childrenWidth += computeSubtreeWidthCached(
        children[i],
        config,
        false,
        depth + 1,
        baseSiblingGap,
        cacheMap
      );
      if (i > 0) {
        childrenWidth += siblingGap;
      }
    }
    result = Math.max(nodeWidth, childrenWidth);
  }
  if (!isRoot) {
    cacheMap.set(node, { depth, value: result, childrenLen, collapsed: isCollapsed });
  }
  return result;
}
function calculateSubtreeWidth(node, config = DEFAULT_LAYOUT_CONFIG, isRoot = false, depth = 0, baseSiblingGap) {
  const effectiveConfig = applySpacingTierToConfig(config);
  const resolvedSiblingGap = baseSiblingGap ?? getSiblingGap(effectiveConfig);
  const cacheMap = getSubtreeWidthCacheMap(effectiveConfig, resolvedSiblingGap);
  return computeSubtreeWidthCached(node, effectiveConfig, isRoot, depth, resolvedSiblingGap, cacheMap);
}
function calculatePlacedNodesBounds(nodes) {
  const len = nodes.length;
  if (len === 0) {
    return { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0 };
  }
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < len; i++) {
    const node = nodes[i];
    const x = node.position.x;
    const y = node.position.y;
    const width = node.width || 100;
    const height = node.height || 36;
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x + width > maxX) maxX = x + width;
    if (y + height > maxY) maxY = y + height;
  }
  return {
    minX,
    minY,
    maxX,
    maxY,
    width: maxX - minX,
    height: maxY - minY
  };
}
function getNodeBounds(node, layoutNode, config, isRoot) {
  const width = calculateNodeWidth(node, config, isRoot);
  const height = calculateNodeHeight(node, isRoot, config);
  const x = layoutNode?.position.x ?? 0;
  const y = layoutNode?.position.y ?? 0;
  return {
    minX: x,
    maxX: x + width,
    minY: y,
    maxY: y + height
  };
}
function mergeBounds(a, b) {
  return {
    minX: Math.min(a.minX, b.minX),
    maxX: Math.max(a.maxX, b.maxX),
    minY: Math.min(a.minY, b.minY),
    maxY: Math.max(a.maxY, b.maxY)
  };
}
function shiftBounds(bounds, deltaX, deltaY) {
  return {
    minX: bounds.minX + deltaX,
    maxX: bounds.maxX + deltaX,
    minY: bounds.minY + deltaY,
    maxY: bounds.maxY + deltaY
  };
}
function applyDeferredSubtreeShifts(node, nodesById, deltaXByNodeId, deltaYByNodeId, inheritedX, inheritedY, depth) {
  if (depth > MAX_HELPER_DEPTH) {
    return;
  }
  const layoutNode = nodesById.get(node.id);
  if (!layoutNode) {
    return;
  }
  const accX = inheritedX + (deltaXByNodeId ? deltaXByNodeId.get(node.id) ?? 0 : 0);
  const accY = inheritedY + (deltaYByNodeId ? deltaYByNodeId.get(node.id) ?? 0 : 0);
  if (accX !== 0 || accY !== 0) {
    layoutNode.position.x += accX;
    layoutNode.position.y += accY;
  }
  if (node.collapsed || !node.children || node.children.length === 0) {
    return;
  }
  for (let i = 0; i < node.children.length; i++) {
    applyDeferredSubtreeShifts(
      node.children[i],
      nodesById,
      deltaXByNodeId,
      deltaYByNodeId,
      accX,
      accY,
      depth + 1
    );
  }
}
function resolveSubtreeOverlaps(node, nodesById, config, isRoot = false, depth = 0, siblingGap = config.verticalGap) {
  const deltaYByNodeId = /* @__PURE__ */ new Map();
  const resolveBottomUp = (current, currentIsRoot, currentDepth) => {
    const layoutNode = nodesById.get(current.id);
    const nodeBounds = getNodeBounds(current, layoutNode, config, currentIsRoot);
    if (currentDepth > MAX_HELPER_DEPTH) {
      console.warn(`[helpers] resolveSubtreeOverlaps depth exceeds limit (${MAX_HELPER_DEPTH})`);
      return nodeBounds;
    }
    if (currentDepth === MAX_HELPER_DEPTH || current.collapsed || !current.children || current.children.length === 0) {
      return nodeBounds;
    }
    const parentCenterX = (nodeBounds.minX + nodeBounds.maxX) / 2;
    const leftChildren = [];
    const rightChildren = [];
    const overlapChildren = [];
    const allPlacedChildren = [];
    for (let i = 0; i < current.children.length; i++) {
      const child = current.children[i];
      if (!nodesById.has(child.id)) continue;
      const item = {
        node: child,
        bounds: resolveBottomUp(child, false, currentDepth + 1)
      };
      allPlacedChildren.push(item);
      if (item.bounds.maxX <= parentCenterX) {
        leftChildren.push(item);
      } else if (item.bounds.minX >= parentCenterX) {
        rightChildren.push(item);
      } else {
        overlapChildren.push(item);
      }
    }
    if (allPlacedChildren.length === 0) {
      return nodeBounds;
    }
    const gapAtDepth = siblingGap * depthGapScale(config, currentDepth);
    const applySeparation = (items) => {
      let prev = null;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (prev && item.bounds.minY < prev.maxY + gapAtDepth) {
          const delta = prev.maxY + gapAtDepth - item.bounds.minY;
          deltaYByNodeId.set(item.node.id, (deltaYByNodeId.get(item.node.id) ?? 0) + delta);
          item.bounds = shiftBounds(item.bounds, 0, delta);
        }
        prev = item.bounds;
      }
    };
    applySeparation(leftChildren);
    applySeparation(rightChildren);
    applySeparation(overlapChildren);
    let combined = nodeBounds;
    for (let i = 0; i < allPlacedChildren.length; i++) {
      combined = mergeBounds(combined, allPlacedChildren[i].bounds);
    }
    return combined;
  };
  const bounds = resolveBottomUp(node, isRoot, depth);
  if (deltaYByNodeId.size > 0) {
    applyDeferredSubtreeShifts(node, nodesById, null, deltaYByNodeId, 0, 0, depth);
  }
  return bounds;
}
function rebalanceProtrudingSubtreesY(rootNode, nodesById, config, isRoot, siblingGap) {
  const deltaYByNodeId = /* @__PURE__ */ new Map();
  const walk = (current, currentIsRoot, currentDepth) => {
    const layoutNode = nodesById.get(current.id);
    let nodeBounds = getNodeBounds(current, layoutNode, config, currentIsRoot);
    if (currentDepth >= MAX_HELPER_DEPTH || current.collapsed || !current.children || current.children.length === 0) {
      return nodeBounds;
    }
    const parentCenterX = (nodeBounds.minX + nodeBounds.maxX) / 2;
    const leftChildren = [];
    const rightChildren = [];
    const overlapChildren = [];
    const allPlacedChildren = [];
    for (let i = 0; i < current.children.length; i++) {
      const child = current.children[i];
      if (!nodesById.has(child.id)) continue;
      const item = {
        node: child,
        bounds: walk(child, false, currentDepth + 1)
      };
      allPlacedChildren.push(item);
      if (item.bounds.maxX <= parentCenterX) {
        leftChildren.push(item);
      } else if (item.bounds.minX >= parentCenterX) {
        rightChildren.push(item);
      } else {
        overlapChildren.push(item);
      }
    }
    if (allPlacedChildren.length === 0) {
      return nodeBounds;
    }
    const gapAtDepth = siblingGap * depthGapScale(config, currentDepth);
    const applySeparation = (items) => {
      let prev = null;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (prev && item.bounds.minY < prev.maxY + gapAtDepth - 0.5) {
          const delta = prev.maxY + gapAtDepth - item.bounds.minY;
          deltaYByNodeId.set(item.node.id, (deltaYByNodeId.get(item.node.id) ?? 0) + delta);
          item.bounds = shiftBounds(item.bounds, 0, delta);
        }
        prev = item.bounds;
      }
    };
    applySeparation(leftChildren);
    applySeparation(rightChildren);
    applySeparation(overlapChildren);
    if (layoutNode) {
      const firstItem = allPlacedChildren[0];
      const lastItem = allPlacedChildren[allPlacedChildren.length - 1];
      const firstLayout = nodesById.get(firstItem.node.id);
      const lastLayout = nodesById.get(lastItem.node.id);
      const firstShift = deltaYByNodeId.get(firstItem.node.id) ?? 0;
      const lastShift = deltaYByNodeId.get(lastItem.node.id) ?? 0;
      const parentHeight = calculateNodeHeight(current, currentIsRoot, config);
      const lastChildHeight = calculateNodeHeight(lastItem.node, false, config);
      const firstChildY = firstLayout.position.y + firstShift;
      const lastChildBottom = lastLayout.position.y + lastShift + lastChildHeight;
      const newY = (firstChildY + lastChildBottom) / 2 - parentHeight / 2;
      layoutNode.position.y = newY;
      nodeBounds = {
        ...nodeBounds,
        minY: newY,
        maxY: newY + parentHeight
      };
    }
    let combined = nodeBounds;
    for (let i = 0; i < allPlacedChildren.length; i++) {
      combined = mergeBounds(combined, allPlacedChildren[i].bounds);
    }
    return combined;
  };
  walk(rootNode, isRoot, 0);
  if (deltaYByNodeId.size > 0) {
    applyDeferredSubtreeShifts(rootNode, nodesById, null, deltaYByNodeId, 0, 0, 0);
  }
}
function recenterParents(node, nodesById, config, isRoot = false, depth = 0) {
  let hasProtrudingParent = false;
  const recenterInner = (current, currentIsRoot, currentDepth) => {
    if (currentDepth > MAX_HELPER_DEPTH) return;
    if (current.collapsed || !current.children || current.children.length === 0) return;
    for (let i = 0; i < current.children.length; i++) {
      recenterInner(current.children[i], false, currentDepth + 1);
    }
    const parentNode = nodesById.get(current.id);
    if (!parentNode) return;
    let firstLayout;
    let lastLayout;
    let lastChildModel;
    for (let i = 0; i < current.children.length; i++) {
      const childModel = current.children[i];
      const childLayout = nodesById.get(childModel.id);
      if (!childLayout) continue;
      if (!firstLayout) firstLayout = childLayout;
      lastLayout = childLayout;
      lastChildModel = childModel;
    }
    if (!firstLayout || !lastLayout || !lastChildModel) return;
    const parentHeight = calculateNodeHeight(current, currentIsRoot, config);
    const firstChildY = firstLayout.position.y;
    const lastChildHeight = calculateNodeHeight(lastChildModel, false, config);
    const lastChildBottom = lastLayout.position.y + lastChildHeight;
    const childrenMidY = (firstChildY + lastChildBottom) / 2;
    const newY = childrenMidY - parentHeight / 2;
    if (!currentIsRoot && (newY < firstChildY - 0.5 || newY + parentHeight > lastChildBottom + 0.5)) {
      hasProtrudingParent = true;
    }
    parentNode.position.y = newY;
  };
  recenterInner(node, isRoot, depth);
  if (depth === 0 && hasProtrudingParent) {
    rebalanceProtrudingSubtreesY(node, nodesById, config, isRoot, getSiblingGap(config));
  }
}
function resolveSubtreeOverlapsX(node, nodesById, config, siblingGap, isRoot = false, depth = 0) {
  const deltaXByNodeId = /* @__PURE__ */ new Map();
  const resolveBottomUpX = (current, currentIsRoot, currentDepth) => {
    const layoutNode = nodesById.get(current.id);
    const nodeBounds = getNodeBounds(current, layoutNode, config, currentIsRoot);
    if (currentDepth > MAX_HELPER_DEPTH) {
      console.warn(`[helpers] resolveSubtreeOverlapsX depth exceeds limit (${MAX_HELPER_DEPTH})`);
      return nodeBounds;
    }
    if (currentDepth === MAX_HELPER_DEPTH || current.collapsed || !current.children || current.children.length === 0) {
      return nodeBounds;
    }
    const childrenWithBounds = [];
    for (let i = 0; i < current.children.length; i++) {
      const child = current.children[i];
      if (!nodesById.has(child.id)) continue;
      childrenWithBounds.push({
        node: child,
        bounds: resolveBottomUpX(child, false, currentDepth + 1)
      });
    }
    if (childrenWithBounds.length === 0) {
      return nodeBounds;
    }
    const gapAtDepth = siblingGap * depthGapScale(config, currentDepth);
    let prev = null;
    for (let i = 0; i < childrenWithBounds.length; i++) {
      const item = childrenWithBounds[i];
      if (prev && item.bounds.minX < prev.maxX + gapAtDepth) {
        const delta = prev.maxX + gapAtDepth - item.bounds.minX;
        deltaXByNodeId.set(item.node.id, (deltaXByNodeId.get(item.node.id) ?? 0) + delta);
        item.bounds = shiftBounds(item.bounds, delta, 0);
      }
      prev = item.bounds;
    }
    let combined = nodeBounds;
    for (let i = 0; i < childrenWithBounds.length; i++) {
      combined = mergeBounds(combined, childrenWithBounds[i].bounds);
    }
    return combined;
  };
  const bounds = resolveBottomUpX(node, isRoot, depth);
  if (deltaXByNodeId.size > 0) {
    applyDeferredSubtreeShifts(node, nodesById, deltaXByNodeId, null, 0, 0, depth);
  }
  return bounds;
}
function rebalanceProtrudingSubtreesX(rootNode, nodesById, config, isRoot, siblingGap) {
  const deltaXByNodeId = /* @__PURE__ */ new Map();
  const walk = (current, currentIsRoot, currentDepth) => {
    const layoutNode = nodesById.get(current.id);
    let nodeBounds = getNodeBounds(current, layoutNode, config, currentIsRoot);
    if (currentDepth >= MAX_HELPER_DEPTH || current.collapsed || !current.children || current.children.length === 0) {
      return nodeBounds;
    }
    const childrenWithBounds = [];
    for (let i = 0; i < current.children.length; i++) {
      const child = current.children[i];
      if (!nodesById.has(child.id)) continue;
      childrenWithBounds.push({
        node: child,
        bounds: walk(child, false, currentDepth + 1)
      });
    }
    if (childrenWithBounds.length === 0) {
      return nodeBounds;
    }
    const gapAtDepth = siblingGap * depthGapScale(config, currentDepth);
    let prev = null;
    for (let i = 0; i < childrenWithBounds.length; i++) {
      const item = childrenWithBounds[i];
      if (prev && item.bounds.minX < prev.maxX + gapAtDepth - 0.5) {
        const delta = prev.maxX + gapAtDepth - item.bounds.minX;
        deltaXByNodeId.set(item.node.id, (deltaXByNodeId.get(item.node.id) ?? 0) + delta);
        item.bounds = shiftBounds(item.bounds, delta, 0);
      }
      prev = item.bounds;
    }
    if (layoutNode) {
      const firstItem = childrenWithBounds[0];
      const lastItem = childrenWithBounds[childrenWithBounds.length - 1];
      const firstLayout = nodesById.get(firstItem.node.id);
      const lastLayout = nodesById.get(lastItem.node.id);
      const firstShift = deltaXByNodeId.get(firstItem.node.id) ?? 0;
      const lastShift = deltaXByNodeId.get(lastItem.node.id) ?? 0;
      const parentWidth = calculateNodeWidth(current, config, currentIsRoot);
      const lastChildWidth = calculateNodeWidth(lastItem.node, config, false);
      const firstChildX = firstLayout.position.x + firstShift;
      const lastChildRight = lastLayout.position.x + lastShift + lastChildWidth;
      const newX = (firstChildX + lastChildRight) / 2 - parentWidth / 2;
      layoutNode.position.x = newX;
      nodeBounds = {
        ...nodeBounds,
        minX: newX,
        maxX: newX + parentWidth
      };
    }
    let combined = nodeBounds;
    for (let i = 0; i < childrenWithBounds.length; i++) {
      combined = mergeBounds(combined, childrenWithBounds[i].bounds);
    }
    return combined;
  };
  walk(rootNode, isRoot, 0);
  if (deltaXByNodeId.size > 0) {
    applyDeferredSubtreeShifts(rootNode, nodesById, deltaXByNodeId, null, 0, 0, 0);
  }
}
function recenterParentsX(node, nodesById, config, isRoot = false, depth = 0) {
  let hasProtrudingParent = false;
  const recenterInner = (current, currentIsRoot, currentDepth) => {
    if (currentDepth > MAX_HELPER_DEPTH) return;
    if (current.collapsed || !current.children || current.children.length === 0) return;
    for (let i = 0; i < current.children.length; i++) {
      recenterInner(current.children[i], false, currentDepth + 1);
    }
    const parentNode = nodesById.get(current.id);
    if (!parentNode) return;
    let firstLayout;
    let lastLayout;
    let lastChildModel;
    for (let i = 0; i < current.children.length; i++) {
      const childModel = current.children[i];
      const childLayout = nodesById.get(childModel.id);
      if (!childLayout) continue;
      if (!firstLayout) firstLayout = childLayout;
      lastLayout = childLayout;
      lastChildModel = childModel;
    }
    if (!firstLayout || !lastLayout || !lastChildModel) return;
    const parentWidth = calculateNodeWidth(current, config, currentIsRoot);
    const firstChildX = firstLayout.position.x;
    const lastChildWidth = calculateNodeWidth(lastChildModel, config, false);
    const lastChildRight = lastLayout.position.x + lastChildWidth;
    const childrenMidX = (firstChildX + lastChildRight) / 2;
    const newX = childrenMidX - parentWidth / 2;
    if (!currentIsRoot && (newX < firstChildX - 0.5 || newX + parentWidth > lastChildRight + 0.5)) {
      hasProtrudingParent = true;
    }
    parentNode.position.x = newX;
  };
  recenterInner(node, isRoot, depth);
  if (depth === 0 && hasProtrudingParent) {
    rebalanceProtrudingSubtreesX(node, nodesById, config, isRoot, getSiblingGap(config));
  }
}

const MAX_TREE_DEPTH = 500;
const subtreeStatsCache = /* @__PURE__ */ new WeakMap();
const truncatedCountCache = /* @__PURE__ */ new WeakMap();
const nonTreeCountCache = /* @__PURE__ */ new WeakMap();
function subtreeStats(root) {
  const cached = subtreeStatsCache.get(root);
  if (cached) return cached;
  const order = [];
  const seen = /* @__PURE__ */ new Set();
  const pending = [root];
  while (pending.length > 0) {
    const node = pending.pop();
    if (seen.has(node)) return void 0;
    seen.add(node);
    order.push(node);
    for (const child of node.children ?? []) {
      if (!subtreeStatsCache.has(child)) pending.push(child);
    }
  }
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    let count = 0;
    let height = 0;
    let leaves = 0;
    for (const child of node.children ?? []) {
      const stats = subtreeStatsCache.get(child);
      count += 1 + stats.count;
      leaves += stats.leaves;
      height = Math.max(height, 1 + stats.height);
    }
    subtreeStatsCache.set(node, { count, height, leaves: leaves || 1 });
  }
  return subtreeStatsCache.get(root);
}
function countWithin(node, levels) {
  if (levels <= 0) return 0;
  const children = node.children;
  if (!children || children.length === 0) return 0;
  let byLevel = nonTreeCountCache.get(node);
  if (byLevel) {
    const cached = byLevel.get(levels);
    if (cached !== void 0) return cached;
  } else {
    byLevel = /* @__PURE__ */ new Map();
    nonTreeCountCache.set(node, byLevel);
  }
  let sum = 0;
  for (const child of children) {
    sum += 1 + countWithin(child, levels - 1);
  }
  byLevel.set(levels, sum);
  return sum;
}
function cacheTruncatedCounts(root, levels) {
  const excluded = /* @__PURE__ */ new Map();
  const path = [];
  const pending = [{ node: root, depth: 0 }];
  while (pending.length > 0) {
    const { node, depth } = pending.pop();
    path.length = depth;
    path.push(node);
    if (depth > levels) {
      const ancestor = path[depth - levels - 1];
      excluded.set(ancestor, (excluded.get(ancestor) ?? 0) + 1 + subtreeStatsCache.get(node).count);
    }
    for (const child of node.children ?? []) pending.push({ node: child, depth: depth + 1 });
  }
  for (const [node, excess] of excluded) {
    const count = subtreeStatsCache.get(node).count - excess;
    const nodeCache = truncatedCountCache.get(node);
    if (nodeCache) nodeCache.set(levels, count);
    else truncatedCountCache.set(node, /* @__PURE__ */ new Map([[levels, count]]));
  }
}
function countAllDescendants(node, depth = 0) {
  if (!node.children || depth > MAX_TREE_DEPTH) return 0;
  const levels = MAX_TREE_DEPTH - depth + 1;
  const stats = subtreeStats(node);
  if (!stats) return countWithin(node, levels);
  if (stats.height <= levels) return stats.count;
  const cached = truncatedCountCache.get(node)?.get(levels);
  if (cached !== void 0) return cached;
  cacheTruncatedCounts(node, levels);
  return truncatedCountCache.get(node).get(levels);
}
function isTreeDepthExceeded(root) {
  const stats = subtreeStats(root);
  return stats ? stats.height > MAX_TREE_DEPTH : true;
}
function countSubtreeLeaves(node) {
  return subtreeStats(node)?.leaves ?? 1;
}

const MAX_COMPACT_DEPTH = 500;
const SPLICE_ARG_LIMIT = 4096;
function isCompactionEnabled(config) {
  return config.compactSiblings !== false;
}
function nodeBox(node, layoutNode, config, isRoot) {
  const width = layoutNode && typeof layoutNode.width === "number" && layoutNode.width > 0 ? layoutNode.width : calculateNodeWidth(node, config, isRoot);
  const height = layoutNode && typeof layoutNode.height === "number" && layoutNode.height > 0 ? layoutNode.height : calculateNodeHeight(node, isRoot, config);
  const x = layoutNode?.position.x ?? 0;
  const y = layoutNode?.position.y ?? 0;
  return { minX: x, maxX: x + width, minY: y, maxY: y + height };
}
function pushSpan(out, minX, maxX, y) {
  if (maxX <= minX) return;
  const last = out[out.length - 1];
  if (last && last.maxX === minX && last.y === y) {
    last.maxX = maxX;
  } else {
    out.push({ minX, maxX, y });
  }
}
function findFirstSpanEndingAfter(spans, x) {
  let lo = 0;
  let hi = spans.length;
  while (lo < hi) {
    const mid = lo + hi >>> 1;
    if (spans[mid].maxX <= x) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  return lo;
}
function findFirstSpanStartingAtOrAfter(spans, x) {
  let lo = 0;
  let hi = spans.length;
  while (lo < hi) {
    const mid = lo + hi >>> 1;
    if (spans[mid].minX < x) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  return lo;
}
function mergeContoursSlice(a, aFrom, aTo, offsetA, b, offsetB, pickMax) {
  const out = [];
  let i = aFrom;
  let j = 0;
  let cursor = -Infinity;
  while (i < aTo && j < b.length) {
    const sa = a[i];
    const sb = b[j];
    const aStart = sa.minX > cursor ? sa.minX : cursor;
    const bStart = sb.minX > cursor ? sb.minX : cursor;
    if (sa.maxX <= bStart) {
      pushSpan(out, aStart, sa.maxX, sa.y + offsetA);
      cursor = sa.maxX;
      i++;
    } else if (sb.maxX <= aStart) {
      pushSpan(out, bStart, sb.maxX, sb.y + offsetB);
      cursor = sb.maxX;
      j++;
    } else {
      if (aStart < bStart) {
        pushSpan(out, aStart, bStart, sa.y + offsetA);
      } else if (bStart < aStart) {
        pushSpan(out, bStart, aStart, sb.y + offsetB);
      }
      const overlapStart = aStart > bStart ? aStart : bStart;
      const overlapEnd = sa.maxX < sb.maxX ? sa.maxX : sb.maxX;
      const ya = sa.y + offsetA;
      const yb = sb.y + offsetB;
      const y = pickMax ? ya >= yb ? ya : yb : ya <= yb ? ya : yb;
      pushSpan(out, overlapStart, overlapEnd, y);
      cursor = overlapEnd;
      if (sa.maxX <= overlapEnd) i++;
      if (sb.maxX <= overlapEnd) j++;
    }
  }
  while (i < aTo) {
    const sa = a[i++];
    const aStart = sa.minX > cursor ? sa.minX : cursor;
    pushSpan(out, aStart, sa.maxX, sa.y + offsetA);
    cursor = sa.maxX;
  }
  while (j < b.length) {
    const sb = b[j++];
    const bStart = sb.minX > cursor ? sb.minX : cursor;
    pushSpan(out, bStart, sb.maxX, sb.y + offsetB);
    cursor = sb.maxX;
  }
  return out;
}
function mergeContours(a, offsetA, b, offsetB, pickMax) {
  if (a.length === 0) {
    return b.map((s) => ({ minX: s.minX, maxX: s.maxX, y: s.y + offsetB }));
  }
  if (b.length === 0) {
    return a.map((s) => ({ minX: s.minX, maxX: s.maxX, y: s.y + offsetA }));
  }
  return mergeContoursSlice(a, 0, a.length, offsetA, b, offsetB, pickMax);
}
function mergeIntoContourInPlace(target, incoming, incomingOffsetY, pickMax) {
  if (incoming.length === 0) return;
  if (target.length === 0) {
    for (const s of incoming) {
      target.push({ minX: s.minX, maxX: s.maxX, y: s.y + incomingOffsetY });
    }
    return;
  }
  const inMinX = incoming[0].minX;
  const inMaxX = incoming[incoming.length - 1].maxX;
  const lo = findFirstSpanEndingAfter(target, inMinX);
  const hi = findFirstSpanStartingAtOrAfter(target, inMaxX);
  const merged = mergeContoursSlice(target, lo, hi, 0, incoming, incomingOffsetY, pickMax);
  let replaceLo = lo;
  let replaceHi = hi;
  if (replaceLo > 0 && merged.length > 0) {
    const prev = target[replaceLo - 1];
    const first = merged[0];
    if (prev.maxX === first.minX && prev.y === first.y) {
      first.minX = prev.minX;
      replaceLo -= 1;
    }
  }
  if (replaceHi < target.length && merged.length > 0) {
    const next = target[replaceHi];
    const last = merged[merged.length - 1];
    if (last.maxX === next.minX && last.y === next.y) {
      last.maxX = next.maxX;
      replaceHi += 1;
    }
  }
  if (merged.length < SPLICE_ARG_LIMIT) {
    target.splice(replaceLo, replaceHi - replaceLo, ...merged);
  } else {
    const rebuilt = [];
    for (let k = 0; k < replaceLo; k++) rebuilt.push(target[k]);
    for (let k = 0; k < merged.length; k++) rebuilt.push(merged[k]);
    for (let k = replaceHi; k < target.length; k++) rebuilt.push(target[k]);
    target.length = 0;
    for (let k = 0; k < rebuilt.length; k++) target.push(rebuilt[k]);
  }
}
function mergeGroupTopContours(items) {
  if (items.length === 0) return [];
  let level = items.map(
    (it) => it.yOffset === 0 ? it.topContour : it.topContour.map((s) => ({ minX: s.minX, maxX: s.maxX, y: s.y + it.yOffset }))
  );
  while (level.length > 1) {
    const next = [];
    for (let i = 0; i < level.length; i += 2) {
      if (i + 1 < level.length) {
        next.push(mergeContours(level[i], 0, level[i + 1], 0, false));
      } else {
        next.push(level[i]);
      }
    }
    level = next;
  }
  return level[0];
}
function minVerticalClearance(placedBottom, currentTop, currentOffsetY = 0) {
  if (placedBottom.length === 0 || currentTop.length === 0) return Infinity;
  const topMinX = currentTop[0].minX;
  const topMaxX = currentTop[currentTop.length - 1].maxX;
  if (placedBottom[placedBottom.length - 1].maxX <= topMinX) return Infinity;
  if (placedBottom[0].minX >= topMaxX) return Infinity;
  let i = findFirstSpanEndingAfter(placedBottom, topMinX);
  let j = 0;
  let minGap = Infinity;
  while (i < placedBottom.length && j < currentTop.length) {
    const a = placedBottom[i];
    if (a.minX >= topMaxX) break;
    const b = currentTop[j];
    if (a.maxX <= b.minX) {
      i++;
    } else if (b.maxX <= a.minX) {
      j++;
    } else {
      const gap = b.y + currentOffsetY - a.y;
      if (gap < minGap) minGap = gap;
      if (a.maxX <= b.maxX) i++;
      else j++;
    }
  }
  return minGap;
}
function compactSubtreeContour(node, nodesById, config, isRoot, depth, siblingGap, pendingShifts, boxByNode) {
  const layoutNode = nodesById.get(node.id);
  const ownBox = nodeBox(node, layoutNode, config, isRoot);
  boxByNode.set(node, ownBox);
  const ownTop = ownBox.maxX > ownBox.minX ? [{ minX: ownBox.minX, maxX: ownBox.maxX, y: ownBox.minY }] : [];
  const ownBottom = ownBox.maxX > ownBox.minX ? [{ minX: ownBox.minX, maxX: ownBox.maxX, y: ownBox.maxY }] : [];
  if (depth > MAX_COMPACT_DEPTH) {
    console.warn(`[compactTree] compactSiblingSubtrees depth exceeds limit (${MAX_COMPACT_DEPTH})`);
    return {
      node,
      ownBox,
      minX: ownBox.minX,
      maxX: ownBox.maxX,
      topContour: ownTop,
      bottomContour: ownBottom,
      yOffset: 0
    };
  }
  if (node.collapsed || !node.children || node.children.length === 0 || depth === MAX_COMPACT_DEPTH) {
    if (depth === MAX_COMPACT_DEPTH && node.children && node.children.length > 0 && !node.collapsed) {
      console.warn(`[compactTree] compactSiblingSubtrees depth exceeds limit (${MAX_COMPACT_DEPTH})`);
    }
    return {
      node,
      ownBox,
      minX: ownBox.minX,
      maxX: ownBox.maxX,
      topContour: ownTop,
      bottomContour: ownBottom,
      yOffset: 0
    };
  }
  const childrenContours = [];
  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (!nodesById.has(child.id)) continue;
    childrenContours.push(
      compactSubtreeContour(child, nodesById, config, false, depth + 1, siblingGap, pendingShifts, boxByNode)
    );
  }
  if (childrenContours.length === 0) {
    return {
      node,
      ownBox,
      minX: ownBox.minX,
      maxX: ownBox.maxX,
      topContour: ownTop,
      bottomContour: ownBottom,
      yOffset: 0
    };
  }
  const parentCenterX = (ownBox.minX + ownBox.maxX) / 2;
  const leftGroup = [];
  const rightGroup = [];
  const spanGroup = [];
  for (const item of childrenContours) {
    if (item.maxX <= parentCenterX) leftGroup.push(item);
    else if (item.minX >= parentCenterX) rightGroup.push(item);
    else spanGroup.push(item);
  }
  const gapAtDepth = siblingGap * depthGapScale(config, depth);
  const compactGroup = (items) => {
    if (items.length === 0) return null;
    if (items.length === 1 && items[0].yOffset === 0) {
      const only = items[0];
      return {
        topContour: only.topContour,
        bottomContour: only.bottomContour,
        minX: only.minX,
        maxX: only.maxX
      };
    }
    const placedBottom = [];
    let groupMinX = Infinity;
    let groupMaxX = -Infinity;
    for (const item of items) {
      if (placedBottom.length > 0) {
        const clearance = minVerticalClearance(placedBottom, item.topContour, item.yOffset);
        const delta = clearance - gapAtDepth;
        if (Number.isFinite(delta) && (delta > 0 || delta < -0.5)) {
          item.yOffset -= delta;
          pendingShifts.set(item.node, (pendingShifts.get(item.node) ?? 0) - delta);
        }
      }
      mergeIntoContourInPlace(placedBottom, item.bottomContour, item.yOffset, true);
      if (item.minX < groupMinX) groupMinX = item.minX;
      if (item.maxX > groupMaxX) groupMaxX = item.maxX;
    }
    return {
      topContour: mergeGroupTopContours(items),
      bottomContour: placedBottom,
      minX: groupMinX,
      maxX: groupMaxX
    };
  };
  const groupResults = [
    compactGroup(leftGroup),
    compactGroup(rightGroup),
    compactGroup(spanGroup)
  ].filter((g) => g !== null);
  if (layoutNode && childrenContours.length > 0) {
    const first = childrenContours[0];
    const last = childrenContours[childrenContours.length - 1];
    const childrenMidY = (first.ownBox.minY + first.yOffset + (last.ownBox.maxY + last.yOffset)) / 2;
    const ownHeight = ownBox.maxY - ownBox.minY;
    layoutNode.position.y = childrenMidY - ownHeight / 2;
    ownBox.minY = layoutNode.position.y;
    ownBox.maxY = layoutNode.position.y + ownHeight;
    if (ownTop.length > 0) ownTop[0].y = ownBox.minY;
    if (ownBottom.length > 0) ownBottom[0].y = ownBox.maxY;
  }
  let minX = ownBox.minX;
  let maxX = ownBox.maxX;
  let combinedTop;
  let combinedBottom;
  if (groupResults.length === 0) {
    combinedTop = ownTop;
    combinedBottom = ownBottom;
  } else {
    let baseIdx = 0;
    for (let i = 1; i < groupResults.length; i++) {
      if (groupResults[i].topContour.length > groupResults[baseIdx].topContour.length) {
        baseIdx = i;
      }
    }
    combinedTop = groupResults[baseIdx].topContour;
    combinedBottom = groupResults[baseIdx].bottomContour;
    if (groupResults[baseIdx].minX < minX) minX = groupResults[baseIdx].minX;
    if (groupResults[baseIdx].maxX > maxX) maxX = groupResults[baseIdx].maxX;
    mergeIntoContourInPlace(combinedTop, ownTop, 0, false);
    mergeIntoContourInPlace(combinedBottom, ownBottom, 0, true);
    for (let i = 0; i < groupResults.length; i++) {
      if (i === baseIdx) continue;
      const g = groupResults[i];
      if (g.minX < minX) minX = g.minX;
      if (g.maxX > maxX) maxX = g.maxX;
      if (g.topContour.length <= combinedTop.length) {
        mergeIntoContourInPlace(combinedTop, g.topContour, 0, false);
      } else {
        combinedTop = mergeContours(combinedTop, 0, g.topContour, 0, false);
      }
      if (g.bottomContour.length <= combinedBottom.length) {
        mergeIntoContourInPlace(combinedBottom, g.bottomContour, 0, true);
      } else {
        combinedBottom = mergeContours(combinedBottom, 0, g.bottomContour, 0, true);
      }
    }
  }
  return {
    node,
    ownBox,
    minX,
    maxX,
    topContour: combinedTop,
    bottomContour: combinedBottom,
    yOffset: 0
  };
}
function applyPendingShifts(node, nodesById, pendingShifts, boxByNode, inheritedShiftY, depth, outBoxes) {
  const box = boxByNode.get(node);
  if (depth > MAX_COMPACT_DEPTH) {
    if (box) outBoxes.push(box);
    return;
  }
  const shiftY = inheritedShiftY + (pendingShifts.get(node) ?? 0);
  if (shiftY !== 0) {
    const layoutNode = nodesById.get(node.id);
    if (layoutNode) {
      layoutNode.position.y += shiftY;
    }
    if (box) {
      box.minY += shiftY;
      box.maxY += shiftY;
    }
  }
  if (box) {
    outBoxes.push(box);
  }
  if (node.collapsed || !node.children || node.children.length === 0) return;
  for (const child of node.children) {
    if (!nodesById.has(child.id)) continue;
    applyPendingShifts(child, nodesById, pendingShifts, boxByNode, shiftY, depth + 1, outBoxes);
  }
}
function compactSiblingSubtrees(node, nodesById, config, isRoot = false, depth = 0, siblingGap = config.verticalGap) {
  const pendingShifts = /* @__PURE__ */ new Map();
  const boxByNode = /* @__PURE__ */ new Map();
  compactSubtreeContour(node, nodesById, config, isRoot, depth, siblingGap, pendingShifts, boxByNode);
  const boxes = [];
  applyPendingShifts(node, nodesById, pendingShifts, boxByNode, 0, depth, boxes);
  return boxes;
}

class BaseLayoutEngine {
  /**
   * 自定义节点组件（可选）
   * 子类可以覆盖此属性来注册自定义节点组件
   */
  customNodeTypes;
  /**
   * 自定义边组件（可选）
   * 子类可以覆盖此属性来注册自定义边组件
   */
  customEdgeTypes;
  /**
   * 计算所有后代数量（委托共享 WeakMap 缓存实现，O(n)）
   * @param node 节点
   * @param depth 当前深度（用于限制递归）
   * @returns 后代数量
   */
  countAllDescendants(node, depth = 0) {
    return countAllDescendants(node, depth);
  }
  /**
   * 检查深度是否超出限制
   * @param depth 当前深度
   * @returns 是否超出限制
   */
  isDepthExceeded(depth) {
    if (depth > MAX_TREE_DEPTH) {
      console.warn(`[LayoutEngine] Tree depth exceeds limit (${MAX_TREE_DEPTH})`);
      return true;
    }
    return false;
  }
  /**
   * 验证方向是否支持
   * @param direction 方向
   * @returns 是否支持
   */
  isDirectionSupported(direction) {
    return this.directions.includes(direction);
  }
  /**
   * 获取有效方向（如果不支持则返回默认方向）
   * @param direction 方向
   * @returns 有效方向
   */
  getValidDirection(direction) {
    return this.isDirectionSupported(direction) ? direction : this.defaultDirection;
  }
}

const FISHBONE_RIB_SLOPE = 0.28;
const SUB_RIB_STEM = 18;
class FishboneLayoutEngine extends BaseLayoutEngine {
  id = "fishbone";
  name = "layouts.fishbone";
  nameEn = "layouts.fishbone";
  description = "layouts.fishboneDesc";
  category = "logic";
  directions = ["right", "left"];
  defaultDirection = "right";
  calculate(root, config = DEFAULT_LAYOUT_CONFIG, direction = this.defaultDirection) {
    root = normalizeLayoutRoot(root);
    const validDirection = this.getValidDirection(direction);
    const isLeft = validDirection === "left";
    const dirSign = isLeft ? -1 : 1;
    const nodeSide = isLeft ? "left" : "right";
    const nodes = [];
    const edges = [];
    const baseSiblingGap = getSiblingGap(config);
    const baseLevelGap = getLevelGap(config);
    let truncated = isTreeDepthExceeded(root);
    const pushNode = (node, x, y, width, height, level, sourcePosition, targetPosition, wing, branchIndex) => {
      const isRootNode = level === 0;
      const hasChildren = Boolean(node.children && node.children.length > 0);
      const idx = nodes.length;
      nodes.push({
        id: node.id,
        type: isRootNode ? "rootNode" : "branchNode",
        position: { x, y },
        width,
        height,
        data: {
          label: node.text || "",
          note: node.note,
          refs: node.refs,
          isRoot: isRootNode,
          level,
          collapsed: Boolean(node.collapsed),
          completed: Boolean(node.completed),
          hasChildren,
          childCount: this.countAllDescendants(node),
          nodeId: node.id,
          style: node.style,
          blankedRanges: node.blankedRanges,
          side: isRootNode ? void 0 : nodeSide,
          wing,
          branchIndex,
          sourcePosition,
          targetPosition: isRootNode ? void 0 : targetPosition,
          forceBoxChrome: true
        }
      });
      return idx;
    };
    const rootWidth = calculateNodeWidth(root, config, true);
    const rootHeight = calculateNodeHeight(root, true, config);
    const spineY = rootHeight / 2;
    pushNode(root, 0, 0, rootWidth, rootHeight, 0, isLeft ? "left" : "right", void 0);
    if (root.collapsed || root.children.length === 0) {
      return {
        nodes,
        edges,
        bounds: {
          minX: 0,
          minY: 0,
          maxX: rootWidth,
          maxY: rootHeight,
          width: rootWidth,
          height: rootHeight,
          ...truncated ? { truncated: true } : {}
        }
      };
    }
    const spineClearance = Math.max(24, Math.round(baseSiblingGap * 1.25));
    const ribGapX = Math.max(32, Math.round(baseLevelGap * 0.65));
    const bottomStaggerX = Math.round(baseLevelGap * 0.4);
    const subChildGapBase = Math.max(28, Math.round(baseLevelGap * 0.55));
    let topCursorX = isLeft ? -baseLevelGap : rootWidth + baseLevelGap;
    let bottomCursorX = isLeft ? -baseLevelGap - bottomStaggerX : rootWidth + baseLevelGap + bottomStaggerX;
    let ribMinRelX = 0;
    let ribMaxRelX = 0;
    const recordRelSpan = (relX, width) => {
      if (relX < ribMinRelX) ribMinRelX = relX;
      if (relX + width > ribMaxRelX) ribMaxRelX = relX + width;
    };
    const layoutSubBone = (node, anchorRelX, topY, level, parentId, wing, branchIndex, subRibMeta) => {
      if (level > MAX_TREE_DEPTH) {
        console.warn(`[FishboneLayoutEngine] Layout depth exceeds limit (${MAX_TREE_DEPTH})`);
        truncated = true;
        return { height: config.nodeHeight, subRibEdgeIdx: -1 };
      }
      const nodeWidth = calculateNodeWidth(node, config, false);
      const nodeHeight = calculateNodeHeight(node, false, config);
      const hasChildren = Boolean(node.children && node.children.length > 0);
      const isCollapsed = Boolean(node.collapsed);
      const sourcePos = isLeft ? "left" : "right";
      const targetPos = isLeft ? "right" : "left";
      let subtreeHeight = nodeHeight;
      let childrenTotalHeight = 0;
      let childHeights = null;
      const localSiblingGap = baseSiblingGap * depthGapScale(config, level);
      const localLevelGap = subChildGapBase * depthGapScale(config, level);
      if (hasChildren && !isCollapsed) {
        const children = node.children;
        const len = children.length;
        childHeights = new Array(len);
        for (let i = 0; i < len; i++) {
          const ch = calculateSubtreeHeight(children[i], config, false, level + 1, baseSiblingGap);
          childHeights[i] = ch;
          childrenTotalHeight += ch;
          if (i > 0) childrenTotalHeight += localSiblingGap;
        }
        subtreeHeight = Math.max(nodeHeight, childrenTotalHeight);
      }
      const nodeY = topY + (subtreeHeight - nodeHeight) / 2;
      let effectiveAnchorRelX = anchorRelX;
      let effectiveRibAttachRelX = subRibMeta ? subRibMeta.ribAttachRelX : 0;
      if (subRibMeta) {
        const nodeMidY = nodeY + nodeHeight / 2;
        const distFromSpine = Math.abs(nodeMidY - spineY);
        effectiveRibAttachRelX = dirSign * distFromSpine * FISHBONE_RIB_SLOPE;
        effectiveAnchorRelX = effectiveRibAttachRelX + dirSign * SUB_RIB_STEM;
        if (effectiveRibAttachRelX < ribMinRelX) ribMinRelX = effectiveRibAttachRelX;
        if (effectiveRibAttachRelX > ribMaxRelX) ribMaxRelX = effectiveRibAttachRelX;
      }
      const nodeRelX = isLeft ? effectiveAnchorRelX - nodeWidth : effectiveAnchorRelX;
      recordRelSpan(nodeRelX, nodeWidth);
      pushNode(
        node,
        nodeRelX,
        nodeY,
        nodeWidth,
        nodeHeight,
        level,
        sourcePos,
        targetPos,
        wing,
        branchIndex
      );
      const edgeIdx = edges.length;
      if (subRibMeta) {
        edges.push({
          id: `e-${parentId}-${node.id}`,
          source: parentId,
          target: node.id,
          type: "fishbone",
          data: {
            boneRole: "sub-rib",
            direction: validDirection,
            wing,
            ribAttachX: effectiveRibAttachRelX,
            ribHeaderAnchorX: subRibMeta.headerAnchorRelX,
            ribHeaderAnchorY: subRibMeta.headerAnchorY
          }
        });
      } else {
        const parentGap = subChildGapBase * depthGapScale(config, level - 1);
        edges.push({
          id: `e-${parentId}-${node.id}`,
          source: parentId,
          target: node.id,
          type: "fishbone",
          data: {
            boneRole: "branch",
            direction: validDirection,
            wing,
            railOffset: parentGap / 2
          }
        });
      }
      if (hasChildren && !isCollapsed && childHeights) {
        const maxOuterDist = Math.max(
          Math.abs(topY - spineY),
          Math.abs(topY + subtreeHeight - spineY)
        );
        const ribEnvelopeOffset = maxOuterDist * FISHBONE_RIB_SLOPE + SUB_RIB_STEM;
        const nextAnchorRelX = isLeft ? Math.min(nodeRelX - localLevelGap, -ribEnvelopeOffset) : Math.max(nodeRelX + nodeWidth + localLevelGap, ribEnvelopeOffset);
        let curChildY = topY + (subtreeHeight - childrenTotalHeight) / 2;
        for (let i = 0; i < node.children.length; i++) {
          layoutSubBone(
            node.children[i],
            nextAnchorRelX,
            curChildY,
            level + 1,
            node.id,
            wing,
            branchIndex,
            null
          );
          curChildY += childHeights[i] + localSiblingGap;
        }
      }
      return { height: subtreeHeight, subRibEdgeIdx: subRibMeta ? edgeIdx : -1 };
    };
    const mainChildren = root.children;
    for (let i = 0; i < mainChildren.length; i++) {
      const entry = mainChildren[i];
      const wing = i % 2 === 0 ? "top" : "bottom";
      const entryWidth = calculateNodeWidth(entry, config, false);
      const entryHeight = calculateNodeHeight(entry, false, config);
      const hasVisibleChildren = Boolean(
        entry.children && entry.children.length > 0 && !entry.collapsed
      );
      ribMinRelX = 0;
      ribMaxRelX = 0;
      const ribNodeStartIdx = nodes.length;
      const subRibEdgeIndices = [];
      const level1Gap = baseSiblingGap * depthGapScale(config, 1);
      let childrenBlockHeight = 0;
      let level2Heights = null;
      if (hasVisibleChildren) {
        const len = entry.children.length;
        level2Heights = new Array(len);
        for (let j = 0; j < len; j++) {
          const h = calculateSubtreeHeight(entry.children[j], config, false, 2, baseSiblingGap);
          level2Heights[j] = h;
          childrenBlockHeight += h;
          if (j > 0) childrenBlockHeight += level1Gap;
        }
      }
      let entryY;
      let blockStartY = 0;
      if (wing === "top") {
        if (hasVisibleChildren) {
          const blockBottomY = spineY - spineClearance;
          blockStartY = blockBottomY - childrenBlockHeight;
          entryY = blockStartY - level1Gap - entryHeight;
        } else {
          entryY = spineY - spineClearance - entryHeight;
        }
      } else {
        if (hasVisibleChildren) {
          blockStartY = spineY + spineClearance;
          entryY = blockStartY + childrenBlockHeight + level1Gap;
        } else {
          entryY = spineY + spineClearance;
        }
      }
      const entryMidY = entryY + entryHeight / 2;
      const entryDistFromSpine = Math.abs(entryMidY - spineY);
      const ribTipRelX = dirSign * entryDistFromSpine * FISHBONE_RIB_SLOPE;
      const entryRelX = isLeft ? ribTipRelX - entryWidth : ribTipRelX;
      recordRelSpan(entryRelX, entryWidth);
      const entrySourcePos = wing === "top" ? "bottom" : "top";
      const entryTargetPos = isLeft ? "right" : "left";
      pushNode(
        entry,
        entryRelX,
        entryY,
        entryWidth,
        entryHeight,
        1,
        entrySourcePos,
        entryTargetPos,
        wing,
        i
      );
      const mainRibEdgeIdx = edges.length;
      edges.push({
        id: `e-${root.id}-${entry.id}`,
        source: root.id,
        target: entry.id,
        type: "fishbone",
        data: {
          boneRole: "main-rib",
          direction: validDirection,
          wing,
          spineJunctionX: 0,
          spineY
        }
      });
      if (hasVisibleChildren && level2Heights) {
        let curY = blockStartY;
        for (let j = 0; j < entry.children.length; j++) {
          const res = layoutSubBone(
            entry.children[j],
            0,
            curY,
            2,
            entry.id,
            wing,
            i,
            {
              ribAttachRelX: 0,
              headerAnchorRelX: ribTipRelX,
              headerAnchorY: entryMidY
            }
          );
          if (res.subRibEdgeIdx >= 0) {
            subRibEdgeIndices.push(res.subRibEdgeIdx);
          }
          curY += level2Heights[j] + level1Gap;
        }
      }
      let spineJunctionX;
      if (!isLeft) {
        const cursor = wing === "top" ? topCursorX : bottomCursorX;
        spineJunctionX = cursor - ribMinRelX;
        const nextCursor = spineJunctionX + ribMaxRelX + ribGapX;
        if (wing === "top") topCursorX = nextCursor;
        else bottomCursorX = nextCursor;
      } else {
        const cursor = wing === "top" ? topCursorX : bottomCursorX;
        spineJunctionX = cursor - ribMaxRelX;
        const nextCursor = spineJunctionX + ribMinRelX - ribGapX;
        if (wing === "top") topCursorX = nextCursor;
        else bottomCursorX = nextCursor;
      }
      for (let k = ribNodeStartIdx; k < nodes.length; k++) {
        nodes[k].position.x += spineJunctionX;
      }
      const mainRibData = edges[mainRibEdgeIdx].data;
      if (mainRibData) {
        mainRibData.spineJunctionX = spineJunctionX;
      }
      for (let s = 0; s < subRibEdgeIndices.length; s++) {
        const subData = edges[subRibEdgeIndices[s]].data;
        if (subData) {
          subData.ribAttachX = (subData.ribAttachX ?? 0) + spineJunctionX;
          subData.ribHeaderAnchorX = (subData.ribHeaderAnchorX ?? 0) + spineJunctionX;
        }
      }
    }
    const bounds = {
      ...calculatePlacedNodesBounds(nodes),
      ...truncated ? { truncated: true } : {}
    };
    return { nodes, edges, bounds };
  }
}

class HorizontalOrgChartEngine extends BaseLayoutEngine {
  id = "orgchart-horizontal";
  name = "layouts.orgchartHorizontal";
  nameEn = "layouts.orgchartHorizontal";
  description = "layouts.orgchartHorizontalDesc";
  category = "orgchart";
  directions = ["right", "left"];
  defaultDirection = "right";
  /**
   * 计算水平组织结构图布局
   */
  calculate(root, config = DEFAULT_LAYOUT_CONFIG, direction = this.defaultDirection) {
    root = normalizeLayoutRoot(root);
    const validDirection = this.getValidDirection(direction);
    const isLeft = validDirection === "left";
    const nodes = [];
    const edges = [];
    const siblingGap = getSiblingGap(config);
    const levelGap = getLevelGap(config);
    let truncated = isTreeDepthExceeded(root);
    const layoutNode = (node, x, y, level, parentId) => {
      if (level > MAX_TREE_DEPTH) {
        console.warn(`[HorizontalOrgChartEngine] Layout depth exceeds limit (${MAX_TREE_DEPTH})`);
        truncated = true;
        return config.nodeHeight;
      }
      const hasChildren = node.children && node.children.length > 0;
      const isCollapsed = node.collapsed;
      const isRootNode = level === 0;
      const nodeWidth = calculateNodeWidth(node, config, isRootNode);
      const nodeHeight = calculateNodeHeight(node, isRootNode, config);
      const subtreeHeight = calculateSubtreeHeight(node, config, isRootNode, level, siblingGap);
      const nodeY = y + (subtreeHeight - nodeHeight) / 2;
      const nodeX = isLeft && level > 0 ? x - nodeWidth : x;
      const sourcePosition = isLeft ? "left" : "right";
      const targetPosition = isLeft ? "right" : "left";
      nodes.push({
        id: node.id,
        type: level === 0 ? "rootNode" : "branchNode",
        position: { x: nodeX, y: nodeY },
        width: nodeWidth,
        height: nodeHeight,
        data: {
          label: node.text || "",
          note: node.note,
          refs: node.refs,
          isRoot: level === 0,
          level,
          collapsed: !!node.collapsed,
          completed: !!node.completed,
          hasChildren,
          childCount: this.countAllDescendants(node),
          nodeId: node.id,
          style: node.style,
          blankedRanges: node.blankedRanges,
          sourcePosition,
          targetPosition: level === 0 ? void 0 : targetPosition
        }
      });
      if (parentId) {
        edges.push({
          id: `e-${parentId}-${node.id}`,
          source: parentId,
          target: node.id,
          type: "orgchart",
          data: {
            direction: validDirection,
            railOffset: levelGap * depthGapScale(config, level - 1) / 2
          }
        });
      }
      if (!hasChildren || isCollapsed) {
        return subtreeHeight;
      }
      const levelGapAt = levelGap * depthGapScale(config, level);
      const siblingGapAt = siblingGap * depthGapScale(config, level);
      let childX;
      if (isLeft) {
        childX = nodeX - levelGapAt;
      } else {
        childX = x + nodeWidth + levelGapAt;
      }
      let currentY = y;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        const childHeight = calculateSubtreeHeight(child, config, false, level + 1, siblingGap);
        layoutNode(child, childX, currentY, level + 1, node.id);
        currentY += childHeight + siblingGapAt;
      }
      return subtreeHeight;
    };
    layoutNode(root, 0, 0, 0);
    const nodesById = new Map(nodes.map((node) => [node.id, node]));
    resolveSubtreeOverlaps(root, nodesById, config, true, 0, siblingGap);
    recenterParents(root, nodesById, config, true);
    const bounds = {
      ...calculatePlacedNodesBounds(nodes),
      ...truncated ? { truncated: true } : {}
    };
    return { nodes, edges, bounds };
  }
}

class VerticalOrgChartEngine extends BaseLayoutEngine {
  id = "orgchart-vertical";
  name = "layouts.orgchartVertical";
  nameEn = "layouts.orgchartVertical";
  description = "layouts.orgchartVerticalDesc";
  category = "orgchart";
  directions = ["down", "up"];
  defaultDirection = "down";
  /**
   * 计算垂直组织结构图布局
   */
  calculate(root, config = DEFAULT_LAYOUT_CONFIG, direction = this.defaultDirection) {
    root = normalizeLayoutRoot(root);
    const validDirection = this.getValidDirection(direction);
    const isUp = validDirection === "up";
    const nodes = [];
    const edges = [];
    const siblingGap = getSiblingGap(config);
    const levelGap = getLevelGap(config);
    let truncated = isTreeDepthExceeded(root);
    const layoutNode = (node, x, y, level, parentId) => {
      if (level > MAX_TREE_DEPTH) {
        console.warn(`[VerticalOrgChartEngine] Layout depth exceeds limit (${MAX_TREE_DEPTH})`);
        truncated = true;
        return config.nodeMinWidth;
      }
      const hasChildren = node.children && node.children.length > 0;
      const isCollapsed = node.collapsed;
      const isRootNode = level === 0;
      const nodeWidth = calculateNodeWidth(node, config, isRootNode);
      const nodeHeight = calculateNodeHeight(node, isRootNode, config);
      const subtreeWidth = calculateSubtreeWidth(node, config, isRootNode, level, siblingGap);
      const nodeX = x + (subtreeWidth - nodeWidth) / 2;
      const sourcePosition = isUp ? "top" : "bottom";
      const targetPosition = isUp ? "bottom" : "top";
      nodes.push({
        id: node.id,
        type: level === 0 ? "rootNode" : "branchNode",
        position: { x: nodeX, y },
        width: nodeWidth,
        height: nodeHeight,
        data: {
          label: node.text || "",
          note: node.note,
          refs: node.refs,
          isRoot: level === 0,
          level,
          collapsed: !!node.collapsed,
          completed: !!node.completed,
          hasChildren,
          childCount: this.countAllDescendants(node),
          nodeId: node.id,
          style: node.style,
          blankedRanges: node.blankedRanges,
          sourcePosition,
          targetPosition: level === 0 ? void 0 : targetPosition
        }
      });
      if (parentId) {
        edges.push({
          id: `e-${parentId}-${node.id}`,
          source: parentId,
          target: node.id,
          type: "orgchart",
          data: {
            direction: validDirection,
            railOffset: levelGap * depthGapScale(config, level - 1) / 2
          }
        });
      }
      if (!hasChildren || isCollapsed) {
        return subtreeWidth;
      }
      const levelGapAt = levelGap * depthGapScale(config, level);
      const siblingGapAt = siblingGap * depthGapScale(config, level);
      let currentX = x;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        const childWidth = calculateSubtreeWidth(child, config, false, level + 1, siblingGap);
        const childY = isUp ? y - levelGapAt - calculateNodeHeight(child, false, config) : y + nodeHeight + levelGapAt;
        layoutNode(child, currentX, childY, level + 1, node.id);
        currentX += childWidth + siblingGapAt;
      }
      return subtreeWidth;
    };
    layoutNode(root, 0, 0, 0);
    const nodesById = new Map(nodes.map((node) => [node.id, node]));
    resolveSubtreeOverlapsX(root, nodesById, config, siblingGap, true);
    recenterParentsX(root, nodesById, config, true);
    const bounds = {
      ...calculatePlacedNodesBounds(nodes),
      ...truncated ? { truncated: true } : {}
    };
    return { nodes, edges, bounds };
  }
}

const TIMELINE_CHILD_INDENT = 24;
const MAX_TIMELINE_CACHE_SLOTS = 8;
const hangingWidthCacheSlots = /* @__PURE__ */ new Map();
function getHangingWidthCacheMap(config) {
  const key = `${config.nodeMinWidth}|${config.nodeMaxWidth}|${config.unnamedNodeLabel ?? ""}`;
  let map = hangingWidthCacheSlots.get(key);
  if (map) {
    hangingWidthCacheSlots.delete(key);
    hangingWidthCacheSlots.set(key, map);
    return map;
  }
  if (hangingWidthCacheSlots.size >= MAX_TIMELINE_CACHE_SLOTS) {
    const oldest = hangingWidthCacheSlots.keys().next().value;
    if (oldest !== void 0) hangingWidthCacheSlots.delete(oldest);
  }
  map = /* @__PURE__ */ new WeakMap();
  hangingWidthCacheSlots.set(key, map);
  return map;
}
class TimelineLayoutEngine extends BaseLayoutEngine {
  id = "timeline";
  name = "layouts.timeline";
  nameEn = "layouts.timeline";
  description = "layouts.timelineDesc";
  category = "logic";
  directions = ["right", "left"];
  defaultDirection = "right";
  /**
   * 计算悬挂子树占用的水平宽度（带多槽 WeakMap 缓存，与 layoutHanging 单趟回填共享缓存槽）
   */
  calculateHangingWidth(node, config = DEFAULT_LAYOUT_CONFIG, depth = 0) {
    if (depth > MAX_TREE_DEPTH) {
      console.warn(`[TimelineLayoutEngine] calculateHangingWidth depth exceeds limit (${MAX_TREE_DEPTH})`);
      return calculateNodeWidth(node, config);
    }
    const cache = getHangingWidthCacheMap(config);
    const children = node.children;
    const childrenLen = children ? children.length : 0;
    const isCollapsed = !!node.collapsed;
    const cached = cache.get(node);
    if (cached !== void 0 && cached.childrenLen === childrenLen && cached.collapsed === isCollapsed) {
      return cached.hangingWidth;
    }
    const nodeWidth = calculateNodeWidth(node, config);
    let hangingWidth = nodeWidth;
    if (children && childrenLen > 0 && !isCollapsed) {
      let maxChildWidth = 0;
      for (let i = 0; i < childrenLen; i++) {
        const w = this.calculateHangingWidth(children[i], config, depth + 1);
        if (w > maxChildWidth) maxChildWidth = w;
      }
      hangingWidth = Math.max(nodeWidth, TIMELINE_CHILD_INDENT + maxChildWidth);
    }
    cache.set(node, { hangingWidth, childrenLen, collapsed: isCollapsed });
    return hangingWidth;
  }
  /**
   * 计算时间轴布局
   * @param root 根节点
   * @param config 布局配置
   * @param direction 布局方向（支持 'right' 向右主轴与 'left' 向左镜像主轴）
   */
  calculate(root, config = DEFAULT_LAYOUT_CONFIG, direction = this.defaultDirection) {
    root = normalizeLayoutRoot(root);
    const validDirection = this.getValidDirection(direction);
    const isLeft = validDirection === "left";
    const nodes = [];
    const edges = [];
    const siblingGap = getSiblingGap(config);
    const levelGap = getLevelGap(config);
    const hangingWidthCache = getHangingWidthCacheMap(config);
    let truncated = isTreeDepthExceeded(root);
    const pushNode = (node, x, y, width, height, level, sourcePosition, targetPosition) => {
      const isRootNode = level === 0;
      const hasChildren = !!node.children && node.children.length > 0;
      nodes.push({
        id: node.id,
        type: isRootNode ? "rootNode" : "branchNode",
        position: { x, y },
        width,
        height,
        data: {
          label: node.text || "",
          note: node.note,
          refs: node.refs,
          isRoot: isRootNode,
          level,
          collapsed: !!node.collapsed,
          completed: !!node.completed,
          hasChildren,
          childCount: this.countAllDescendants(node),
          nodeId: node.id,
          style: node.style,
          blankedRanges: node.blankedRanges,
          ...isRootNode ? {} : { side: validDirection },
          sourcePosition,
          targetPosition: isRootNode ? void 0 : targetPosition
        }
      });
    };
    const layoutHanging = (node, anchorX, y, level, parentId) => {
      if (level > MAX_TREE_DEPTH) {
        console.warn(`[TimelineLayoutEngine] Layout depth exceeds limit (${MAX_TREE_DEPTH})`);
        truncated = true;
        return {
          height: config.nodeHeight,
          hangingWidth: calculateNodeWidth(node, config)
        };
      }
      const nodeWidth = calculateNodeWidth(node, config);
      const nodeHeight = calculateNodeHeight(node, false, config);
      const nodeX = isLeft ? anchorX - nodeWidth : anchorX;
      pushNode(node, nodeX, y, nodeWidth, nodeHeight, level, "bottom", "top");
      edges.push({
        id: `e-${parentId}-${node.id}`,
        source: parentId,
        target: node.id,
        type: "orgchart",
        data: {
          direction: "down",
          railOffset: siblingGap / 2
        }
      });
      const children = node.children;
      const childrenLen = children ? children.length : 0;
      const isCollapsed = !!node.collapsed;
      if (!children || childrenLen === 0 || isCollapsed) {
        hangingWidthCache.set(node, {
          hangingWidth: nodeWidth,
          childrenLen,
          collapsed: isCollapsed
        });
        return { height: nodeHeight, hangingWidth: nodeWidth };
      }
      let currentY = y + nodeHeight + siblingGap;
      let maxChildWidth = 0;
      const nextChildAnchorX = isLeft ? anchorX - TIMELINE_CHILD_INDENT : anchorX + TIMELINE_CHILD_INDENT;
      for (let i = 0; i < childrenLen; i++) {
        const childRes = layoutHanging(
          children[i],
          nextChildAnchorX,
          currentY,
          level + 1,
          node.id
        );
        currentY += childRes.height + siblingGap;
        if (childRes.hangingWidth > maxChildWidth) {
          maxChildWidth = childRes.hangingWidth;
        }
      }
      const hangingWidth = Math.max(nodeWidth, TIMELINE_CHILD_INDENT + maxChildWidth);
      hangingWidthCache.set(node, {
        hangingWidth,
        childrenLen,
        collapsed: isCollapsed
      });
      return { height: currentY - siblingGap - y, hangingWidth };
    };
    const rootWidth = calculateNodeWidth(root, config, true);
    const rootHeight = calculateNodeHeight(root, true, config);
    pushNode(root, 0, 0, rootWidth, rootHeight, 0, isLeft ? "left" : "right", void 0);
    if (root.collapsed || root.children.length === 0) {
      return {
        nodes,
        edges,
        bounds: {
          minX: 0,
          minY: 0,
          maxX: rootWidth,
          maxY: rootHeight,
          width: rootWidth,
          height: rootHeight,
          ...truncated ? { truncated: true } : {}
        }
      };
    }
    let currentX = isLeft ? -levelGap : rootWidth + levelGap;
    for (let i = 0; i < root.children.length; i++) {
      const entry = root.children[i];
      const entryWidth = calculateNodeWidth(entry, config);
      const entryHeight = calculateNodeHeight(entry, false, config);
      const entryY = rootHeight / 2 - entryHeight / 2;
      const entryX = isLeft ? currentX - entryWidth : currentX;
      pushNode(
        entry,
        entryX,
        entryY,
        entryWidth,
        entryHeight,
        1,
        "bottom",
        isLeft ? "right" : "left"
      );
      edges.push({
        id: `e-${root.id}-${entry.id}`,
        source: root.id,
        target: entry.id,
        type: "orgchart",
        data: {
          direction: validDirection,
          railOffset: levelGap / 2
        }
      });
      let slotWidth = entryWidth;
      if (entry.children && entry.children.length > 0 && !entry.collapsed) {
        let currentY = entryY + entryHeight + siblingGap;
        let maxChildWidth = 0;
        const childAnchorX = isLeft ? currentX - TIMELINE_CHILD_INDENT : currentX + TIMELINE_CHILD_INDENT;
        for (let j = 0; j < entry.children.length; j++) {
          const childRes = layoutHanging(
            entry.children[j],
            childAnchorX,
            currentY,
            2,
            entry.id
          );
          currentY += childRes.height + siblingGap;
          if (childRes.hangingWidth > maxChildWidth) {
            maxChildWidth = childRes.hangingWidth;
          }
        }
        slotWidth = Math.max(entryWidth, TIMELINE_CHILD_INDENT + maxChildWidth);
      }
      hangingWidthCache.set(entry, {
        hangingWidth: slotWidth,
        childrenLen: entry.children ? entry.children.length : 0,
        collapsed: !!entry.collapsed
      });
      if (isLeft) {
        currentX -= slotWidth + siblingGap;
      } else {
        currentX += slotWidth + siblingGap;
      }
    }
    const bounds = {
      ...calculatePlacedNodesBounds(nodes),
      ...truncated ? { truncated: true } : {}
    };
    return { nodes, edges, bounds };
  }
}

const VALID_STRUCTURE_CLASSES = /* @__PURE__ */ new Set([
  "tree",
  "logic-tree",
  "orgchart-vertical",
  "orgchart-horizontal",
  "timeline",
  "fishbone"
]);
function isValidStructureClass(value) {
  return typeof value === "string" && VALID_STRUCTURE_CLASSES.has(value);
}
const mixedPresenceCache = /* @__PURE__ */ new WeakMap();
function hasMixedSubtreeStructures(root) {
  const cached = mixedPresenceCache.get(root);
  if (cached !== void 0) {
    return cached;
  }
  if (root.collapsed || !root.children || root.children.length === 0) {
    mixedPresenceCache.set(root, false);
    return false;
  }
  let found = false;
  const stack = [];
  for (let i = root.children.length - 1; i >= 0; i--) {
    stack.push({ node: root.children[i], depth: 1 });
  }
  while (stack.length > 0) {
    const { node, depth } = stack.pop();
    if (depth > MAX_TREE_DEPTH) continue;
    const hasVisibleChildren = Boolean(!node.collapsed && node.children && node.children.length > 0);
    if (hasVisibleChildren && isValidStructureClass(node.structureClass)) {
      found = true;
      break;
    }
    if (hasVisibleChildren && depth < MAX_TREE_DEPTH) {
      for (let i = node.children.length - 1; i >= 0; i--) {
        stack.push({ node: node.children[i], depth: depth + 1 });
      }
    }
  }
  mixedPresenceCache.set(root, found);
  return found;
}
const fallbackEngines = /* @__PURE__ */ new Map();
const fallbackFactories = /* @__PURE__ */ new Map();
function registerStructureEngineFallback(structureClass, factory) {
  if (!fallbackFactories.has(structureClass)) {
    fallbackFactories.set(structureClass, factory);
  }
}
function resolveStructureEngine(structureClass, hostFallbacks) {
  const fromRegistry = LayoutRegistry.get(structureClass);
  if (fromRegistry) return fromRegistry;
  const cached = fallbackEngines.get(structureClass);
  if (cached) return cached;
  let created;
  const factory = hostFallbacks?.[structureClass] ?? fallbackFactories.get(structureClass);
  if (factory) {
    created = factory();
  } else {
    switch (structureClass) {
      case "fishbone":
        created = new FishboneLayoutEngine();
        break;
      case "timeline":
        created = new TimelineLayoutEngine();
        break;
      case "orgchart-vertical":
        created = new VerticalOrgChartEngine();
        break;
      case "orgchart-horizontal":
        created = new HorizontalOrgChartEngine();
        break;
    }
  }
  if (created) {
    fallbackEngines.set(structureClass, created);
  }
  return created;
}
function resolveSubEngineDirection(engine, preferredSide) {
  if (engine.id === "orgchart-vertical") {
    return "down";
  }
  if (engine.directions.includes(preferredSide)) {
    return preferredSide;
  }
  return engine.defaultDirection;
}
function executeSubEngineBottomUp(subRoot, engine, config, side, hostFallbacks) {
  const subDir = resolveSubEngineDirection(engine, side);
  const branchSizedConfig = {
    ...config,
    rootNodeHeight: config.nodeHeight,
    subRootAsBranch: true
  };
  if (engine.id === "tree" || engine.id === "logic-tree" || !hasMixedSubtreeStructures(subRoot)) {
    return engine.calculate(subRoot, branchSizedConfig, subDir);
  }
  const nestedComposed = composeMixedSubtreeLayout({
    root: subRoot,
    config: branchSizedConfig,
    defaultBranchSide: side,
    hostFallbacks,
    runHostLayout: (proxyRoot, macroConfig) => engine.calculate(proxyRoot, macroConfig, subDir)
  });
  return nestedComposed ?? engine.calculate(subRoot, branchSizedConfig, subDir);
}
function translateSubtreeEdges(edges, dx, dy) {
  return edges.map((edge) => {
    if (edge.type === "fishbone" && edge.data) {
      const fb = edge.data;
      return {
        ...edge,
        data: {
          ...fb,
          ...typeof fb.spineJunctionX === "number" ? { spineJunctionX: fb.spineJunctionX + dx } : {},
          ...typeof fb.spineY === "number" ? { spineY: fb.spineY + dy } : {},
          ...typeof fb.ribAttachX === "number" ? { ribAttachX: fb.ribAttachX + dx } : {},
          ...typeof fb.ribHeaderAnchorX === "number" ? { ribHeaderAnchorX: fb.ribHeaderAnchorX + dx } : {},
          ...typeof fb.ribHeaderAnchorY === "number" ? { ribHeaderAnchorY: fb.ribHeaderAnchorY + dy } : {}
        }
      };
    }
    return edge;
  });
}
function composeMixedSubtreeLayout(params) {
  const { root, defaultBranchSide, runHostLayout, hostFallbacks } = params;
  if (!hasMixedSubtreeStructures(root)) {
    return null;
  }
  const effectiveConfig = applySpacingTierToConfig(params.config);
  const preparedById = /* @__PURE__ */ new Map();
  const macroWidths = {
    ...effectiveConfig.macroNodeWidths
  };
  const macroHeights = {
    ...effectiveConfig.measuredNodeHeights
  };
  const buildProxyTree = (node, depth, inheritedSide) => {
    if (depth > MAX_TREE_DEPTH || node.collapsed || !node.children || node.children.length === 0) {
      return node;
    }
    if (depth > 0 && isValidStructureClass(node.structureClass)) {
      const subEngine = resolveStructureEngine(node.structureClass, hostFallbacks);
      if (subEngine) {
        const candidateSide = depth === 1 && (node.preferredSide === "left" || node.preferredSide === "right") ? node.preferredSide : inheritedSide;
        const subResult = executeSubEngineBottomUp(
          node,
          subEngine,
          effectiveConfig,
          candidateSide,
          hostFallbacks
        );
        preparedById.set(node.id, {
          branchNode: node,
          engine: subEngine,
          initialSide: candidateSide,
          initialResult: subResult
        });
        macroWidths[node.id] = Math.max(effectiveConfig.nodeMinWidth, subResult.bounds.width);
        macroHeights[node.id] = Math.max(effectiveConfig.nodeHeight, subResult.bounds.height);
        return {
          ...node,
          collapsed: true
        };
      }
    }
    let anyChildChanged = false;
    const nextChildren = new Array(node.children.length);
    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      const childHintSide = depth === 0 && (child.preferredSide === "left" || child.preferredSide === "right") ? child.preferredSide : inheritedSide;
      const mapped = buildProxyTree(child, depth + 1, childHintSide);
      if (mapped !== child) {
        anyChildChanged = true;
      }
      nextChildren[i] = mapped;
    }
    return anyChildChanged ? { ...node, children: nextChildren } : node;
  };
  const proxyRoot = buildProxyTree(root, 0, defaultBranchSide);
  if (preparedById.size === 0) {
    return null;
  }
  const macroConfig = {
    ...effectiveConfig,
    measuredNodeHeights: macroHeights,
    macroNodeWidths: macroWidths
  };
  const outerResult = runHostLayout(proxyRoot, macroConfig);
  const mergedNodes = [];
  const mergedEdges = [...outerResult.edges];
  let truncated = Boolean(outerResult.bounds.truncated);
  for (let i = 0; i < outerResult.nodes.length; i++) {
    const outerNode = outerResult.nodes[i];
    const prepared = preparedById.get(outerNode.id);
    if (!prepared) {
      mergedNodes.push(outerNode);
      continue;
    }
    const outerData = outerNode.data ?? {};
    const outerSideRaw = outerData.side;
    const actualSide = outerSideRaw === "left" ? "left" : outerSideRaw === "right" ? "right" : outerData.targetPosition === "right" ? "left" : defaultBranchSide;
    const finalSubResult = actualSide !== prepared.initialSide && prepared.engine.directions.includes(actualSide) ? executeSubEngineBottomUp(
      prepared.branchNode,
      prepared.engine,
      effectiveConfig,
      actualSide,
      hostFallbacks
    ) : prepared.initialResult;
    if (finalSubResult.bounds.truncated) {
      truncated = true;
    }
    const macroX = outerNode.position.x;
    const macroY = outerNode.position.y;
    const macroW = outerNode.width ?? finalSubResult.bounds.width;
    const dx = actualSide === "left" && prepared.engine.directions.includes("left") ? macroX + macroW - finalSubResult.bounds.maxX : macroX - finalSubResult.bounds.minX;
    const dy = macroY - finalSubResult.bounds.minY;
    const baseLevel = typeof outerData.level === "number" ? outerData.level : 1;
    const outerTargetPos = outerData.targetPosition ?? (actualSide === "left" ? "right" : "left");
    for (let j = 0; j < finalSubResult.nodes.length; j++) {
      const subNode = finalSubResult.nodes[j];
      const subData = subNode.data ?? {};
      const isSubRoot = subNode.id === prepared.branchNode.id;
      const relLevel = typeof subData.level === "number" ? subData.level : j === 0 ? 0 : 1;
      const subSourcePos = subData.sourcePosition;
      const resolvedSubRootTarget = subSourcePos && subSourcePos === outerTargetPos ? "top" : outerTargetPos;
      mergedNodes.push({
        ...subNode,
        type: "branchNode",
        position: {
          x: subNode.position.x + dx,
          y: subNode.position.y + dy
        },
        data: {
          ...subData,
          isRoot: false,
          level: baseLevel + relLevel,
          ...outerSideRaw !== void 0 ? { side: actualSide } : {},
          ...isSubRoot ? {
            collapsed: false,
            targetPosition: resolvedSubRootTarget,
            forceBoxChrome: true
          } : {}
        }
      });
    }
    const shiftedEdges = translateSubtreeEdges(finalSubResult.edges, dx, dy);
    for (let e = 0; e < shiftedEdges.length; e++) {
      mergedEdges.push(shiftedEdges[e]);
    }
  }
  const finalBounds = {
    ...calculatePlacedNodesBounds(mergedNodes),
    ...truncated ? { truncated: true } : {}
  };
  return {
    nodes: mergedNodes,
    edges: mergedEdges,
    bounds: finalBounds
  };
}

class TreeLayoutEngine extends BaseLayoutEngine {
  id = "tree";
  name = "layouts.tree";
  nameEn = "layouts.tree";
  description = "layouts.treeDesc";
  category = "mindmap";
  directions = ["right", "left"];
  defaultDirection = "right";
  /**
   * 计算树形布局
   * @param root 根节点
   * @param config 布局配置
   * @param direction 布局方向（'left' 或 'right'）
   * @returns 布局结果
   */
  calculate(root, config = DEFAULT_LAYOUT_CONFIG, direction = this.defaultDirection) {
    root = normalizeLayoutRoot(root);
    config = applySpacingTierToConfig(config);
    const validDirection = this.getValidDirection(direction);
    const isLeftDirection = validDirection === "left";
    const mixedResult = composeMixedSubtreeLayout({
      root,
      config,
      defaultBranchSide: isLeftDirection ? "left" : "right",
      runHostLayout: (proxyRoot, macroConfig) => this.calculateCore(proxyRoot, macroConfig, isLeftDirection)
    });
    if (mixedResult) {
      return mixedResult;
    }
    return this.calculateCore(root, config, isLeftDirection);
  }
  calculateCore(root, config, isLeftDirection) {
    const nodes = [];
    const edges = [];
    let truncated = isTreeDepthExceeded(root);
    const layoutNode = (node, x, y, level, parentId) => {
      if (level > MAX_TREE_DEPTH) {
        console.warn(`[TreeLayoutEngine] Layout depth exceeds limit (${MAX_TREE_DEPTH})`);
        truncated = true;
        return config.nodeHeight;
      }
      const hasChildren = node.children && node.children.length > 0;
      const isCollapsed = node.collapsed;
      const isRootNode = level === 0;
      const nodeWidth = calculateNodeWidth(node, config, isRootNode);
      const nodeHeight = calculateNodeHeight(node, isRootNode, config);
      const nodeX = isLeftDirection && level > 0 ? x - nodeWidth : x;
      const sourcePosition = isLeftDirection ? "left" : "right";
      const targetPosition = isLeftDirection ? "right" : "left";
      nodes.push({
        id: node.id,
        type: level === 0 ? "rootNode" : "branchNode",
        position: { x: nodeX, y },
        width: nodeWidth,
        height: nodeHeight,
        data: {
          label: node.text || "",
          note: node.note,
          refs: node.refs,
          isRoot: level === 0,
          level,
          collapsed: !!node.collapsed,
          completed: !!node.completed,
          hasChildren,
          childCount: this.countAllDescendants(node),
          nodeId: node.id,
          style: node.style,
          blankedRanges: node.blankedRanges,
          sourcePosition,
          targetPosition: level === 0 ? void 0 : targetPosition
        }
      });
      if (parentId) {
        edges.push({
          id: `e-${parentId}-${node.id}`,
          source: parentId,
          target: node.id,
          type: "curved"
        });
      }
      if (!hasChildren || isCollapsed) {
        return nodeHeight;
      }
      const levelGap = getDepthHorizontalGap(config, level);
      const siblingGap = getDepthVerticalGap(config, level);
      let childX;
      if (isLeftDirection) {
        childX = nodeX - levelGap;
      } else {
        childX = x + nodeWidth + levelGap;
      }
      const subtreeHeights = node.children.map(
        (child) => calculateSubtreeHeight(child, config, false, level + 1)
      );
      const totalHeight = subtreeHeights.reduce(
        (sum, h, i) => sum + h + (i > 0 ? siblingGap : 0),
        0
      );
      let currentY = y + nodeHeight / 2 - totalHeight / 2;
      node.children.forEach((child, index) => {
        layoutNode(child, childX, currentY, level + 1, node.id);
        currentY += subtreeHeights[index] + siblingGap;
      });
      return Math.max(nodeHeight, totalHeight);
    };
    layoutNode(root, 0, 0, 0);
    const nodesById = new Map(nodes.map((node) => [node.id, node]));
    resolveSubtreeOverlaps(root, nodesById, config, true);
    recenterParents(root, nodesById, config, true);
    if (isCompactionEnabled(config)) {
      compactSiblingSubtrees(root, nodesById, config, true);
    }
    const bounds = {
      ...calculatePlacedNodesBounds(nodes),
      ...truncated ? { truncated: true } : {}
    };
    return { nodes, edges, bounds };
  }
}
registerStructureEngineFallback("tree", () => new TreeLayoutEngine());

function distributeBranches(children) {
  const left = [];
  const right = [];
  const load = { left: 0, right: 0 };
  for (const node of children) {
    if (node.preferredSide === "left" || node.preferredSide === "right") {
      load[node.preferredSide] += countSubtreeLeaves(node);
    }
  }
  for (const node of children) {
    let side = node.preferredSide;
    if (side !== "left" && side !== "right") {
      side = load.right <= load.left ? "right" : "left";
      load[side] += countSubtreeLeaves(node);
    }
    (side === "left" ? left : right).push(node);
  }
  return { left, right };
}

class LogicTreeLayoutEngine extends BaseLayoutEngine {
  id = "logic-tree";
  name = "layouts.logicTree";
  nameEn = "layouts.logicTree";
  description = "layouts.logicTreeDesc";
  category = "logic";
  directions = ["right", "left"];
  defaultDirection = "right";
  /**
   * 计算逻辑图树形布局
   * @param root 根节点
   * @param config 布局配置
   * @param direction 布局方向（'left' 或 'right'）
   * @returns 布局结果
   */
  calculate(root, config = DEFAULT_LAYOUT_CONFIG, direction = this.defaultDirection) {
    root = normalizeLayoutRoot(root);
    config = applySpacingTierToConfig(config);
    const validDirection = this.getValidDirection(direction);
    const isLeftDirection = validDirection === "left";
    const mixedResult = composeMixedSubtreeLayout({
      root,
      config,
      defaultBranchSide: isLeftDirection ? "left" : "right",
      runHostLayout: (proxyRoot, macroConfig) => this.calculateCore(proxyRoot, macroConfig, validDirection, isLeftDirection)
    });
    if (mixedResult) {
      return mixedResult;
    }
    return this.calculateCore(root, config, validDirection, isLeftDirection);
  }
  calculateCore(root, config, validDirection, isLeftDirection) {
    const nodes = [];
    const edges = [];
    let truncated = isTreeDepthExceeded(root);
    const layoutNode = (node, x, y, level, parentId) => {
      if (level > MAX_TREE_DEPTH) {
        console.warn(`[LogicTreeLayoutEngine] Layout depth exceeds limit (${MAX_TREE_DEPTH})`);
        truncated = true;
        return config.nodeHeight;
      }
      const hasChildren = node.children && node.children.length > 0;
      const isCollapsed = node.collapsed;
      const isRootNode = level === 0;
      const nodeWidth = calculateNodeWidth(node, config, isRootNode);
      const nodeHeight = calculateNodeHeight(node, isRootNode, config);
      const nodeX = isLeftDirection && level > 0 ? x - nodeWidth : x;
      const sourcePosition = isLeftDirection ? "left" : "right";
      const targetPosition = isLeftDirection ? "right" : "left";
      nodes.push({
        id: node.id,
        type: level === 0 ? "rootNode" : "branchNode",
        position: { x: nodeX, y },
        width: nodeWidth,
        height: nodeHeight,
        data: {
          label: node.text || "",
          note: node.note,
          refs: node.refs,
          isRoot: level === 0,
          level,
          collapsed: !!node.collapsed,
          completed: !!node.completed,
          hasChildren,
          childCount: this.countAllDescendants(node),
          nodeId: node.id,
          style: node.style,
          blankedRanges: node.blankedRanges,
          sourcePosition,
          targetPosition: level === 0 ? void 0 : targetPosition
        }
      });
      if (parentId) {
        edges.push({
          id: `e-${parentId}-${node.id}`,
          source: parentId,
          target: node.id,
          type: "orgchart",
          data: {
            direction: validDirection,
            railOffset: getDepthHorizontalGap(config, level - 1) / 2
          }
        });
      }
      if (!hasChildren || isCollapsed) {
        return nodeHeight;
      }
      const levelGap = getDepthHorizontalGap(config, level);
      const siblingGap = getDepthVerticalGap(config, level);
      let childX;
      if (isLeftDirection) {
        childX = nodeX - levelGap;
      } else {
        childX = x + nodeWidth + levelGap;
      }
      const subtreeHeights = node.children.map(
        (child) => calculateSubtreeHeight(child, config, false, level + 1)
      );
      const totalHeight = subtreeHeights.reduce(
        (sum, h, i) => sum + h + (i > 0 ? siblingGap : 0),
        0
      );
      let currentY = y + nodeHeight / 2 - totalHeight / 2;
      node.children.forEach((child, index) => {
        layoutNode(child, childX, currentY, level + 1, node.id);
        currentY += subtreeHeights[index] + siblingGap;
      });
      return Math.max(nodeHeight, totalHeight);
    };
    layoutNode(root, 0, 0, 0);
    const nodesById = new Map(nodes.map((node) => [node.id, node]));
    resolveSubtreeOverlaps(root, nodesById, config, true);
    recenterParents(root, nodesById, config, true);
    const bounds = {
      ...calculatePlacedNodesBounds(nodes),
      ...truncated ? { truncated: true } : {}
    };
    return { nodes, edges, bounds };
  }
}
registerStructureEngineFallback("logic-tree", () => new LogicTreeLayoutEngine());

class BalancedLayoutEngine extends BaseLayoutEngine {
  id = "balanced";
  name = "layouts.balanced";
  nameEn = "layouts.balanced";
  description = "layouts.balancedDesc";
  category = "mindmap";
  directions = ["both"];
  defaultDirection = "both";
  /**
   * 计算平衡布局
   * @param root 根节点
   * @param config 布局配置
   * @param _direction 布局方向（平衡布局始终使用 'both'）
   * @returns 布局结果
   */
  calculate(root, config = DEFAULT_LAYOUT_CONFIG, _direction = this.defaultDirection) {
    root = normalizeLayoutRoot(root);
    config = applySpacingTierToConfig(config);
    const mixedResult = composeMixedSubtreeLayout({
      root,
      config,
      defaultBranchSide: "right",
      runHostLayout: (proxyRoot, macroConfig) => this.calculateCore(proxyRoot, macroConfig)
    });
    if (mixedResult) {
      return mixedResult;
    }
    return this.calculateCore(root, config);
  }
  calculateCore(root, config) {
    const nodes = [];
    const edges = [];
    let truncated = isTreeDepthExceeded(root);
    const rootWidth = calculateNodeWidth(root, config, true);
    const rootHeight = calculateNodeHeight(root, true, config);
    nodes.push({
      id: root.id,
      type: "rootNode",
      position: { x: 0, y: 0 },
      width: rootWidth,
      height: rootHeight,
      data: {
        label: root.text || "",
        note: root.note,
        refs: root.refs,
        isRoot: true,
        level: 0,
        collapsed: false,
        completed: !!root.completed,
        hasChildren: root.children.length > 0,
        childCount: this.countAllDescendants(root),
        nodeId: root.id,
        side: "center",
        style: root.style,
        blankedRanges: root.blankedRanges,
        sourcePosition: "both"
        // 根节点需要左右都有 Handle
      }
    });
    if (root.collapsed || root.children.length === 0) {
      return {
        nodes,
        edges,
        bounds: {
          minX: 0,
          minY: 0,
          maxX: rootWidth,
          maxY: rootHeight,
          width: rootWidth,
          height: rootHeight,
          ...truncated ? { truncated: true } : {}
        }
      };
    }
    const { left, right } = distributeBranches(root.children);
    const layoutSide = (children, side, startX) => {
      if (children.length === 0) return;
      const subtreeHeights = children.map(
        (child) => calculateSubtreeHeight(child, config, false, 1)
      );
      const totalHeight = subtreeHeights.reduce(
        (sum, h, i) => sum + h + (i > 0 ? config.verticalGap : 0),
        0
      );
      let currentY = rootHeight / 2 - totalHeight / 2;
      children.forEach((child, index) => {
        layoutSubtree(child, startX, currentY, 1, root.id, side);
        currentY += subtreeHeights[index] + config.verticalGap;
      });
    };
    const layoutSubtree = (node, x, y, level, parentId, side) => {
      if (level > MAX_TREE_DEPTH) {
        console.warn(`[BalancedLayoutEngine] Layout depth exceeds limit (${MAX_TREE_DEPTH})`);
        truncated = true;
        return config.nodeHeight;
      }
      const hasChildren = node.children && node.children.length > 0;
      const nodeWidth = calculateNodeWidth(node, config);
      const nodeHeight = calculateNodeHeight(node, false, config);
      const nodeX = side === "left" ? x - nodeWidth : x;
      const sourcePosition = side === "left" ? "left" : "right";
      const targetPosition = side === "left" ? "right" : "left";
      nodes.push({
        id: node.id,
        type: "branchNode",
        position: { x: nodeX, y },
        width: nodeWidth,
        height: nodeHeight,
        data: {
          label: node.text || "",
          note: node.note,
          refs: node.refs,
          isRoot: false,
          level,
          collapsed: !!node.collapsed,
          completed: !!node.completed,
          // 折叠节点也要保留 hasChildren=true，展开按钮/子数徽章依赖它（与 Tree/OrgChart 语义一致）
          hasChildren,
          childCount: this.countAllDescendants(node),
          nodeId: node.id,
          side,
          style: node.style,
          blankedRanges: node.blankedRanges,
          sourcePosition,
          targetPosition
        }
      });
      const isConnectingToRoot = parentId === root.id;
      edges.push({
        id: `e-${parentId}-${node.id}`,
        source: parentId,
        target: node.id,
        type: "curved",
        sourceHandle: isConnectingToRoot ? side : void 0
      });
      if (!hasChildren || node.collapsed) {
        return nodeHeight;
      }
      const levelGap = getDepthHorizontalGap(config, level);
      const siblingGap = getDepthVerticalGap(config, level);
      const childX = side === "right" ? nodeX + nodeWidth + levelGap : nodeX - levelGap;
      const subtreeHeights = node.children.map(
        (child) => calculateSubtreeHeight(child, config, false, level + 1)
      );
      const totalHeight = subtreeHeights.reduce(
        (sum, h, i) => sum + h + (i > 0 ? siblingGap : 0),
        0
      );
      let currentY = y + nodeHeight / 2 - totalHeight / 2;
      node.children.forEach((child, index) => {
        layoutSubtree(child, childX, currentY, level + 1, node.id, side);
        currentY += subtreeHeights[index] + siblingGap;
      });
      return Math.max(nodeHeight, totalHeight);
    };
    if (left.length > 0) {
      const leftAnchorX = -config.horizontalGap;
      layoutSide(left, "left", leftAnchorX);
    }
    if (right.length > 0) {
      const rightX = rootWidth + config.horizontalGap;
      layoutSide(right, "right", rightX);
    }
    const nodesById = new Map(nodes.map((node) => [node.id, node]));
    resolveSubtreeOverlaps(root, nodesById, config, true);
    recenterParents(root, nodesById, config, true);
    if (isCompactionEnabled(config)) {
      compactSiblingSubtrees(root, nodesById, config, true);
    }
    const bounds = {
      ...calculatePlacedNodesBounds(nodes),
      ...truncated ? { truncated: true } : {}
    };
    return { nodes, edges, bounds };
  }
}

class LogicBalancedLayoutEngine extends BaseLayoutEngine {
  id = "logic-balanced";
  name = "layouts.logicBalanced";
  nameEn = "layouts.logicBalanced";
  description = "layouts.logicBalancedDesc";
  category = "logic";
  directions = ["both"];
  defaultDirection = "both";
  /**
   * 计算逻辑图平衡布局
   * @param root 根节点
   * @param config 布局配置
   * @param _direction 布局方向（平衡布局始终使用 'both'）
   * @returns 布局结果
   */
  calculate(root, config = DEFAULT_LAYOUT_CONFIG, _direction = this.defaultDirection) {
    root = normalizeLayoutRoot(root);
    config = applySpacingTierToConfig(config);
    const mixedResult = composeMixedSubtreeLayout({
      root,
      config,
      defaultBranchSide: "right",
      runHostLayout: (proxyRoot, macroConfig) => this.calculateCore(proxyRoot, macroConfig)
    });
    if (mixedResult) {
      return mixedResult;
    }
    return this.calculateCore(root, config);
  }
  calculateCore(root, config) {
    const nodes = [];
    const edges = [];
    let truncated = isTreeDepthExceeded(root);
    const rootWidth = calculateNodeWidth(root, config, true);
    const rootHeight = calculateNodeHeight(root, true, config);
    nodes.push({
      id: root.id,
      type: "rootNode",
      position: { x: 0, y: 0 },
      width: rootWidth,
      height: rootHeight,
      data: {
        label: root.text || "",
        note: root.note,
        refs: root.refs,
        isRoot: true,
        level: 0,
        collapsed: false,
        completed: !!root.completed,
        hasChildren: root.children.length > 0,
        childCount: this.countAllDescendants(root),
        nodeId: root.id,
        side: "center",
        style: root.style,
        blankedRanges: root.blankedRanges,
        sourcePosition: "both"
        // 根节点需要左右都有 Handle
      }
    });
    if (root.collapsed || root.children.length === 0) {
      return {
        nodes,
        edges,
        bounds: {
          minX: 0,
          minY: 0,
          maxX: rootWidth,
          maxY: rootHeight,
          width: rootWidth,
          height: rootHeight,
          ...truncated ? { truncated: true } : {}
        }
      };
    }
    const { left, right } = distributeBranches(root.children);
    const layoutSide = (children, side, startX) => {
      if (children.length === 0) return;
      const subtreeHeights = children.map(
        (child) => calculateSubtreeHeight(child, config, false, 1)
      );
      const totalHeight = subtreeHeights.reduce(
        (sum, h, i) => sum + h + (i > 0 ? config.verticalGap : 0),
        0
      );
      let currentY = rootHeight / 2 - totalHeight / 2;
      children.forEach((child, index) => {
        layoutSubtree(child, startX, currentY, 1, root.id, side);
        currentY += subtreeHeights[index] + config.verticalGap;
      });
    };
    const layoutSubtree = (node, x, y, level, parentId, side) => {
      if (level > MAX_TREE_DEPTH) {
        console.warn(`[LogicBalancedLayoutEngine] Layout depth exceeds limit (${MAX_TREE_DEPTH})`);
        truncated = true;
        return config.nodeHeight;
      }
      const hasChildren = node.children && node.children.length > 0;
      const nodeWidth = calculateNodeWidth(node, config);
      const nodeHeight = calculateNodeHeight(node, false, config);
      const nodeX = side === "left" ? x - nodeWidth : x;
      const sourcePosition = side === "left" ? "left" : "right";
      const targetPosition = side === "left" ? "right" : "left";
      nodes.push({
        id: node.id,
        type: "branchNode",
        position: { x: nodeX, y },
        width: nodeWidth,
        height: nodeHeight,
        data: {
          label: node.text || "",
          note: node.note,
          refs: node.refs,
          isRoot: false,
          level,
          collapsed: !!node.collapsed,
          completed: !!node.completed,
          // 折叠节点也要保留 hasChildren=true，展开按钮/子数徽章依赖它（与 Tree/OrgChart 语义一致）
          hasChildren,
          childCount: this.countAllDescendants(node),
          nodeId: node.id,
          side,
          style: node.style,
          blankedRanges: node.blankedRanges,
          sourcePosition,
          targetPosition
        }
      });
      const isConnectingToRoot = parentId === root.id;
      edges.push({
        id: `e-${parentId}-${node.id}`,
        source: parentId,
        target: node.id,
        type: "orgchart",
        sourceHandle: isConnectingToRoot ? side : void 0,
        data: {
          direction: side,
          railOffset: getDepthHorizontalGap(config, level - 1) / 2
        }
      });
      if (!hasChildren || node.collapsed) {
        return nodeHeight;
      }
      const levelGap = getDepthHorizontalGap(config, level);
      const siblingGap = getDepthVerticalGap(config, level);
      const childX = side === "right" ? nodeX + nodeWidth + levelGap : nodeX - levelGap;
      const subtreeHeights = node.children.map(
        (child) => calculateSubtreeHeight(child, config, false, level + 1)
      );
      const totalHeight = subtreeHeights.reduce(
        (sum, h, i) => sum + h + (i > 0 ? siblingGap : 0),
        0
      );
      let currentY = y + nodeHeight / 2 - totalHeight / 2;
      node.children.forEach((child, index) => {
        layoutSubtree(child, childX, currentY, level + 1, node.id, side);
        currentY += subtreeHeights[index] + siblingGap;
      });
      return Math.max(nodeHeight, totalHeight);
    };
    if (left.length > 0) {
      const leftAnchorX = -config.horizontalGap;
      layoutSide(left, "left", leftAnchorX);
    }
    if (right.length > 0) {
      const rightX = rootWidth + config.horizontalGap;
      layoutSide(right, "right", rightX);
    }
    const nodesById = new Map(nodes.map((node) => [node.id, node]));
    resolveSubtreeOverlaps(root, nodesById, config, true);
    recenterParents(root, nodesById, config, true);
    const bounds = {
      ...calculatePlacedNodesBounds(nodes),
      ...truncated ? { truncated: true } : {}
    };
    return { nodes, edges, bounds };
  }
}

function enhanceRegisteredEngine(engine) {
  const rawCalculate = engine.calculate.bind(engine);
  engine.calculate = (root, config = DEFAULT_LAYOUT_CONFIG, direction = engine.defaultDirection) => {
    const scaledConfig = applySpacingTierToConfig(config);
    const defaultBranchSide = direction === "left" ? "left" : "right";
    const mixed = composeMixedSubtreeLayout({
      root,
      config: scaledConfig,
      defaultBranchSide,
      runHostLayout: (proxyRoot, macroConfig) => rawCalculate(proxyRoot, macroConfig, direction)
    });
    return mixed ?? rawCalculate(root, scaledConfig, direction);
  };
  return engine;
}
const treeLayout = new TreeLayoutEngine();
const balancedLayout = new BalancedLayoutEngine();
const logicTreeLayout = new LogicTreeLayoutEngine();
const logicBalancedLayout = new LogicBalancedLayoutEngine();
const verticalOrgChart = enhanceRegisteredEngine(new VerticalOrgChartEngine());
const horizontalOrgChart = enhanceRegisteredEngine(new HorizontalOrgChartEngine());
const timelineLayout = enhanceRegisteredEngine(new TimelineLayoutEngine());
const fishboneLayout = enhanceRegisteredEngine(new FishboneLayoutEngine());
function registerBuiltinLayouts() {
  LayoutRegistry.register(treeLayout);
  LayoutRegistry.register(balancedLayout);
  LayoutRegistry.register(logicTreeLayout);
  LayoutRegistry.register(logicBalancedLayout);
  LayoutRegistry.register(verticalOrgChart);
  LayoutRegistry.register(horizontalOrgChart);
  LayoutRegistry.register(timelineLayout);
  LayoutRegistry.register(fishboneLayout);
}

function ensureWorkerLayoutsRegistered() {
  if (LayoutRegistry.size < 8 || !LayoutRegistry.has("fishbone")) {
    registerBuiltinLayouts();
  }
}
function executeMindMapLayoutWorkerTask(request) {
  const { requestId, root, layoutId, direction, config } = request;
  try {
    ensureWorkerLayoutsRegistered();
    const engine = LayoutRegistry.get(layoutId) ?? LayoutRegistry.get("tree");
    if (!engine) {
      return {
        requestId,
        error: `Layout engine "${layoutId}" is not registered`
      };
    }
    const effectiveConfig = applySpacingTierToConfig(config ?? DEFAULT_LAYOUT_CONFIG);
    const validDirection = engine.directions.includes(direction) ? direction : engine.defaultDirection;
    const result = engine.calculate(root, effectiveConfig, validDirection);
    return { requestId, result };
  } catch (err) {
    return {
      requestId,
      error: err instanceof Error ? err.message : String(err)
    };
  }
}
const isDedicatedWorkerContext = typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope || typeof window === "undefined" && typeof self !== "undefined" && typeof self.postMessage === "function";
if (isDedicatedWorkerContext) {
  const workerScope = self;
  workerScope.onmessage = (event) => {
    const response = executeMindMapLayoutWorkerTask(event.data);
    workerScope.postMessage(response);
  };
}
