const MODEL_CATALOG = Object.freeze([
  {
    id: "gemma4-e2b-it", label: "Gemma 4 E2B IT", company: "Google", companyRank: 1, releaseRank: 4, params: 2.3,
    ollamaTag: "gemma4:e2b-it-q4_K_M", localPrefixes: ["gemma4:e2b-it"], size: "4.6 GB", source: "https://huggingface.co/google/gemma-4-E2B-it",
    logo: "https://cdn-avatars.huggingface.co/v1/production/uploads/5dd96eb166059660ed1ee413/WtA3YYitedOr9n02eHfJe.png",
    description: "Small instruction-tuned model for text, images, and audio, with an optional thinking mode.", tags: ["Thinking", "Vision", "Audio", "Tools"],
  },
  {
    id: "lfm3", label: "LFM 3 1.7B", company: "Liquid AI", companyRank: 2, releaseRank: 3, params: 1.7,
    ollamaTag: "lfm3", localPrefixes: ["lfm3"], size: "1.1–1.7 GB", source: "https://ollama.com/library/lfm3",
    logo: "https://cdn-avatars.huggingface.co/v1/production/uploads/61b8e2ba285851687028d395/EsTgVtnM2IqVRKgPdfqcB.png",
    description: "Compact text model built for local agents, tool calls, and structured output.", tags: ["Thinking", "Tools", "Fast", "Efficient"],
  },
  {
    id: "lfm25-vl-3b", label: "LFM 2.5 VL 3B", company: "Liquid AI", companyRank: 2, releaseRank: 2, params: 3,
    ollamaTag: "hf.co/LiquidAI/LFM2.5-VL-3B-GGUF:Q4_K_M", localPrefixes: ["hf.co/liquidai/lfm2.5-vl-3b-gguf"], size: "1.67 GB", source: "https://huggingface.co/LiquidAI/LFM2.5-VL-3B",
    logo: "https://cdn-avatars.huggingface.co/v1/production/uploads/61b8e2ba285851687028d395/EsTgVtnM2IqVRKgPdfqcB.png",
    description: "Edge-focused vision model for understanding images, screenshots, and documents.", tags: ["Vision", "Fast", "Efficient", "Multilingual"],
  },
  {
    id: "ternary-bonsai2-4b", label: "Ternary Bonsai 2 4B", company: "Prism ML", companyRank: 3, releaseRank: 2, params: 4,
    ollamaTag: "hf.co/prism-ml/Ternary-Bonsai-2-4B-gguf:Ternary-Bonsai-2-4B-Q2_0.gguf", localPrefixes: ["hf.co/prism-ml/ternary-bonsai-2-4b-gguf"], size: "1.58 GB", source: "https://huggingface.co/prism-ml/Ternary-Bonsai-2-4B-gguf",
    logo: "https://cdn-avatars.huggingface.co/v1/production/uploads/6920b71747acb07530915d41/mEaEo0tgAYZn-NB6S-nuP.png",
    description: "Ternary 4B vision model derived from Qwen 3.5, with a large context window.", tags: ["Vision", "Efficient", "Ternary", "Thinking"],
  },
  {
    id: "ternary-bonsai2-2b", label: "Ternary Bonsai 2 2B", company: "Prism ML", companyRank: 3, releaseRank: 2, params: 2,
    ollamaTag: "hf.co/prism-ml/Ternary-Bonsai-2-2B-gguf:Ternary-Bonsai-2-2B-Q2_0.gguf", localPrefixes: ["hf.co/prism-ml/ternary-bonsai-2-2b-gguf"], size: "910 MB", source: "https://huggingface.co/prism-ml/Ternary-Bonsai-2-2B-gguf",
    logo: "https://cdn-avatars.huggingface.co/v1/production/uploads/6920b71747acb07530915d41/mEaEo0tgAYZn-NB6S-nuP.png",
    description: "Compact Qwen 3.5 based vision model, packed into low-bit ternary weights.", tags: ["Vision", "Fast", "Efficient", "Ternary"],
  },
  {
    id: "ternary-bonsai-8b", label: "Ternary Bonsai 8B", company: "Prism ML", companyRank: 3, releaseRank: 1, params: 8,
    ollamaTag: "hf.co/prism-ml/Ternary-Bonsai-8B-gguf:Ternary-Bonsai-8B-Q2_0_g64.gguf", localPrefixes: ["hf.co/prism-ml/ternary-bonsai-8b-gguf:ternary-bonsai-8b-q2_0_g64.gguf"], size: "2.31 GB", source: "https://huggingface.co/prism-ml/Ternary-Bonsai-8B-gguf",
    logo: "https://cdn-avatars.huggingface.co/v1/production/uploads/6920b71747acb07530915d41/mEaEo0tgAYZn-NB6S-nuP.png",
    description: "An 8B text model compressed to ternary Q2_0 (g64) weights for a smaller local footprint.", tags: ["Reasoning", "Efficient", "Ternary"],
  },
  {
    id: "qwen35-2b", label: "Qwen 3.5 2B", company: "Qwen", companyRank: 4, releaseRank: 3, params: 2,
    ollamaTag: "qwen3.5:2b", localPrefixes: ["qwen3.5:2b"], size: "2.7–3.1 GB", source: "https://huggingface.co/Qwen/Qwen3.5-2B",
    logo: "https://cdn-avatars.huggingface.co/v1/production/uploads/6215ca5692c0ecfba9186921/hrRM50-6XcdWgg2AKpENG.jpeg",
    description: "Small multimodal model for text, images, tool use, and configurable thinking.", tags: ["Thinking", "Vision", "Tools", "Efficient"],
  },
  {
    id: "qwen35-08b", label: "Qwen 3.5 0.8B", company: "Qwen", companyRank: 4, releaseRank: 3, params: 0.8,
    ollamaTag: "qwen3.5:0.8b", localPrefixes: ["qwen3.5:0.8b"], size: "1.2–1.3 GB", source: "https://huggingface.co/Qwen/Qwen3.5-0.8B",
    logo: "https://cdn-avatars.huggingface.co/v1/production/uploads/6215ca5692c0ecfba9186921/hrRM50-6XcdWgg2AKpENG.jpeg",
    description: "The smallest Qwen 3.5 option for quick multimodal tasks and lightweight devices.", tags: ["Thinking", "Vision", "Fast", "Efficient"],
  },
]);

const LEGACY_MODELS = [
  {
    id: "qwen3-4b", label: "Qwen 3 4B", company: "Qwen", companyRank: 4, releaseRank: 2, params: 4,
    ollamaTag: "qwen3:4b", apiTag: "qwen3:4b", localPrefixes: ["qwen3:4b"], size: "Installed",
    source: "https://ollama.com/library/qwen3", logo: "https://cdn-avatars.huggingface.co/v1/production/uploads/6215ca5692c0ecfba9186921/hrRM50-6XcdWgg2AKpENG.jpeg",
    description: "Legacy Qwen 3 model available on this Ollama installation.", tags: ["Thinking", "Tools", "Legacy"], legacy: true,
  },
];

const CONFIG = {
  appName: "SLM 1.0",
  modelName: "LFM 3",
  models: [
    { ...MODEL_CATALOG.find((model) => model.id === "lfm3"), apiTag: "lfm3" },
    ...MODEL_CATALOG.filter((model) => model.id !== "lfm3").map((model) => ({ ...model, apiTag: model.ollamaTag })),
    ...LEGACY_MODELS,
  ],
  backend: {
    protocol: "ollama", // "ollama" | "openai"
    ollamaBaseUrl: "http://localhost:11434",
    ollamaModelTag: "lfm3",
    ollamaChatEndpoint: "/api/chat",
    ollamaTagsEndpoint: "/api/tags",
    apiBaseUrl: "http://localhost:8000/v1",
    apiModelTag: "lfm3",
    apiEndpoint: "/chat/completions",
    healthEndpoint: "/models",
    apiKey: "",
    persistApiKey: false,
  },
  stream: true,
  temperature: 0.7,
  topP: 0.95,
  requestTimeoutMs: 120000,
  storage: {
    prefix: "slm_1_0_",
    chatsKey: "chats_v1",
    settingsKey: "settings_v1",
    draftKey: "draft_v1",
    artifactWidthKey: "artifact_width_v1",
    maxPersistedChats: 100,
  },
  ui: {
    greetingModes: {
      morning: "Morning notes",
      afternoon: "Afternoon notes",
      evening: "Evening notes",
      late: "Late notes",
    },
    starterPromptSets: [
      [
        "Can you summarize this PDF into clear decision bullets?",
        "Can you review this screenshot for spacing and contrast?",
        "Can you help me plan a good next step?",
      ],
      [
        "Can you explain a tricky idea in plain language?",
        "Can you help me compare two options?",
        "Can you turn these notes into an action plan?",
      ],
      [
        "Can you brainstorm a fresh approach?",
        "Can you find patterns in this information?",
        "Can you help me draft a clear message?",
      ],
    ],
    autoScrollThresholdPx: 96,
    toastDurationMs: 3600,
  },
  limits: {
    maxAttachments: 6,
    maxImageBytes: 10 * 1024 * 1024,
    maxPdfBytes: 25 * 1024 * 1024,
    maxPdfCharsPerFile: 60000,
    maxTotalContextChars: 120000,
    allowedImageTypes: ["image/png", "image/jpeg", "image/webp", "image/gif"],
    allowedPdfTypes: ["application/pdf"],
  },
  pdfJs: {
    workerSrc: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs",
    maxPagesToExtract: 100,
  },
  systemPrompts: {
    chat: "You are LFM 3 running inside SLM 1.0. Be clear, direct, and concise.",
    notes: "You are LFM 3 running inside SLM 1.0. Respond in clean, structured markdown notes with crisp headings and bullets.",
  },
};

const ICON_SYMBOLS = Object.freeze({
  settings: "#hugeicon-settings", copy: "#hugeicon-copy", edit: "#hugeicon-edit",
  refresh: "#hugeicon-refresh", arrowUp: "#hugeicon-arrow-up", arrowDown: "#hugeicon-arrow-down",
  arrowUpRight: "#hugeicon-arrow-up-right", add: "#hugeicon-add", close: "#hugeicon-cancel",
  attach: "#hugeicon-attachment", tick: "#hugeicon-tick", stop: "#hugeicon-stop",
  delete: "#hugeicon-delete", download: "#hugeicon-download", pin: "#hugeicon-pin",
});

/* State and persistence: all app data moves through this small store. */
const Store = (() => {
  const key = (name) => CONFIG.storage.prefix + name;
  const read = (name, fallback) => {
    try { const raw = localStorage.getItem(key(name)); return raw ? JSON.parse(raw) : fallback; }
    catch (_) { return fallback; }
  };
  const write = (name, value) => localStorage.setItem(key(name), JSON.stringify(value));
  const loadedSettings = read(CONFIG.storage.settingsKey, {});
  const DEPRECATED_TAGS = {
    "hf.co/prism-ml/ternary-bonsai-8b-gguf:ternary-bonsai-8b-q2_0.gguf": "hf.co/prism-ml/Ternary-Bonsai-8B-gguf:Ternary-Bonsai-8B-Q2_0_g64.gguf",
  };
  const migrateTag = (tag) => DEPRECATED_TAGS[String(tag || "").trim().toLowerCase()] || tag;
  const selectedModel = CONFIG.models.find((model) => model.id === loadedSettings.modelId) || CONFIG.models[0];
  CONFIG.modelName = selectedModel.label;
  const settings = {
    modelId: selectedModel.id,
    protocol: loadedSettings.protocol || CONFIG.backend.protocol,
    ollamaBaseUrl: loadedSettings.ollamaBaseUrl || CONFIG.backend.ollamaBaseUrl,
    ollamaModelTag: migrateTag(loadedSettings.ollamaModelTag) || selectedModel.ollamaTag,
    apiBaseUrl: loadedSettings.apiBaseUrl || CONFIG.backend.apiBaseUrl,
    apiModelTag: migrateTag(loadedSettings.apiModelTag) || selectedModel.apiTag,
    apiKey: typeof loadedSettings.apiKey === "string" ? loadedSettings.apiKey : CONFIG.backend.apiKey,
    persistApiKey: loadedSettings.persistApiKey === true,
    temperature: Number.isFinite(Number(loadedSettings.temperature)) ? Number(loadedSettings.temperature) : CONFIG.temperature,
    topP: Number.isFinite(Number(loadedSettings.topP)) ? Number(loadedSettings.topP) : CONFIG.topP,
  };
  Object.assign(CONFIG.backend, {
    protocol: settings.protocol, ollamaBaseUrl: settings.ollamaBaseUrl,
    ollamaModelTag: settings.ollamaModelTag, apiBaseUrl: settings.apiBaseUrl,
    apiModelTag: settings.apiModelTag,
    apiKey: settings.apiKey, persistApiKey: settings.persistApiKey,
  });
  CONFIG.temperature = settings.temperature;
  CONFIG.topP = settings.topP;

  const chats = read(CONFIG.storage.chatsKey, []);
  const savedArtifactWidth = read(CONFIG.storage.artifactWidthKey, null);
  return {
    state: {
      chats: Array.isArray(chats) ? chats.filter((chat) => chat && Array.isArray(chat.messages)) : [],
      currentChatId: null,
      mode: "chat",
      attachments: [],
      busy: false,
      activeController: null,
      abortReason: "",
      search: "",
      autoScroll: true,
      renameId: null,
      editTargetId: null,
      lastCreatedCodeId: 0,
      codeBlocks: new Map(),
      artifactOpen: false,
      artifactCodeId: null,
      artifactHtml: "",
      artifactWidth: Number.isFinite(savedArtifactWidth) && savedArtifactWidth > 0 ? savedArtifactWidth : null,
      artifactExpanded: false,
      previewAttachment: null,
      toasts: new Set(),
      attachmentsLoading: false,
      pendingImports: 0,
      temporaryActive: false,
      temporaryLeaving: false,
      temporaryChat: null,
      temporaryReturn: null,
      view: "chat",
      localModelTags: null,
      localModelSizes: {},
      modelManager: { loading: false, error: "", query: "", taskById: {}, errorById: {} },
    },
    settings,
    saveChats() {
      const sorted = [...this.state.chats].sort((a, b) => Number(a.createdAt) - Number(b.createdAt));
      while (sorted.length > CONFIG.storage.maxPersistedChats) {
        const index = sorted.findIndex((chat) => !chat.pinned);
        if (index < 0) break;
        sorted.splice(index, 1);
      }
      this.state.chats = sorted;
      try { write(CONFIG.storage.chatsKey, sorted); }
      catch (error) {
        if (error?.name !== "QuotaExceededError" && error?.code !== 22) {
          toast("Local storage is unavailable. Chats will stay in this tab.", true);
          return;
        }
        const compact = sorted.map((chat) => ({
          ...chat,
          messages: chat.messages.map((message) => ({
            ...message,
            attachments: (message.attachments || []).map((attachment) => ({ ...attachment, dataUrl: "", persistedPreviewOmitted: Boolean(attachment.dataUrl) })),
          })),
        }));
        try { write(CONFIG.storage.chatsKey, compact); toast("Storage is full. Image previews were omitted from saved history."); }
        catch (secondError) { toast("Local storage is full. This session still works, but recent changes could not be saved.", true); }
      }
      this.state.chats = this.state.chats.filter((chat) => sorted.some((item) => item.id === chat.id));
    },
    saveSettings() {
      const saved = { ...this.settings };
      if (!saved.persistApiKey) saved.apiKey = "";
      try { write(CONFIG.storage.settingsKey, saved); }
      catch (error) { toast("Could not save settings to local storage.", true); }
    },
    saveDraft(text) {
      if (this.state.temporaryActive) return;
      try { write(CONFIG.storage.draftKey, { text, mode: this.state.mode }); } catch (_) { /* Draft is optional. */ }
    },
    saveArtifactWidth(width) {
      try { write(CONFIG.storage.artifactWidthKey, width); } catch (_) { /* Width preference is optional. */ }
    },
    get currentChat() {
      if (this.state.temporaryActive) return this.state.temporaryChat;
      return this.state.chats.find((chat) => chat.id === this.state.currentChatId) || null;
    },
  };
})();
const state = Store.state;

/* Tiny DOM helpers. Dynamic user content is assigned with textContent, never parsed as HTML. */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const make = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
const SVG_NS = "http://www.w3.org/2000/svg";
function appendIcon(parent, name, extraClass = "") {
  const symbol = ICON_SYMBOLS[name];
  if (!symbol) return;
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", `hugeicon action-icon${extraClass ? ` ${extraClass}` : ""}`);
  svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(SVG_NS, "use"); use.setAttribute("href", symbol); svg.append(use); parent.append(svg);
}
function iconMarkup(name) {
  const symbol = ICON_SYMBOLS[name];
  return symbol ? `<svg class="hugeicon action-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="${symbol}"></use></svg>` : "";
}
function makeIconButton(className, action, dataKey, dataValue, label, icon, showLabel = true) {
  const button = make("button", className); button.type = "button"; button.dataset.action = action;
  if (dataKey) button.dataset[dataKey] = dataValue;
  button.setAttribute("aria-label", label); button.title = label; appendIcon(button, icon);
  if (showLabel) button.append(make("span", "action-label", label));
  return button;
}
const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const textDate = (stamp) => new Date(stamp).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });
const formatBytes = (bytes) => bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

function toast(message, isError = false) {
  const item = make("div", `toast${isError ? " error" : ""}`, message);
  $("#toast-region").append(item);
  setTimeout(() => item.remove(), CONFIG.ui.toastDurationMs);
}

function updateComposerAction() {
  const button = $("#send-button");
  const status = state.busy ? "stop" : state.pendingImports > 0 ? "reading" : "send";
  button.dataset.action = status === "stop" ? "stop" : "send";
  button.replaceChildren();
  if (status === "send") appendIcon(button, "arrowUp", "state-icon");
  else if (status === "stop") appendIcon(button, "stop", "state-icon");
  else button.append(make("span", "reading-dots", "reading..."));
  button.disabled = status === "reading";
  button.classList.toggle("is-stop", status === "stop");
  button.classList.toggle("is-reading", status === "reading");
  button.setAttribute("aria-label", status === "stop" ? "Stop generating" : status === "reading" ? "Reading attachments" : "Send message");
  button.title = status === "stop" ? "Stop generating" : status === "reading" ? "Reading attachments" : "Send (Enter)";
  $("#activity-indicator").classList.toggle("hidden", state.pendingImports === 0);
}

/* Safe Markdown subset. Raw HTML is escaped before it can enter the DOM. */
const Markdown = (() => {
  function inline(source) {
    const code = [];
    let value = escapeHTML(source).replace(/`([^`]+)`/g, (_, content) => {
      const token = `\u0000I${code.length}\u0000`;
      code.push(`<code>${content}</code>`);
      return token;
    });
    value = value.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, url) => {
      const decoded = url.replace(/&amp;/g, "&").trim();
      if (!/^(https?:\/\/|mailto:)/i.test(decoded)) return label;
      const safe = escapeHTML(decoded);
      return `<a href="${safe}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    });
    value = value.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/__(.+?)__/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>")
      .replace(/~~(.+?)~~/g, "<del>$1</del>");
    return value.replace(/\u0000I(\d+)\u0000/g, (_, index) => code[Number(index)] || "");
  }
  function cells(line) { return line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()); }
  function render(source) {
    const lines = String(source || "").replace(/\r/g, "").split("\n");
    const output = [];
    let paragraph = [];
    let listType = "";
    let listItems = [];
    const flushParagraph = () => { if (paragraph.length) { output.push(`<p>${paragraph.map(inline).join("<br>")}</p>`); paragraph = []; } };
    const flushList = () => { if (listItems.length) { output.push(`<${listType}>${listItems.map((item) => `<li>${inline(item)}</li>`).join("")}</${listType}>`); listItems = []; listType = ""; } };
    const isTableSeparator = (line) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index];
      const fence = line.match(/^\s*```\s*([\w+-]*)\s*$/);
      if (fence) {
        flushParagraph(); flushList();
        const codeLines = [];
        index += 1;
        while (index < lines.length && !/^\s*```\s*$/.test(lines[index])) codeLines.push(lines[index++]);
        const codeText = codeLines.join("\n");
        const id = String(++state.lastCreatedCodeId);
        state.codeBlocks.set(id, { text: codeText, language: fence[1].toLowerCase() });
        const language = fence[1] || "text";
        output.push(`<div class="code-block"><div class="code-toolbar"><span class="code-language">${escapeHTML(language)}</span><button type="button" data-action="copy-code" data-code-id="${id}">${iconMarkup("copy")}<span>Copy</span></button>${fence[1].toLowerCase() === "html" ? `<button type="button" data-action="preview-html" data-code-id="${id}" aria-pressed="false">Preview HTML</button>` : ""}</div><pre><code>${escapeHTML(codeText)}</code></pre></div>`);
        continue;
      }
      if (index + 1 < lines.length && line.includes("|") && isTableSeparator(lines[index + 1])) {
        flushParagraph(); flushList();
        const headers = cells(line); index += 2;
        const rows = [];
        while (index < lines.length && lines[index].trim() && lines[index].includes("|")) rows.push(cells(lines[index++]));
        index -= 1;
        output.push(`<div class="table-scroll"><table><thead><tr>${headers.map((cell) => `<th>${inline(cell)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${headers.map((_, col) => `<td>${inline(row[col] || "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
        continue;
      }
      const heading = line.match(/^\s*(#{1,4})\s+(.+?)\s*#*\s*$/);
      if (heading) { flushParagraph(); flushList(); const level = heading[1].length; output.push(`<h${level}>${inline(heading[2])}</h${level}>`); continue; }
      const quote = line.match(/^\s*>\s?(.*)$/);
      if (quote) { flushParagraph(); flushList(); const quotes = [quote[1]]; while (index + 1 < lines.length && /^\s*>/.test(lines[index + 1])) quotes.push(lines[++index].replace(/^\s*>\s?/, "")); output.push(`<blockquote>${quotes.map(inline).join("<br>")}</blockquote>`); continue; }
      const list = line.match(/^\s*(?:[-*+]\s+|\d+[.)]\s+)(.*)$/);
      if (list) { flushParagraph(); const type = /^\s*\d/.test(line) ? "ol" : "ul"; if (listType && listType !== type) flushList(); listType = type; listItems.push(list[1]); continue; }
      if (!line.trim()) { flushParagraph(); flushList(); continue; }
      flushList(); paragraph.push(line);
    }
    flushParagraph(); flushList();
    return output.join("");
  }
  return { render };
})();

/* Sidebar, thread rendering, and attachment previews. */
const UI = (() => {
  let greetingTitles = [];
  let greetingIndex = 0;
  let starterIndex = 0;
  function greeting() {
    const hour = new Date().getHours();
    const mode = hour < 5 ? "late" : hour < 12 ? "morning" : hour < 17 ? "afternoon" : hour < 22 ? "evening" : "late";
    greetingTitles = [CONFIG.ui.greetingModes[mode], "A clear place", "One thought", "Start anywhere"];
    const title = $("#greeting-title");
    let animating = false;
    title.textContent = greetingTitles[greetingIndex];
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    window.setInterval(() => {
      if (animating || state.temporaryActive || state.view !== "chat" || document.hidden || $("#empty-state").classList.contains("hidden")) return;
      animating = true;
      const copy = [title, $("#starter-prompts")];
      copy.forEach((element) => { element.classList.remove("greeting-entering"); element.classList.add("greeting-leaving"); });
      title.addEventListener("animationend", () => {
        if (state.temporaryActive) {
          title.textContent = "Temporary chat";
          copy.forEach((element) => element.classList.remove("greeting-leaving"));
          animating = false;
          return;
        }
        greetingIndex = (greetingIndex + 1) % greetingTitles.length;
        starterIndex = (starterIndex + 1) % CONFIG.ui.starterPromptSets.length;
        title.textContent = greetingTitles[greetingIndex];
        renderStarterPrompts();
        copy.forEach((element) => element.classList.remove("greeting-leaving"));
        void title.offsetWidth;
        copy.forEach((element) => element.classList.add("greeting-entering"));
        title.addEventListener("animationend", () => {
          copy.forEach((element) => element.classList.remove("greeting-entering"));
          animating = false;
        }, { once: true });
      }, { once: true });
    }, 4800);
  }
  function renderStarterPrompts() {
    const root = $("#starter-prompts"); root.replaceChildren();
    const prompts = CONFIG.ui.starterPromptSets[starterIndex] || [];
    prompts.forEach((prompt) => {
      const button = make("button", "starter-prompt", prompt);
      button.type = "button"; button.dataset.prompt = prompt; root.append(button);
    });
  }
  function initStarters() {
    starterIndex = 0; renderStarterPrompts();
  }
  function groupName(chat) {
    const now = new Date(); const date = new Date(chat.updatedAt || chat.createdAt);
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const chatDay = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
    const diff = Math.floor((day - chatDay) / 86400000);
    if (diff <= 0) return "Today";
    if (diff === 1) return "Yesterday";
    if (diff <= 7) return "Previous 7 days";
    return "Older";
  }
  function matchesSearch(chat, query) {
    if (!query) return true;
    const content = [chat.title, ...chat.messages.flatMap((message) => [message.text, ...(message.attachments || []).map((file) => file.name)])].join(" ").toLowerCase();
    return content.includes(query.toLowerCase());
  }
  function makeChatRow(chat) {
    const row = make("div", `chat-row${!state.temporaryActive && chat.id === state.currentChatId ? " active" : ""}`);
    row.dataset.chatId = chat.id;
    if (state.renameId === chat.id) {
      const input = make("input", "chat-rename"); input.value = chat.title; input.maxLength = 100; input.setAttribute("aria-label", "Rename conversation");
      row.append(input);
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") { event.preventDefault(); saveRename(chat.id, input.value); }
        if (event.key === "Escape") { state.renameId = null; renderSidebar(); }
      });
      input.addEventListener("blur", () => { if (state.renameId === chat.id) saveRename(chat.id, input.value); });
      requestAnimationFrame(() => { input.focus(); input.select(); });
      return row;
    }
    const open = make("button", "chat-open", chat.title || "Untitled chat");
    open.type = "button"; open.dataset.action = "open-chat"; open.dataset.chatId = chat.id; open.title = chat.title;
    const actions = make("div", "chat-row-actions");
    const pin = makeIconButton("chat-row-action", "pin-chat", "chatId", chat.id, chat.pinned ? "Unpin" : "Pin", "pin", false);
    pin.classList.toggle("pinned", chat.pinned); pin.setAttribute("aria-pressed", String(chat.pinned));
    const rename = makeIconButton("chat-row-action", "rename-chat", "chatId", chat.id, "Rename", "edit", false);
    const exportButton = makeIconButton("chat-row-action", "export-chat", "chatId", chat.id, "Export Markdown", "download", false);
    const del = makeIconButton("chat-row-action delete", "delete-chat", "chatId", chat.id, "Delete", "delete", false);
    actions.append(pin, rename, exportButton, del); row.append(open, actions); return row;
  }
  function renderSidebar() {
    const query = state.search.trim();
    const available = state.chats.filter((chat) => matchesSearch(chat, query));
    const pinned = available.filter((chat) => chat.pinned).sort((a, b) => Number(b.updatedAt) - Number(a.updatedAt));
    const pinnedList = $("#pinned-list"); pinnedList.replaceChildren();
    pinned.forEach((chat) => pinnedList.append(makeChatRow(chat)));
    if (!pinned.length) pinnedList.append(make("p", "empty-list-note", query ? "No pinned matches" : "No chats pinned"));
    const chats = [...available];
    const chatList = $("#chat-list"); chatList.replaceChildren();
    chats.sort((a, b) => Number(b.updatedAt || b.createdAt) - Number(a.updatedAt || a.createdAt));
    const groups = ["Today", "Yesterday", "Previous 7 days", "Older"];
    groups.forEach((group) => {
      const groupChats = chats.filter((chat) => groupName(chat) === group);
      if (!groupChats.length) return;
      const label = make("div", "date-group-label", group); chatList.append(label);
      groupChats.forEach((chat) => chatList.append(makeChatRow(chat)));
    });
    if (!available.length) chatList.append(make("p", "empty-list-note", query ? "No matching chats" : "Start a new chat"));
  }
  function renderAttachments(target, attachments, canRemove = false) {
    target.replaceChildren();
    if (!attachments?.length) { target.classList.add("hidden"); return; }
    target.classList.remove("hidden");
    attachments.forEach((attachment) => {
      const chip = make("div", "attachment-chip");
      const preview = make("button", "attachment-preview-button"); preview.type = "button";
      preview.dataset.action = attachment.type.startsWith("image/") ? "lightbox" : "preview-pdf"; preview.dataset.attachmentId = attachment.id;
      if (attachment.type.startsWith("image/")) {
        if (attachment.dataUrl) { const img = document.createElement("img"); img.alt = ""; img.src = attachment.dataUrl; preview.append(img); }
        else preview.append(make("span", "attachment-thumb-placeholder"));
      } else {
        const mark = make("span", "pdf-mark", "PDF"); preview.append(mark);
      }
      const meta = make("span", "attachment-meta");
      const name = make("span", "attachment-name", attachment.name || "Attachment"); name.title = attachment.name || "Attachment";
      const detailText = attachment.parseState === "parsing" ? `parsing… ${attachment.progress || ""}` : attachment.type.startsWith("image/") ? `${attachment.dimensions || "Image"} · ${formatBytes(attachment.size || 0)}` : attachment.parseError ? `text unavailable · ${formatBytes(attachment.size || 0)}` : `${attachment.pages ? `${attachment.pages} pages · ` : ""}${(attachment.text || "").length.toLocaleString()} chars · ${formatBytes(attachment.size || 0)}`;
      const detail = make("span", "attachment-detail", detailText); meta.append(name, detail); preview.append(meta); chip.append(preview);
      if (canRemove) {
        const remove = make("button", "attachment-remove"); remove.type = "button"; remove.title = "Remove attachment"; remove.setAttribute("aria-label", `Remove ${attachment.name || "attachment"}`); remove.dataset.action = "remove-attachment"; remove.dataset.attachmentId = attachment.id; appendIcon(remove, "close", "remove-icon"); chip.append(remove);
      }
      target.append(chip);
    });
  }
  function appendMessageAttachment(root, attachment) {
    if (attachment.type.startsWith("image/")) {
      if (!attachment.dataUrl) return;
      const button = make("button", "message-attachment-image"); button.type = "button"; button.dataset.action = "lightbox"; button.dataset.attachmentId = attachment.id;
      const img = document.createElement("img"); img.src = attachment.dataUrl; img.alt = attachment.name || "Attached image"; button.append(img); root.append(button);
    } else {
      const button = make("button", "message-attachment-pdf"); button.type = "button"; button.dataset.action = "preview-pdf"; button.dataset.attachmentId = attachment.id;
      button.append(make("span", "pdf-mark", "PDF"), make("span", "", attachment.name || "Attached PDF"));
      if (attachment.pages) button.append(make("span", "attachment-pages", `${attachment.pages} pages`)); else appendIcon(button, "arrowUpRight", "attachment-open-icon");
      root.append(button);
    }
  }
  const ARTIFACT_MIN_WIDTH = 300;
  const ARTIFACT_MIN_CHAT = 300;
  const ARTIFACT_RESIZE_STEP = 24;
  let artifactSyncTimer = null;
  let artifactResize = null;
  function artifactWidthBounds() {
    const workspace = $("#main-workspace");
    const total = workspace ? workspace.clientWidth : 0;
    return { min: ARTIFACT_MIN_WIDTH, max: Math.max(ARTIFACT_MIN_WIDTH, Math.round(total - ARTIFACT_MIN_CHAT)) };
  }
  function clampArtifactWidth(value) {
    const { min, max } = artifactWidthBounds();
    const numeric = Number(value);
    const fallback = Math.round($("#artifact-pane").getBoundingClientRect().width) || Math.round((min + max) / 2);
    return Math.round(Math.min(max, Math.max(min, Number.isFinite(numeric) ? numeric : fallback)));
  }
  function updateArtifactResizerAria() {
    const pane = $("#artifact-pane");
    const resizer = $("#artifact-resizer");
    if (!pane || !resizer) return;
    const { min, max } = artifactWidthBounds();
    const measured = Math.round(pane.getBoundingClientRect().width);
    const width = measured > 0 ? Math.min(max, Math.max(min, measured)) : state.artifactWidth != null ? clampArtifactWidth(state.artifactWidth) : min;
    resizer.setAttribute("aria-valuemin", String(min));
    resizer.setAttribute("aria-valuemax", String(max));
    resizer.setAttribute("aria-valuenow", String(width));
    resizer.setAttribute("aria-valuetext", `${width} pixels wide`);
  }
  function applyArtifactWidth(value, options = {}) {
    const width = clampArtifactWidth(value);
    $("#main-workspace").style.setProperty("--artifact-width", `${width}px`);
    if (options.remember) state.artifactWidth = width;
    if (options.persist) Store.saveArtifactWidth(width);
    updateArtifactResizerAria();
    return width;
  }
  function syncArtifactWidth() {
    if (!state.artifactOpen || state.artifactExpanded || window.innerWidth <= 900) return;
    if (state.artifactWidth != null) applyArtifactWidth(state.artifactWidth);
    else updateArtifactResizerAria();
  }
  function stopArtifactResize() {
    if (!artifactResize) return;
    const id = artifactResize.pointerId;
    artifactResize = null;
    const resizer = $("#artifact-resizer");
    $("#main-workspace").classList.remove("artifact-resizing");
    try { if (resizer && resizer.hasPointerCapture(id)) resizer.releasePointerCapture(id); } catch (_) { /* Ignore capture cleanup failures. */ }
  }
  function syncArtifactExpandButton() {
    const button = $("#artifact-expand");
    if (!button) return;
    const expanded = Boolean(state.artifactOpen && state.artifactExpanded);
    button.setAttribute("aria-pressed", String(expanded));
    const label = expanded ? "Exit full screen preview" : "Full screen preview";
    button.setAttribute("aria-label", label);
    button.title = label;
    const use = button.querySelector("use");
    if (use) use.setAttribute("href", expanded ? "#hugeicon-shrink" : "#hugeicon-expand");
  }
  function setArtifactExpanded(expanded) {
    const next = Boolean(expanded);
    if (next && !state.artifactOpen) return;
    if (state.artifactExpanded === next) { syncArtifactExpandButton(); return; }
    if (next) stopArtifactResize();
    state.artifactExpanded = next;
    $("#main-workspace").classList.toggle("artifact-expanded", next);
    syncArtifactExpandButton();
    if (next) return;
    syncArtifactWidth();
    const button = $("#artifact-expand");
    if (button && button.offsetParent !== null) button.focus({ preventScroll: true });
  }
  function toggleArtifactExpand() {
    if (!state.artifactOpen) return;
    setArtifactExpanded(!state.artifactExpanded);
  }
  function initArtifactResize() {
    const resizer = $("#artifact-resizer");
    const workspace = $("#main-workspace");
    if (!resizer || !workspace) return;
    const canResize = () => state.artifactOpen && !state.artifactExpanded && window.innerWidth > 900;
    const commit = () => {
      const pane = $("#artifact-pane");
      if (!pane) return;
      applyArtifactWidth(Math.round(pane.getBoundingClientRect().width), { remember: true, persist: true });
    };
    const endDrag = (event) => {
      if (!artifactResize) return;
      if (event && event.pointerId !== undefined && event.pointerId !== artifactResize.pointerId) return;
      stopArtifactResize();
      if (!state.artifactOpen || state.artifactExpanded) return;
      commit();
    };
    resizer.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || !canResize()) return;
      event.preventDefault();
      artifactResize = { pointerId: event.pointerId, startX: event.clientX, startWidth: $("#artifact-pane").getBoundingClientRect().width };
      workspace.classList.add("artifact-resizing");
      try { resizer.setPointerCapture(event.pointerId); } catch (_) { /* Capture is optional. */ }
      resizer.focus({ preventScroll: true });
    });
    resizer.addEventListener("pointermove", (event) => {
      if (!artifactResize || event.pointerId !== artifactResize.pointerId) return;
      applyArtifactWidth(artifactResize.startWidth + (artifactResize.startX - event.clientX));
    });
    resizer.addEventListener("pointerup", endDrag);
    resizer.addEventListener("pointercancel", endDrag);
    resizer.addEventListener("lostpointercapture", endDrag);
    resizer.addEventListener("keydown", (event) => {
      if (!canResize()) return;
      const current = Math.round($("#artifact-pane").getBoundingClientRect().width);
      const step = event.shiftKey ? 64 : ARTIFACT_RESIZE_STEP;
      const { min, max } = artifactWidthBounds();
      let next = null;
      if (event.key === "ArrowLeft") next = current + step;
      else if (event.key === "ArrowRight") next = current - step;
      else if (event.key === "Home") next = min;
      else if (event.key === "End") next = max;
      if (next === null) return;
      event.preventDefault();
      applyArtifactWidth(next, { remember: true, persist: true });
    });
    window.addEventListener("resize", syncArtifactWidth);
    if (typeof ResizeObserver === "function") new ResizeObserver(syncArtifactWidth).observe(workspace);
  }
  function artifactTitleFor(html, fallback) {
    const match = String(html || "").match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = match ? match[1].replace(/\s+/g, " ").trim() : "";
    if (!title) return fallback;
    return title.length > 58 ? `${title.slice(0, 55)}...` : title;
  }
  function syncArtifactButtons() {
    $$("[data-action='preview-html']").forEach((button) => {
      const active = state.artifactOpen && button.dataset.codeId === state.artifactCodeId;
      button.setAttribute("aria-pressed", String(active));
      button.textContent = active ? "Hide preview" : "Preview HTML";
    });
  }
  function renderArtifact() {
    const code = state.codeBlocks.get(state.artifactCodeId);
    if (!code) return false;
    const frame = $("#artifact-frame");
    state.artifactHtml = code.text;
    const title = artifactTitleFor(code.text, code.language === "html" ? "index.html" : "HTML preview");
    $("#artifact-title").textContent = title;
    frame.title = `HTML preview: ${title} (scripts disabled)`;
    frame.srcdoc = code.text;
    return true;
  }
  function openArtifact(codeId) {
    const id = String(codeId);
    if (!state.codeBlocks.has(id)) return;
    state.artifactOpen = true; state.artifactCodeId = id;
    const workspace = $("#main-workspace");
    workspace.classList.add("artifact-open");
    $("#artifact-pane").classList.remove("hidden");
    if (!state.artifactExpanded && state.artifactWidth != null && window.innerWidth > 900) applyArtifactWidth(state.artifactWidth);
    renderArtifact();
    syncArtifactButtons();
    syncArtifactExpandButton();
    updateArtifactResizerAria();
  }
  function closeArtifact() {
    if (artifactSyncTimer !== null) { clearTimeout(artifactSyncTimer); artifactSyncTimer = null; }
    stopArtifactResize();
    const wasOpen = state.artifactOpen || state.artifactCodeId !== null;
    state.artifactOpen = false; state.artifactCodeId = null; state.artifactHtml = "";
    const frame = $("#artifact-frame");
    if (frame) frame.srcdoc = "";
    state.artifactExpanded = false;
    $("#main-workspace").classList.remove("artifact-open", "artifact-expanded");
    $("#artifact-pane").classList.add("hidden");
    syncArtifactExpandButton();
    if (wasOpen) syncArtifactButtons();
  }
  function toggleArtifact(codeId) {
    const id = String(codeId);
    if (state.artifactOpen && state.artifactCodeId === id) { closeArtifact(); return; }
    openArtifact(id);
  }
  function reloadArtifact() {
    if (!state.artifactOpen) return;
    const frame = $("#artifact-frame");
    if (frame) frame.srcdoc = state.artifactHtml;
  }
  function scheduleArtifactSync() {
    if (!state.artifactOpen) return;
    if (artifactSyncTimer !== null) clearTimeout(artifactSyncTimer);
    artifactSyncTimer = window.setTimeout(() => {
      artifactSyncTimer = null;
      if (!state.artifactOpen) return;
      const code = state.codeBlocks.get(state.artifactCodeId);
      if (!code) { closeArtifact(); return; }
      if (code.text !== state.artifactHtml) renderArtifact();
    }, 120);
  }
  function renderMessages() {
    const chat = Store.currentChat;
    const root = $("#message-list"); root.replaceChildren();
    $("#empty-state").classList.toggle("hidden", Boolean(chat?.messages?.length));
    $("#message-input").placeholder = chat?.messages?.length ? "ask another question..." : `Message ${CONFIG.modelName} or drop PDFs and images...`;
    $("#message-input").setAttribute("aria-label", `Message ${CONFIG.modelName}`);
    $("#greeting-title").textContent = state.temporaryActive ? "Temporary chat" : greetingTitles[greetingIndex] || "Evening notes";
    $("#empty-subtitle").textContent = state.temporaryActive ? "This conversation won’t appear in your chat history." : `A clear place to think with ${CONFIG.modelName}.`;
    $("#starter-prompts").classList.toggle("hidden", state.temporaryActive);
    $("#temporary-notice").classList.toggle("hidden", !state.temporaryActive);
    state.lastCreatedCodeId = 0; state.codeBlocks = new Map();
    if (!chat) { closeArtifact(); $("#jump-bottom").classList.add("hidden"); return; }
    chat.messages.forEach((message, index) => {
      const article = make("article", `message ${message.role}${message.streaming ? " streaming" : ""}`); article.dataset.messageId = message.id;
      const assistantModel = message.modelName || CONFIG.modelName;
      const head = make("div", "message-head"); head.append(make("span", "message-role", message.role === "assistant" ? assistantModel : "You")); head.append(make("time", "message-time", textDate(message.createdAt || Date.now()))); article.append(head);
      if (message.attachments?.length) {
        const files = make("div", "message-attachments"); message.attachments.forEach((attachment) => appendMessageAttachment(files, attachment)); article.append(files);
      }
      const body = make("div", "message-body");
      if (message.streaming && !message.text) body.innerHTML = '<span class="typing-indicator"><span class="thinking-dots">•••</span> thinking...</span>';
      else body.innerHTML = Markdown.render(message.text || "");
      article.append(body);
      if (message.role === "assistant" && !message.streaming) {
        const footer = make("div", "message-footer"); footer.append(make("span", "", assistantModel));
        if (message.latencyMs != null) footer.append(make("span", "", `· ${(message.latencyMs / 1000).toFixed(1)}s`));
        footer.append(make("span", "", `· ${(message.text || "").length.toLocaleString()} chars`));
        if (message.stopped) footer.append(make("span", "", "· stopped"));
        const actions = make("div", "footer-actions");
        const copy = makeIconButton("message-action", "copy-message", "messageId", message.id, "Copy", "copy");
        actions.append(copy);
        const hasLaterAssistant = chat.messages.slice(index + 1).some((item) => item.role === "assistant");
        if (!hasLaterAssistant) { const regen = makeIconButton("message-action", "regenerate", "messageId", message.id, "Regenerate", "refresh"); actions.append(regen); }
        footer.append(actions); article.append(footer);
      } else if (message.role === "user") {
        const footer = make("div", "message-footer"); const actions = make("div", "footer-actions");
        const copy = makeIconButton("message-action", "copy-message", "messageId", message.id, "Copy", "copy");
        const edit = makeIconButton("message-action", "edit-message", "messageId", message.id, "Edit & resubmit", "edit");
        actions.append(copy, edit); footer.append(actions); article.append(footer);
      }
      root.append(article);
    });
    syncArtifactButtons();
    scheduleArtifactSync();
    if (state.autoScroll) scrollToBottom(false);
    $("#jump-bottom").classList.toggle("hidden", state.autoScroll || !chat.messages.length);
  }
  function scrollToBottom(smooth = true) {
    const scroller = $("#chat-scroll");
    if (smooth) scroller.scrollTo({ top: scroller.scrollHeight, behavior: "smooth" }); else scroller.scrollTop = scroller.scrollHeight;
    state.autoScroll = true; $("#jump-bottom").classList.add("hidden");
  }
  function renderWorkspace() {
    $("#main-workspace").classList.toggle("models-open", state.view === "models");
    $("#main-workspace").classList.toggle("temporary-chat-open", state.temporaryActive);
    $("#model-library").classList.toggle("hidden", state.view !== "models");
    $("#models-tab").setAttribute("aria-pressed", String(state.view === "models"));
    $("#models-tab").classList.toggle("active", state.view === "models");
    $("#temporary-chat-nav").setAttribute("aria-pressed", String(state.temporaryActive));
    $("#temporary-chat-nav").setAttribute("aria-label", state.temporaryActive ? "End temporary chat" : "Start temporary chat");
    $("#temporary-chat-nav").title = state.temporaryActive ? "Return to your regular chat" : "Start a chat that is not saved to history";
    const savedConversationOpen = !state.temporaryActive && Boolean(state.currentChatId);
    $("#temporary-chat-nav").classList.toggle("hidden", state.view !== "chat" || savedConversationOpen);
  }
  function render() {
    renderSidebar(); renderMessages(); renderAttachments($("#attachment-tray"), state.attachments, true); renderWorkspace();
    ModelLibrary.render();
  }
  function saveRename(chatId, title) {
    const chat = state.chats.find((item) => item.id === chatId); if (chat) { chat.title = title.trim() || "Untitled chat"; chat.updatedAt = Date.now(); }
    state.renameId = null; Store.saveChats(); renderSidebar();
  }
  function showPreview(attachment) {
    if (!attachment) return;
    state.previewAttachment = attachment;
    $("#preview-kind").textContent = attachment.type === "library" ? "library" : attachment.type.startsWith("application/pdf") ? "pdf / extracted text" : "attachment";
    $("#preview-title").textContent = attachment.name || "File library";
    const content = $("#preview-content"); content.replaceChildren();
    if (attachment.type === "library") {
      if (!attachment.items.length) content.append(make("p", "preview-empty", "No files attached to saved chats yet."));
      attachment.items.forEach(({ file, chat }) => {
        const row = make("button", "library-row"); row.type = "button"; row.dataset.action = file.type.startsWith("image/") ? "lightbox" : "preview-pdf"; row.dataset.attachmentId = file.id;
        const label = make("span", "library-kind", file.type.startsWith("image/") ? "IMG" : "PDF");
        const info = make("span", "library-info"); info.append(make("strong", "", file.name || "Attachment"), make("small", "", `${chat.title} · ${formatBytes(file.size || 0)}`)); row.append(label, info); content.append(row);
      });
    } else {
      content.textContent = attachment.text || attachment.parseError || "No text was extracted from this PDF.";
      if (!attachment.text && !attachment.parseError) content.classList.add("preview-empty"); else content.classList.remove("preview-empty");
    }
    $("#preview-dialog").showModal();
  }
  function showLibrary() {
    const items = state.chats.flatMap((chat) => chat.messages.flatMap((message) => (message.attachments || []).map((file) => ({ file, chat }))));
    state.previewAttachment = null;
    $("#preview-kind").textContent = "SLM / files"; $("#preview-title").textContent = "Library";
    const content = $("#preview-content"); content.replaceChildren();
    if (!items.length) content.append(make("p", "preview-empty", "Files attached in your chats will appear here."));
    items.sort((a, b) => Number(b.file.addedAt || 0) - Number(a.file.addedAt || 0)).forEach(({ file, chat }) => {
      const row = make("button", "library-row"); row.type = "button"; row.dataset.action = file.type.startsWith("image/") ? "lightbox" : "preview-pdf"; row.dataset.attachmentId = file.id;
      const label = make("span", "library-kind", file.type.startsWith("image/") ? "IMG" : "PDF");
      const info = make("span", "library-info"); info.append(make("strong", "", file.name || "Attachment"), make("small", "", `${chat.title} · ${formatBytes(file.size || 0)}`)); row.append(label, info); content.append(row);
    });
    $("#preview-dialog").showModal();
  }
  return { greeting, initStarters, render, renderSidebar, renderMessages, renderAttachments, renderWorkspace, scrollToBottom, saveRename, showPreview, showLibrary, toggleArtifact, closeArtifact, reloadArtifact, setArtifactExpanded, toggleArtifactExpand, initArtifactResize };
})();

/* Ollama model catalog: pulls stream progress directly from the local Ollama API. */
const ModelLibrary = (() => {
  const baseUrl = () => CONFIG.backend.ollamaBaseUrl.replace(/\/+$/, "");
  const normalize = (name) => String(name || "").trim().toLowerCase().replace(/:latest$/, "");
  function installedTags(model) {
    if (!Array.isArray(state.localModelTags)) return [];
    const prefixes = model.localPrefixes || [model.ollamaTag.toLowerCase()];
    return state.localModelTags.filter((tag) => prefixes.some((prefix) => normalize(tag).startsWith(normalize(prefix))));
  }
  function isInstalled(model) { return installedTags(model).length > 0; }
  function formatSize(bytes) {
    const size = Number(bytes);
    if (!Number.isFinite(size) || size <= 0) return "Installed";
    const units = ["B", "KB", "MB", "GB", "TB"];
    const power = Math.min(Math.floor(Math.log(size) / Math.log(1024)), units.length - 1);
    return `${(size / (1024 ** power)).toFixed(power > 1 ? 1 : 0)} ${units[power]}`;
  }
  function installedModels() {
    if (!Array.isArray(state.localModelTags)) return [];
    const models = []; const seen = new Set();
    state.localModelTags.forEach((tag) => {
      const catalog = MODEL_CATALOG.find((model) => installedTags(model).includes(tag));
      if (catalog) {
        if (!seen.has(catalog.id)) { models.push(catalog); seen.add(catalog.id); }
        return;
      }
      const legacy = LEGACY_MODELS.find((model) => (model.localPrefixes || [model.ollamaTag]).some((prefix) => normalize(tag).startsWith(normalize(prefix))));
      if (legacy) {
        if (!seen.has(legacy.id)) {
          models.push({ ...legacy, localPrefixes: [tag], size: formatSize(state.localModelSizes[tag]), localOnly: true });
          seen.add(legacy.id);
        }
        return;
      }
      models.push({
        id: `installed-${tag}`, label: tag, company: "Local model", ollamaTag: tag, localPrefixes: [tag],
        size: formatSize(state.localModelSizes[tag]), description: "Installed locally in Ollama.", tags: [/embed/i.test(tag) ? "Embedding" : "Installed", "Local"], localOnly: true,
      });
    });
    return models;
  }
  function matchesSearch(model, query) {
    if (!query) return true;
    return [model.label, model.company, model.ollamaTag, model.description, ...(model.tags || [])]
      .filter(Boolean).join(" ").toLowerCase().includes(query);
  }
  function chatModels() {
    if (!Array.isArray(state.localModelTags)) return [
      CONFIG.models.find((model) => model.id === "lfm3"),
    ].filter(Boolean);
    return CONFIG.models.filter((model) => {
      const catalog = MODEL_CATALOG.find((item) => item.id === model.id);
      if (catalog) return isInstalled(catalog);
      return state.localModelTags.some((tag) => (model.localPrefixes || [model.ollamaTag]).some((prefix) => normalize(tag).startsWith(normalize(prefix))));
    });
  }
  function apiErrorMessage(error) {
    const detail = error?.message || "connection failed";
    return `Could not reach Ollama at ${baseUrl()}. Check that it is running and that OLLAMA_ORIGINS allows this app (${detail}).`;
  }
  async function refresh() {
    state.modelManager.loading = true; state.modelManager.error = ""; render();
    let ok = false;
    try {
      const response = await fetch(`${baseUrl()}/api/tags`, { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error(`Ollama returned ${response.status}.`);
      const data = await response.json();
      const localModels = Array.isArray(data.models) ? data.models : [];
      state.localModelTags = localModels.map((model) => model.name || model.model).filter(Boolean);
      state.localModelSizes = Object.fromEntries(localModels.map((model) => [model.name || model.model, model.size]).filter(([name]) => name));
      const selected = CONFIG.models.find((model) => model.id === Store.settings.modelId);
      const available = chatModels();
      if (selected && !available.some((model) => model.id === selected.id) && available.length) {
        selectModel(available.find((model) => model.id === "lfm3")?.id || available[0].id);
      }
      ok = true;
    } catch (error) {
      state.modelManager.error = apiErrorMessage(error);
    } finally {
      state.modelManager.loading = false;
      syncModelPicker(); render();
    }
    return ok;
  }
  function makeCard(model) {
    const card = make("article", "model-card"); card.dataset.modelId = model.id;
    const top = make("div", "model-card-top");
    const brand = make("div", "model-brand");
    const logoWrap = make("span", "model-logo-wrap");
    if (model.logo) {
      const logo = document.createElement("img"); logo.className = "model-logo"; logo.src = model.logo; logo.alt = `${model.company} logo`; logo.loading = "lazy";
      logo.addEventListener("error", () => { const fallback = make("span", "model-logo-fallback", model.company.slice(0, 1)); logoWrap.replaceChildren(fallback); }, { once: true });
      logoWrap.append(logo);
    } else logoWrap.append(make("span", "model-logo-fallback", model.company.slice(0, 1)));
    const title = make("div", "model-card-title");
    title.append(make("span", "model-company", model.company), make("h3", "", model.label));
    brand.append(logoWrap, title);
    const installed = installedTags(model);
    const task = state.modelManager.taskById[model.id];
    const taskError = state.modelManager.errorById[model.id];
    const button = make("button", `model-action${installed.length ? " is-installed" : ""}`);
    button.type = "button";
    if (task) {
      button.textContent = task.kind === "pull" ? "Downloading…" : "Removing…"; button.disabled = true;
    } else if (installed.length) {
      button.textContent = "Remove"; button.dataset.action = model.legacy || model.localOnly ? "remove-installed-model" : "remove-model";
      if (model.legacy || model.localOnly) button.dataset.modelTag = installed[0]; else button.dataset.modelId = model.id;
      button.title = `Remove ${model.label} from Ollama`;
    } else {
      button.textContent = "Install"; button.dataset.action = "install-model"; button.dataset.modelId = model.id;
    }
    top.append(brand, button); card.append(top);
    card.append(make("p", "model-description", model.description));
    const tags = make("div", "model-tags"); (model.tags || []).forEach((tag) => tags.append(make("span", "model-tag", tag))); card.append(tags);
    const details = make("div", "model-details");
    const size = make("div", "model-detail"); size.append(make("span", "model-detail-label", "DOWNLOAD"), make("strong", "", model.size || "—"));
    const tag = make("div", "model-detail model-runtime"); tag.append(make("span", "model-detail-label", "OLLAMA TAG"), make("code", "", model.ollamaTag));
    details.append(size, tag); card.append(details);
    const foot = make("div", "model-card-foot");
    const source = model.source ? make("a", "model-source", "Model details ↗") : make("span", "model-source", "Local model");
    if (model.source) { source.href = model.source; source.target = "_blank"; source.rel = "noreferrer noopener"; }
    const status = make("span", "model-installed-status", installed.length ? "installed locally" : "not installed");
    foot.append(source, status); card.append(foot);
    if (task) {
      const progressWrap = make("div", "model-download-state");
      const progressLabel = make("div", "model-progress-label");
      const progressText = task.status || (task.kind === "pull" ? "Preparing download…" : "Removing local files…");
      progressLabel.append(make("span", "", progressText));
      if (task.total > 0) progressLabel.append(make("span", "", `${Math.round((task.completed / task.total) * 100)}%`));
      const progress = make("div", `model-progress${task.total > 0 ? "" : " is-indeterminate"}`);
      progress.setAttribute("role", "progressbar"); progress.setAttribute("aria-label", `${model.label} transfer progress`); progress.setAttribute("aria-valuemin", "0"); progress.setAttribute("aria-valuemax", "100");
      if (task.total > 0) progress.setAttribute("aria-valuenow", String(Math.round((task.completed / task.total) * 100)));
      const fill = make("span", "model-progress-fill"); if (task.total > 0) fill.style.width = `${Math.max(1, Math.min(100, (task.completed / task.total) * 100))}%`; progress.append(fill);
      progressWrap.append(progressLabel, progress);
      if (task.error) progressWrap.append(make("p", "model-task-error", task.error));
      card.append(progressWrap);
    }
    if (taskError) card.append(make("p", "model-task-error model-task-error-standalone", taskError));
    return card;
  }
  function render() {
    const root = $("#model-list"); if (!root || state.view !== "models") return;
    root.replaceChildren();
    const installedCount = Array.isArray(state.localModelTags) ? state.localModelTags.length : 0;
    const status = $("#model-library-status");
    if (state.modelManager.loading) status.textContent = "Checking your local Ollama library…";
    else if (state.modelManager.error) status.textContent = state.modelManager.error;
    else if (!Array.isArray(state.localModelTags)) status.textContent = "Connect Ollama to see installed models and manage downloads.";
    else status.textContent = `${installedCount} models installed locally · ${MODEL_CATALOG.length} catalog models available.`;
    status.classList.toggle("is-error", Boolean(state.modelManager.error));
    const query = state.modelManager.query.trim().toLowerCase();
    const sorted = [...MODEL_CATALOG].sort((a, b) => a.companyRank - b.companyRank || b.releaseRank - a.releaseRank || b.params - a.params);
    const installedGroup = make("section", "model-company-group installed-models-group");
    installedGroup.append(make("h2", "model-company-heading", `Installed models${Array.isArray(state.localModelTags) ? ` · ${installedCount}` : ""}`));
    const installedGrid = make("div", "model-card-grid");
    const installed = installedModels().filter((model) => matchesSearch(model, query));
    installed.forEach((model) => installedGrid.append(makeCard(model)));
    installedGroup.append(installedGrid);
    if (!installed.length) installedGroup.append(make("p", "model-list-empty", query ? "No installed models match your search." : state.modelManager.error ? "Ollama’s installed models are unavailable." : "No local models installed yet."));
    root.append(installedGroup);
    root.append(make("h2", "model-catalog-heading", "Model catalog"));
    const filtered = sorted.filter((model) => matchesSearch(model, query));
    const companies = [...new Set(filtered.map((model) => model.company))];
    companies.forEach((company) => {
      const group = make("section", "model-company-group");
      const heading = make("h2", "model-company-heading", company); group.append(heading);
      const cards = make("div", "model-card-grid");
      filtered.filter((model) => model.company === company).forEach((model) => cards.append(makeCard(model)));
      group.append(cards); root.append(group);
    });
    if (!filtered.length) root.append(make("p", "model-list-empty", "No catalog models match your search."));
    const hint = $("#model-library-hint");
    hint.textContent = state.modelManager.error
      ? "Model management needs a running Ollama server. Check the URL and CORS setting in Config."
      : "Sizes are estimates for the selected quantization. Pulls and removals run on your local Ollama server.";
  }
  function updateTask(modelId, next) {
    state.modelManager.taskById[modelId] = { ...state.modelManager.taskById[modelId], ...next };
    render();
  }
  async function install(modelId) {
    const model = MODEL_CATALOG.find((item) => item.id === modelId); if (!model || state.modelManager.taskById[modelId]) return;
    delete state.modelManager.errorById[modelId];
    state.modelManager.taskById[modelId] = { kind: "pull", status: "Starting download…", completed: 0, total: 0 };
    state.modelManager.error = ""; render();
    try {
      const response = await fetch(`${baseUrl()}/api/pull`, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/x-ndjson" },
        body: JSON.stringify({ model: model.ollamaTag, stream: true }),
      });
      if (!response.ok) throw new Error(`Ollama returned ${response.status}${response.statusText ? ` ${response.statusText}` : ""}.`);
      if (!response.body) throw new Error("This browser did not provide the download progress stream.");
      const reader = response.body.getReader(); const decoder = new TextDecoder(); let buffer = ""; let finished = false;
      const handleLine = (line) => {
        if (!line.trim()) return;
        let update;
        try { update = JSON.parse(line); } catch (_) { return; }
        if (update.error) throw new Error(update.error);
        if (update.status === "success") { finished = true; return; }
        updateTask(modelId, {
          status: update.status || "Downloading model…",
          completed: Number(update.completed) || 0,
          total: Number(update.total) || 0,
        });
      };
      while (true) {
        const { value, done } = await reader.read();
        buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
        const lines = buffer.split(/\r?\n/); buffer = lines.pop() || "";
        lines.forEach(handleLine);
        if (done) break;
      }
      if (buffer.trim()) handleLine(buffer);
      if (!finished) throw new Error("Ollama ended the download before reporting success.");
      const refreshed = await refresh();
      if (!refreshed || !isInstalled(model)) throw new Error(state.modelManager.error || "Ollama did not list the model after the download finished.");
      delete state.modelManager.taskById[modelId]; render();
      toast(`${model.label} is installed.`);
    } catch (error) {
      delete state.modelManager.taskById[modelId];
      state.modelManager.errorById[modelId] = error.message || "The download failed.";
      render();
      toast(`Could not install ${model.label}. ${error.message || "Check Ollama and try again."}`, true);
    }
  }
  async function remove(modelId) {
    const model = MODEL_CATALOG.find((item) => item.id === modelId); if (!model || state.modelManager.taskById[modelId]) return;
    const tags = installedTags(model); if (!tags.length) { await refresh(); return; }
    state.modelManager.taskById[modelId] = { kind: "remove", status: "Removing local model…" }; render();
    delete state.modelManager.errorById[modelId];
    try {
      for (const tag of tags) {
        const response = await fetch(`${baseUrl()}/api/delete`, {
          method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: tag }),
        });
        if (!response.ok) {
          const detail = await response.text(); throw new Error(detail || `Ollama returned ${response.status}.`);
        }
      }
      const refreshed = await refresh();
      if (!refreshed) throw new Error(state.modelManager.error || "Could not refresh the Ollama model list.");
      if (installedTags(model).length) throw new Error("Ollama still lists this model after removal.");
      delete state.modelManager.taskById[modelId];
      if (Store.settings.modelId === modelId) {
        const replacement = chatModels()[0];
        if (replacement) selectModel(replacement.id);
      }
      render(); toast(`${model.label} was removed from Ollama.`);
    } catch (error) {
      delete state.modelManager.taskById[modelId];
      state.modelManager.errorById[modelId] = error.message || "Ollama could not remove this model.";
      render(); toast(`Could not remove ${model.label}. ${error.message || "Check Ollama and try again."}`, true);
    }
  }
  async function removeInstalledTag(tag) {
    const model = installedModels().find((item) => installedTags(item).includes(tag));
    if (!model || state.modelManager.taskById[model.id]) return;
    state.modelManager.taskById[model.id] = { kind: "remove", status: "Removing local model…" };
    delete state.modelManager.errorById[model.id]; render();
    try {
      const response = await fetch(`${baseUrl()}/api/delete`, {
        method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: tag }),
      });
      if (!response.ok) {
        const detail = await response.text(); throw new Error(detail || `Ollama returned ${response.status}.`);
      }
      const refreshed = await refresh();
      if (!refreshed) throw new Error(state.modelManager.error || "Could not refresh the Ollama model list.");
      if (state.localModelTags.some((installedTag) => normalize(installedTag) === normalize(tag))) throw new Error("Ollama still lists this model after removal.");
      delete state.modelManager.taskById[model.id]; render(); toast(`${model.label} was removed from Ollama.`);
    } catch (error) {
      delete state.modelManager.taskById[model.id];
      state.modelManager.errorById[model.id] = error.message || "Ollama could not remove this model.";
      render(); toast(`Could not remove ${model.label}. ${error.message || "Check Ollama and try again."}`, true);
    }
  }
  return { refresh, render, install, remove, removeInstalledTag, isInstalled, installedTags, chatModels };
})();

/* Import, validation, PDF.js extraction, clipboard, and drag/drop. */
const Attachments = (() => {
  let dragDepth = 0;
  function identify(file) {
    const name = (file.name || "").toLowerCase();
    if (CONFIG.limits.allowedPdfTypes.includes(file.type) || (!file.type && name.endsWith(".pdf"))) return "pdf";
    if (CONFIG.limits.allowedImageTypes.includes(file.type)) return "image";
    const mimeByExtension = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif" };
    if (!file.type && Object.keys(mimeByExtension).some((suffix) => name.endsWith(suffix))) return "image";
    return "unsupported";
  }
  function readDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader(); reader.onload = () => resolve(String(reader.result || "")); reader.onerror = () => reject(new Error(`Could not read ${file.name}.`)); reader.readAsDataURL(file);
    });
  }
  function imageDimensions(file) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file); const image = new Image();
      image.onload = () => { resolve(`${image.naturalWidth}×${image.naturalHeight}`); URL.revokeObjectURL(url); };
      image.onerror = () => { resolve("Image"); URL.revokeObjectURL(url); }; image.src = url;
    });
  }
  async function extractPdf(file, attachment) {
    attachment.parseState = "parsing"; attachment.progress = "starting"; UI.renderAttachments($("#attachment-tray"), state.attachments, true);
    if (!window.pdfjsLib?.getDocument) {
      attachment.parseState = "error"; attachment.parseError = "PDF text extraction is unavailable because PDF.js did not load. Check your connection and add the PDF again.";
      toast("PDF.js is unavailable. Check your connection to load the PDF text extractor.", true); return;
    }
    try {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = CONFIG.pdfJs.workerSrc;
      const bytes = new Uint8Array(await file.arrayBuffer());
      const documentRef = await window.pdfjsLib.getDocument({ data: bytes }).promise;
      attachment.pages = documentRef.numPages;
      const pageCount = Math.min(documentRef.numPages, CONFIG.pdfJs.maxPagesToExtract);
      let output = "";
      for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
        attachment.progress = `${pageNumber}/${pageCount}`;
        const page = await documentRef.getPage(pageNumber); const content = await page.getTextContent();
        const text = content.items.map((item) => item.str || "").join(" ").replace(/\s+/g, " ").trim();
        output += `${output ? "\n" : ""}[Page ${pageNumber}]\n${text}\n`;
        if (output.length >= CONFIG.limits.maxPdfCharsPerFile) { output = output.slice(0, CONFIG.limits.maxPdfCharsPerFile); break; }
        UI.renderAttachments($("#attachment-tray"), state.attachments, true);
      }
      if (documentRef.numPages > pageCount) output += `\n[Extraction limited to first ${pageCount} of ${documentRef.numPages} pages.]`;
      attachment.text = output; attachment.parseState = "done"; attachment.progress = "";
    } catch (error) {
      attachment.parseState = "error"; attachment.parseError = `PDF text extraction failed: ${error.message || "invalid PDF"}`; toast(attachment.parseError, true);
    }
    UI.renderAttachments($("#attachment-tray"), state.attachments, true);
  }
  async function addFiles(fileList) {
    const files = [...fileList]; if (!files.length) return;
    const accepted = [];
    for (const file of files) {
      const kind = identify(file);
      if (kind === "unsupported") { toast(`Unsupported file: ${file.name || "unnamed file"}. Choose a PDF or PNG, JPEG, WebP, or GIF image.`, true); continue; }
      const max = kind === "image" ? CONFIG.limits.maxImageBytes : CONFIG.limits.maxPdfBytes;
      if (file.size > max) { toast(`${file.name} is too large. Maximum size is ${formatBytes(max)}.`, true); continue; }
      if (state.attachments.length + accepted.length >= CONFIG.limits.maxAttachments) { toast(`A message can have up to ${CONFIG.limits.maxAttachments} attachments.`, true); break; }
      accepted.push({ file, kind });
    }
    if (!accepted.length) return;
    const extMime = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif" };
    let remaining = accepted.length;
    state.pendingImports += remaining; state.attachmentsLoading = true; updateComposerAction();
    try {
      for (const { file, kind } of accepted) {
        const safeName = (file.name || "").toLowerCase();
        const inferredMime = Object.entries(extMime).find(([suffix]) => safeName.endsWith(suffix))?.[1] || "image/png";
        const attachment = { id: uid(), name: file.name || (kind === "pdf" ? "document.pdf" : "image"), type: kind === "pdf" ? "application/pdf" : (file.type || inferredMime), size: file.size, dataUrl: "", text: "", pages: 0, dimensions: "", parseState: kind === "pdf" ? "queued" : "done", parseError: "", addedAt: Date.now() };
        state.attachments.push(attachment); UI.renderAttachments($("#attachment-tray"), state.attachments, true);
        try {
          if (kind === "image") { attachment.dataUrl = await readDataUrl(file); attachment.dimensions = await imageDimensions(file); }
          else await extractPdf(file, attachment);
        } catch (error) { state.attachments = state.attachments.filter((item) => item.id !== attachment.id); toast(error.message || "Could not import file.", true); }
        finally {
          remaining -= 1; state.pendingImports = Math.max(0, state.pendingImports - 1); state.attachmentsLoading = state.pendingImports > 0; updateComposerAction();
        }
        UI.renderAttachments($("#attachment-tray"), state.attachments, true); Chat.persistDraft();
      }
    } finally {
      if (remaining > 0) { state.pendingImports = Math.max(0, state.pendingImports - remaining); state.attachmentsLoading = state.pendingImports > 0; updateComposerAction(); }
    }
  }
  function remove(attachmentId) { state.attachments = state.attachments.filter((file) => file.id !== attachmentId); UI.renderAttachments($("#attachment-tray"), state.attachments, true); }
  function find(attachmentId) {
    const current = state.attachments.find((file) => file.id === attachmentId); if (current) return current;
    const chats = state.temporaryActive && state.temporaryChat ? [...state.chats, state.temporaryChat] : state.chats;
    for (const chat of chats) for (const message of chat.messages) { const match = (message.attachments || []).find((file) => file.id === attachmentId); if (match) return match; }
    return null;
  }
  function handlePaste(event) {
    const items = [...(event.clipboardData?.items || [])];
    const files = items.filter((item) => item.kind === "file" && item.type.startsWith("image/")).map((item) => item.getAsFile()).filter(Boolean);
    if (files.length) { event.preventDefault(); addFiles(files); }
  }
  function handleDragEnter(event) {
    if (![...(event.dataTransfer?.types || [])].includes("Files")) return;
    event.preventDefault(); dragDepth += 1; $("#drop-overlay").classList.add("visible");
  }
  function handleDragLeave(event) { event.preventDefault(); dragDepth = Math.max(0, dragDepth - 1); if (!dragDepth) $("#drop-overlay").classList.remove("visible"); }
  function handleDrop(event) { event.preventDefault(); dragDepth = 0; $("#drop-overlay").classList.remove("visible"); addFiles(event.dataTransfer?.files || []); }
  return { addFiles, remove, find, handlePaste, handleDragEnter, handleDragLeave, handleDrop };
})();

/* Request serialization and local Ollama / OpenAI-compatible transports. */
const Backend = (() => {
  const baseUrl = () => (CONFIG.backend.protocol === "ollama" ? CONFIG.backend.ollamaBaseUrl : CONFIG.backend.apiBaseUrl).replace(/\/+$/, "");
  const endpointUrl = (endpoint) => `${baseUrl()}/${endpoint.replace(/^\/+/, "")}`;
  function pdfContext(attachments, remaining) {
    let context = ""; let used = 0;
    for (const file of attachments || []) {
      if (!file.type.startsWith("application/pdf") || !file.text) continue;
      const available = Math.max(0, Math.min(CONFIG.limits.maxPdfCharsPerFile, remaining - used));
      if (!available) break;
      const body = file.text.slice(0, available);
      const section = `\n\n[Attached PDF: ${file.name}]\n\`\`\`text\n${body}\n\`\`\``;
      context += section; used += body.length;
      if (body.length < file.text.length) context += `\n[PDF context truncated to the configured character budget.]`;
    }
    return { context, used };
  }
  function messageText(message) {
    const attachments = message.attachments || [];
    const { context } = pdfContext(attachments, CONFIG.limits.maxTotalContextChars);
    return `${message.text || ""}${context}`.trim();
  }
  function buildMessages(chat) {
    const system = (CONFIG.systemPrompts[chat.mode || "chat"] || CONFIG.systemPrompts.chat).replace(/LFM 3/g, CONFIG.modelName);
    let remainingContext = CONFIG.limits.maxTotalContextChars;
    const history = chat.messages.filter((message) => (message.role === "user" || message.role === "assistant") && !message.streaming).map((message) => {
      const { context, used } = pdfContext(message.attachments || [], remainingContext);
      remainingContext = Math.max(0, remainingContext - used);
      return { ...message, contentText: `${message.text || ""}${context}`.trim() };
    });
    return { system, history };
  }
  function buildOllamaPayload(chat) {
    const { system, history } = buildMessages(chat);
    const messages = [{ role: "system", content: system }];
    history.forEach((message) => {
      const images = (message.attachments || []).filter((file) => file.type.startsWith("image/") && file.dataUrl).map((file) => file.dataUrl.replace(/^data:[^,]+;base64,/, ""));
      messages.push({ role: message.role, content: message.contentText, ...(images.length ? { images } : {}) });
    });
    return { model: CONFIG.backend.ollamaModelTag || "lfm3", messages, stream: CONFIG.stream, options: { temperature: CONFIG.temperature, top_p: CONFIG.topP, num_predict: -1 } };
  }
  function buildOpenAIPayload(chat) {
    const { system, history } = buildMessages(chat);
    const messages = [{ role: "system", content: system }];
    history.forEach((message) => {
      const images = (message.attachments || []).filter((file) => file.type.startsWith("image/") && file.dataUrl);
      if (!images.length) messages.push({ role: message.role, content: message.contentText });
      else {
        const content = [{ type: "text", text: message.contentText }];
        images.forEach((file) => content.push({ type: "image_url", image_url: { url: file.dataUrl } }));
        messages.push({ role: message.role, content });
      }
    });
    return { model: CONFIG.backend.apiModelTag || CONFIG.modelName, messages, temperature: CONFIG.temperature, top_p: CONFIG.topP, stream: CONFIG.stream };
  }
  function request(chat) {
    const ollama = CONFIG.backend.protocol === "ollama";
    return {
      url: endpointUrl(ollama ? CONFIG.backend.ollamaChatEndpoint : CONFIG.backend.apiEndpoint),
      headers: { "Content-Type": "application/json", ...(CONFIG.backend.apiKey && !ollama ? { Authorization: `Bearer ${CONFIG.backend.apiKey}` } : {}) },
      body: JSON.stringify(ollama ? buildOllamaPayload(chat) : buildOpenAIPayload(chat)),
      protocol: ollama ? "ollama" : "openai",
    };
  }
  async function readError(response) { try { const data = await response.json(); return data.error?.message || data.error || data.message || `HTTP ${response.status}`; } catch (_) { return `HTTP ${response.status}`; } }
  async function* readOllama(response, onActivity) {
    if (!response.body?.getReader) { const data = await response.json(); onActivity?.(); const text = data.message?.content || data.response || ""; if (text) yield text; return; }
    const reader = response.body.getReader(); const decoder = new TextDecoder(); let buffer = "";
    try {
      while (true) {
        const { value, done } = await reader.read(); if (value?.byteLength) onActivity?.();
        buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
        const lines = buffer.split(/\r?\n/); buffer = lines.pop() || "";
        for (const line of lines) { if (!line.trim()) continue; const data = JSON.parse(line); if (data.error) { const err = new Error(data.error); err.isServerError = true; throw err; } onActivity?.(data); const token = data.message?.content || data.response || ""; if (token) yield token; if (data.done) return; }
        if (done) break;
      }
      if (buffer.trim()) { const data = JSON.parse(buffer); if (data.error) { const err = new Error(data.error); err.isServerError = true; throw err; } onActivity?.(data); const token = data.message?.content || data.response || ""; if (token) yield token; }
    } finally { reader.releaseLock(); }
  }
  async function* readOpenAI(response, onActivity) {
    if (!response.body?.getReader) { const data = await response.json(); onActivity?.(); const text = data.choices?.[0]?.message?.content || ""; if (text) yield text; return; }
    const reader = response.body.getReader(); const decoder = new TextDecoder(); let buffer = "";
    try {
      while (true) {
        const { value, done } = await reader.read(); if (value?.byteLength) onActivity?.();
        buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
        const events = buffer.split(/\r?\n\r?\n/); buffer = events.pop() || "";
        for (const event of events) for (const line of event.split(/\r?\n/)) {
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim(); if (payload === "[DONE]") return;
          const data = JSON.parse(payload); onActivity?.(data); const token = data.choices?.[0]?.delta?.content;
          if (typeof token === "string" && token) yield token;
        }
        if (done) break;
      }
      if (buffer.trim()) for (const line of buffer.split(/\r?\n/)) {
        if (!line.startsWith("data:")) continue;
        const payload = line.slice(5).trim(); if (payload === "[DONE]") return;
        const data = JSON.parse(payload); onActivity?.(data); const token = data.choices?.[0]?.delta?.content;
        if (typeof token === "string" && token) yield token;
      }
    } finally { reader.releaseLock(); }
  }
  async function* stream(chat, signal, onActivity) {
    const req = request(chat);
    const response = await fetch(req.url, { method: "POST", headers: req.headers, body: req.body, signal });
    if (!response.ok) { const err = new Error(await readError(response)); err.isServerError = true; err.status = response.status; throw err; }
    onActivity?.();
    yield* (req.protocol === "ollama" ? readOllama(response, onActivity) : readOpenAI(response, onActivity));
  }
  async function testConnection(signal) {
    const ollama = CONFIG.backend.protocol === "ollama";
    const url = endpointUrl(ollama ? CONFIG.backend.ollamaTagsEndpoint : CONFIG.backend.healthEndpoint);
    const headers = !ollama && CONFIG.backend.apiKey ? { Authorization: `Bearer ${CONFIG.backend.apiKey}` } : {};
    const response = await fetch(url, { method: "GET", headers, signal });
    if (!response.ok) throw new Error(`HTTP ${response.status} at ${url}`);
    if (!ollama) {
      let data = null; try { data = await response.json(); } catch (_) { /* Some compatible servers return an empty health response. */ }
      const models = Array.isArray(data?.data) ? data.data : [];
      if (!models.length) return { ok: true, text: "OpenAI-compatible endpoint is responding (/models)." };
      const tag = CONFIG.backend.apiModelTag.toLowerCase();
      const found = models.some((item) => String(item.id || item.name || "").toLowerCase() === tag);
      return { ok: found, text: found ? `OpenAI-compatible endpoint is responding. ${CONFIG.backend.apiModelTag} is available.` : `Endpoint is responding, but ${CONFIG.backend.apiModelTag} was not listed in /models.` };
    }
    const data = await response.json(); const models = Array.isArray(data.models) ? data.models : [];
    const tag = CONFIG.backend.ollamaModelTag.toLowerCase();
    const normalizeTag = (value) => String(value || "").toLowerCase().replace(/:latest$/, "");
    const found = models.some((item) => normalizeTag(item.name || item.model) === normalizeTag(tag));
    const notFound = `Ollama is responding, but ${CONFIG.backend.ollamaModelTag} is not installed. Run: ollama pull ${CONFIG.backend.ollamaModelTag}`;
    return { ok: found, text: found ? `Ollama is responding. ${CONFIG.backend.ollamaModelTag} is available.` : notFound };
  }
  return { buildOllamaPayload, buildOpenAIPayload, stream, testConnection };
})();

/* Chat lifecycle and generation control. */
const Chat = (() => {
  function titleFrom(text) {
    const cleaned = text.replace(/\s+/g, " ").trim(); return cleaned.length > 42 ? `${cleaned.slice(0, 39)}…` : cleaned || "Untitled chat";
  }
  function createChat(firstText = "") {
    const chat = { id: uid(), title: titleFrom(firstText), createdAt: Date.now(), updatedAt: Date.now(), pinned: false, mode: state.mode, messages: [] };
    if (state.temporaryActive) state.temporaryChat = chat;
    else { state.chats.push(chat); state.currentChatId = chat.id; }
    return chat;
  }
  function persistDraft() { Store.saveDraft($("#message-input").value); }
  function save() { Store.saveChats(); UI.renderSidebar(); }
  function copyMessage(messageId) {
    const message = Store.currentChat?.messages.find((item) => item.id === messageId);
    if (!message) return;
    copyToClipboard(message.text || "");
  }
  let temporaryExitTimer = null;
  function cancelTemporaryExit() {
    if (temporaryExitTimer !== null) { clearTimeout(temporaryExitTimer); temporaryExitTimer = null; }
    state.temporaryLeaving = false;
    $("#main-workspace").classList.remove("temporary-chat-leaving");
  }
  function finishTemporaryExit() {
    temporaryExitTimer = null;
    if (!state.temporaryLeaving || !state.temporaryActive) { cancelTemporaryExit(); return; }
    state.temporaryLeaving = false;
    const input = $("#message-input");
    const prior = state.temporaryReturn || { mode: "chat", text: "", attachments: [] };
    state.temporaryActive = false; state.temporaryChat = null; state.temporaryReturn = null;
    state.attachments = prior.attachments; state.mode = prior.mode; input.value = prior.text;
    if (state.view !== "models") state.view = "chat";
    resizeComposer(); setMode(prior.mode);
    const workspace = $("#main-workspace");
    workspace.classList.remove("temporary-chat-leaving");
    workspace.classList.add("temporary-returning");
    window.setTimeout(() => workspace.classList.remove("temporary-returning"), 320);
    UI.closeArtifact(); UI.render(); closeMobileSidebar(); if (state.view === "chat") input.focus();
  }
  function openNewChat() {
    if (state.busy) return toast("Stop the current response before starting a new chat.", true);
    cancelTemporaryExit(); UI.closeArtifact();
    state.temporaryActive = false; state.temporaryChat = null; state.temporaryReturn = null; state.view = "chat";
    state.currentChatId = null; state.attachments = []; state.editTargetId = null; state.mode = "chat";
    $("#message-input").value = ""; resizeComposer(); UI.render(); setMode("chat"); persistDraft(); closeMobileSidebar(); $("#message-input").focus();
  }
  function openChat(chatId) {
    if (state.busy) return toast("Stop the current response before switching chats.", true);
    const chat = state.chats.find((item) => item.id === chatId); if (!chat) return;
    cancelTemporaryExit(); UI.closeArtifact();
    state.temporaryActive = false; state.temporaryChat = null; state.temporaryReturn = null; state.view = "chat";
    state.currentChatId = chat.id; state.mode = chat.mode || "chat"; state.attachments = []; state.editTargetId = null;
    $("#message-input").value = ""; resizeComposer(); setMode(state.mode); UI.render(); closeMobileSidebar();
  }
  function toggleTemporaryChat() {
    if (state.busy) return toast("Stop the current response before switching chat modes.", true);
    if (state.pendingImports > 0) return toast("Wait for file reading to finish before switching chat modes.", true);
    if (state.temporaryLeaving) return;
    const input = $("#message-input");
    if (!state.temporaryActive) {
      UI.closeArtifact();
      state.temporaryReturn = { mode: state.mode, text: input.value, attachments: [...state.attachments] };
      state.temporaryActive = true;
      state.temporaryChat = { id: uid(), title: "Temporary chat", createdAt: Date.now(), updatedAt: Date.now(), pinned: false, mode: "chat", messages: [] };
      state.attachments = []; state.editTargetId = null; state.mode = "chat"; state.view = "chat";
      input.value = ""; resizeComposer(); setMode("chat");
      UI.render(); closeMobileSidebar(); input.focus();
      return;
    }
    state.temporaryLeaving = true;
    $("#main-workspace").classList.add("temporary-chat-leaving");
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) finishTemporaryExit();
    else temporaryExitTimer = window.setTimeout(finishTemporaryExit, 260);
  }
  function setMode(mode) {
    state.mode = mode === "notes" ? "notes" : "chat";
    $$(".mode-pill").forEach((button) => { const active = button.dataset.mode === state.mode; button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active)); });
    if (Store.currentChat) Store.currentChat.mode = state.mode;
    persistDraft();
  }
  function getCurrentText() { return $("#message-input").value.trim(); }
  async function send(textOverride) {
    if (state.busy || state.temporaryLeaving) return;
    if (state.pendingImports > 0) { toast("Wait for file reading to finish before sending."); return; }
    const input = $("#message-input"); const text = textOverride ?? input.value.trim();
    const attachments = [...state.attachments];
    if (!text && !attachments.length) { input.focus(); return; }
    let chat = Store.currentChat;
    if (state.editTargetId && chat) {
      const at = chat.messages.findIndex((message) => message.id === state.editTargetId);
      if (at >= 0) chat.messages.splice(at);
      state.editTargetId = null;
    }
    if (!chat) chat = createChat(text || attachments[0]?.name || "Attached files");
    chat.mode = state.mode; chat.updatedAt = Date.now();
    const userMessage = { id: uid(), role: "user", text, attachments, createdAt: Date.now(), mode: state.mode };
    chat.messages.push(userMessage);
    const assistant = { id: uid(), role: "assistant", modelName: CONFIG.modelName, text: "", createdAt: Date.now(), streaming: true };
    chat.messages.push(assistant);
    state.attachments = []; input.value = ""; resizeComposer(); persistDraft(); state.autoScroll = true;
    state.busy = true; updateComposerAction(); $("#send-button").focus({ preventScroll: true });
    save(); UI.renderWorkspace(); UI.renderMessages(); UI.renderAttachments($("#attachment-tray"), state.attachments, true);
    await generate(chat, userMessage, assistant);
  }
  async function generate(chat, userMessage, assistant) {
    const controller = new AbortController(); state.activeController = controller; state.abortReason = "";
    const started = performance.now(); let timedOut = false;
    let timeout = null;
    const resetTimeout = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => { timedOut = true; controller.abort(); }, CONFIG.requestTimeoutMs);
    };
    resetTimeout();
    try {
      for await (const token of Backend.stream(chat, controller.signal, resetTimeout)) { assistant.text += token; resetTimeout(); UI.renderMessages(); }
    } catch (error) {
      if (error?.name !== "AbortError" && !controller.signal.aborted) {
        const message = error.message || "request failed";
        const missingModel = /model.*not found|model not found/i.test(message);
        const ggufMismatch = /read gguf metadata|unsupported tensor|offset\+size exceeds file size/i.test(message);
        const selectedTag = CONFIG.backend.protocol === "ollama" ? CONFIG.backend.ollamaModelTag : CONFIG.backend.apiModelTag;
        if (!assistant.text && missingModel && CONFIG.backend.protocol === "ollama") assistant.text = `Ollama can't find the selected model **${selectedTag}**. Install it once by running **ollama pull ${selectedTag}** in a terminal, then try again.`;
        else if (!assistant.text && missingModel) assistant.text = `The configured endpoint can't find model **${selectedTag}**. Check the API Model Tag in Model Config & Diagnostics.`;
        else if (!assistant.text && ggufMismatch) assistant.text = `Model load error: ${message}\n\nThis GGUF quantization layout is not compatible with your Ollama version. For Ternary Bonsai 8B, use **hf.co/prism-ml/Ternary-Bonsai-8B-gguf:Ternary-Bonsai-8B-Q2_0_g64.gguf** instead of the legacy **Q2_0** file.`;
        else if (!assistant.text && error.isServerError) assistant.text = `${CONFIG.backend.protocol === "ollama" ? "Ollama" : "Model server"} error: ${message}`;
        else if (!assistant.text) assistant.text = `Connection error: ${message}\n\nCheck your local endpoint and CORS settings in **Model Config & Diagnostics**.`;
        else assistant.text += `\n\n[Stream interrupted: ${error.message || "request failed"}]`;
        toast(error.message || "The local model request failed.", true);
      } else if (timedOut && !assistant.text) {
        assistant.text = "The request timed out. Check that the local model is running and try again.";
      } else assistant.stopped = true;
    } finally {
      clearTimeout(timeout); assistant.streaming = false; assistant.latencyMs = Math.max(0, Math.round(performance.now() - started));
      state.busy = false; state.activeController = null; state.abortReason = ""; updateComposerAction();
      chat.updatedAt = Date.now(); save(); UI.renderMessages();
    }
  }
  function stop() { if (!state.busy || !state.activeController) return; state.abortReason = "user"; state.activeController.abort(); }
  function edit(messageId) {
    if (state.busy || state.temporaryLeaving) return toast("Stop the current response before editing.", true);
    const chat = Store.currentChat; const message = chat?.messages.find((item) => item.id === messageId); if (!message) return;
    state.editTargetId = messageId; state.attachments = (message.attachments || []).map((file) => ({ ...file }));
    $("#message-input").value = message.text || ""; resizeComposer(); UI.renderAttachments($("#attachment-tray"), state.attachments, true); $("#message-input").focus();
  }
  async function regenerate(messageId) {
    if (state.busy || state.temporaryLeaving) return;
    const chat = Store.currentChat; if (!chat) return;
    const at = chat.messages.findIndex((item) => item.id === messageId); if (at < 0) return;
    const priorUser = [...chat.messages.slice(0, at)].reverse().find((message) => message.role === "user"); if (!priorUser) return;
    chat.messages.splice(at); const assistant = { id: uid(), role: "assistant", modelName: CONFIG.modelName, text: "", createdAt: Date.now(), streaming: true };
    chat.messages.push(assistant); state.autoScroll = true; state.busy = true; updateComposerAction(); UI.renderMessages(); await generate(chat, priorUser, assistant);
  }
  return { send, stop, openNewChat, openChat, toggleTemporaryChat, setMode, copyMessage, edit, regenerate, persistDraft };
})();

/* Composer helpers and Settings / diagnostics. */
function resizeComposer() {
  const input = $("#message-input"); input.style.height = "auto"; input.style.height = `${Math.min(220, Math.max(57, input.scrollHeight))}px`;
  updateComposerAction();
}
function fallbackCopy(text, successMessage = "Copied to clipboard.") {
  const area = document.createElement("textarea"); area.value = text; area.style.position = "fixed"; area.style.opacity = "0"; document.body.append(area); area.select();
  let copied = false;
  try { copied = document.execCommand("copy"); } catch (_) { copied = false; }
  area.remove();
  if (copied) toast(successMessage); else toast("Clipboard access is unavailable.", true);
  return copied;
}
function copyToClipboard(text, successMessage = "Copied to clipboard.") {
  if (!navigator.clipboard?.writeText) { fallbackCopy(text, successMessage); return; }
  let writePromise;
  try { writePromise = navigator.clipboard.writeText(text); }
  catch (_) { fallbackCopy(text, successMessage); return; }
  let settled = false;
  const fallbackTimer = setTimeout(() => {
    if (settled) return;
    settled = true;
    fallbackCopy(text, successMessage);
  }, 800);
  Promise.resolve(writePromise).then(() => {
    if (settled) return;
    settled = true; clearTimeout(fallbackTimer); toast(successMessage);
  }).catch(() => {
    if (settled) return;
    settled = true; clearTimeout(fallbackTimer); fallbackCopy(text, successMessage);
  });
}
function closeMobileSidebar() { $("#app-shell").classList.remove("mobile-menu-open"); $("#mobile-scrim").classList.add("hidden"); }
function closeModelMenu(returnFocus = false) {
  $("#model-menu").classList.add("hidden");
  $("#model-picker-trigger").setAttribute("aria-expanded", "false");
  if (returnFocus) $("#model-picker-trigger").focus();
}
function toggleModelMenu() {
  const menu = $("#model-menu");
  const open = menu.classList.contains("hidden");
  menu.classList.toggle("hidden", !open);
  $("#model-picker-trigger").setAttribute("aria-expanded", String(open));
}
function syncModelPicker() {
  const selected = CONFIG.models.find((model) => model.id === Store.settings.modelId) || CONFIG.models[0];
  const available = ModelLibrary.chatModels();
  const isSelectedInstalled = available.some((model) => model.id === selected.id);
  $("#model-picker-label").textContent = `${selected.label}${isSelectedInstalled ? "" : " · missing"}`;
  const menu = $("#model-menu-options"); menu.replaceChildren();
  if (!available.length) { menu.append(make("p", "model-empty-note", "No chat models installed. Open Models to install one.")); return; }
  available.forEach((model) => {
    const option = make("button", `model-option${model.id === selected.id ? " selected" : ""}`);
    option.type = "button"; option.role = "menuitemradio"; option.dataset.action = "select-model"; option.dataset.modelId = model.id;
    option.setAttribute("aria-checked", String(model.id === selected.id));
    const copy = make("span", "model-option-copy"); copy.append(make("strong", "", model.label), make("small", "", `${model.company || "Local"} · ${model.ollamaTag}`));
    const check = document.createElementNS(SVG_NS, "svg"); check.setAttribute("class", "hugeicon model-check"); check.setAttribute("viewBox", "0 0 24 24"); check.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(SVG_NS, "use"); use.setAttribute("href", "#hugeicon-tick"); check.append(use);
    option.append(copy, check); menu.append(option);
  });
}
function selectModel(modelId) {
  const model = CONFIG.models.find((item) => item.id === modelId) || CONFIG.models[0];
  CONFIG.modelName = model.label;
  document.title = `${CONFIG.appName} · ${model.label}`;
  CONFIG.backend.ollamaModelTag = model.ollamaTag;
  CONFIG.backend.apiModelTag = model.apiTag;
  Store.settings.modelId = model.id;
  Store.settings.ollamaModelTag = model.ollamaTag;
  Store.settings.apiModelTag = model.apiTag;
  syncModelPicker();
  closeModelMenu();
  Store.saveSettings();
  UI.renderMessages(); UI.renderWorkspace();
}
function openSettings() {
  const settings = Store.settings;
  $("#setting-protocol").value = settings.protocol; $("#setting-ollama-url").value = settings.ollamaBaseUrl; $("#setting-ollama-tag").value = settings.ollamaModelTag;
  $("#setting-api-url").value = settings.apiBaseUrl; $("#setting-api-model-tag").value = settings.apiModelTag; $("#setting-api-key").value = settings.apiKey; $("#setting-persist-key").checked = settings.persistApiKey;
  $("#setting-temperature").value = settings.temperature; $("#setting-top-p").value = settings.topP;
  updateProtocolFields(); $("#diagnostics-result").textContent = "Test your local connection."; $("#diagnostics-result").className = "diagnostics-result";
  $("#settings-dialog").showModal();
}
function updateProtocolFields() {
  const isOllama = $("#setting-protocol").value === "ollama";
  $("#ollama-fields").classList.toggle("hidden", !isOllama); $("#openai-fields").classList.toggle("hidden", isOllama);
}
function saveSettings() {
  const settings = Store.settings;
  settings.protocol = $("#setting-protocol").value === "openai" ? "openai" : "ollama";
  settings.ollamaBaseUrl = $("#setting-ollama-url").value.trim() || "http://localhost:11434";
  settings.ollamaModelTag = $("#setting-ollama-tag").value.trim() || "lfm3";
  settings.apiBaseUrl = $("#setting-api-url").value.trim() || "http://localhost:8000/v1";
  settings.apiModelTag = $("#setting-api-model-tag").value.trim() || CONFIG.models.find((model) => model.id === settings.modelId)?.apiTag || "lfm3";
  settings.persistApiKey = $("#setting-persist-key").checked; settings.apiKey = $("#setting-api-key").value.trim();
  settings.temperature = clamp(Number($("#setting-temperature").value) || 0, 0, 2);
  settings.topP = clamp(Number($("#setting-top-p").value) || 0, 0, 1);
  Object.assign(CONFIG.backend, { protocol: settings.protocol, ollamaBaseUrl: settings.ollamaBaseUrl, ollamaModelTag: settings.ollamaModelTag, apiBaseUrl: settings.apiBaseUrl, apiModelTag: settings.apiModelTag, apiKey: settings.apiKey, persistApiKey: settings.persistApiKey });
  Object.assign(CONFIG, { temperature: settings.temperature, topP: settings.topP });
  Store.saveSettings(); UI.renderSidebar(); $("#settings-dialog").close(); toast("Settings saved locally.");
}
async function testConnection() {
  const result = $("#diagnostics-result"); result.textContent = "Checking…"; result.className = "diagnostics-result";
  const original = { ...Store.settings };
  Store.settings.protocol = $("#setting-protocol").value; Store.settings.ollamaBaseUrl = $("#setting-ollama-url").value.trim() || "http://localhost:11434";
  Store.settings.ollamaModelTag = $("#setting-ollama-tag").value.trim() || "lfm3"; Store.settings.apiBaseUrl = $("#setting-api-url").value.trim() || "http://localhost:8000/v1";
  Store.settings.apiModelTag = $("#setting-api-model-tag").value.trim() || CONFIG.models.find((model) => model.id === Store.settings.modelId)?.apiTag || "lfm3";
  Store.settings.apiKey = $("#setting-api-key").value.trim();
  Object.assign(CONFIG.backend, { protocol: Store.settings.protocol, ollamaBaseUrl: Store.settings.ollamaBaseUrl, ollamaModelTag: Store.settings.ollamaModelTag, apiBaseUrl: Store.settings.apiBaseUrl, apiModelTag: Store.settings.apiModelTag, apiKey: Store.settings.apiKey });
  const controller = new AbortController(); const timer = setTimeout(() => controller.abort(), CONFIG.requestTimeoutMs);
  try {
    const response = await Backend.testConnection(controller.signal); result.textContent = response.text; result.className = `diagnostics-result${response.ok ? " ok" : ""}`;
  } catch (error) {
    const detail = error.name === "AbortError" ? "Connection check timed out." : `${error.message || "Connection failed."}${/failed to fetch|networkerror/i.test(error.message || "") ? " Check that the endpoint allows this page's origin (CORS)." : ""}`;
    result.textContent = detail; result.className = "diagnostics-result error";
  } finally {
    clearTimeout(timer);
    Object.assign(Store.settings, original);
     Object.assign(CONFIG.backend, { protocol: original.protocol, ollamaBaseUrl: original.ollamaBaseUrl, ollamaModelTag: original.ollamaModelTag, apiBaseUrl: original.apiBaseUrl, apiModelTag: original.apiModelTag, apiKey: original.apiKey });
  }
}
function exportChat(chat) {
  if (!chat) return;
  const lines = [`# ${chat.title || "Untitled chat"}`, ``, `Mode: ${chat.mode || "chat"}`, ``];
  chat.messages.forEach((message) => {
    lines.push(`## ${message.role === "assistant" ? (message.modelName || CONFIG.modelName) : "You"}`, "");
    if (message.attachments?.length) message.attachments.forEach((file) => {
      const attachmentText = file.type.startsWith("application/pdf") && file.text ? `\n\`\`\`text\n${file.text}\n\`\`\`` : "";
      lines.push(`**Attachment:** ${file.name} (${file.type})`, attachmentText);
    });
    lines.push(message.text || "", "");
  });
  download(`${slug(chat.title)}.md`, lines.join("\n"), "text/markdown;charset=utf-8");
}
function slug(value) { return (value || "slm-chat").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "slm-chat"; }
function download(filename, contents, type) {
  const url = URL.createObjectURL(new Blob([contents], { type })); const anchor = document.createElement("a"); anchor.href = url; anchor.download = filename; anchor.style.display = "none"; document.body.append(anchor); anchor.click(); anchor.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function exportAll() { download("slm-1.0-chats.json", JSON.stringify({ app: CONFIG.appName, model: CONFIG.modelName, exportedAt: new Date().toISOString(), chats: state.chats }, null, 2), "application/json;charset=utf-8"); }
function clearLocalData() {
  if (!window.confirm("Clear all SLM 1.0 chats, settings, and drafts from this browser? This cannot be undone.")) return;
  Object.values(CONFIG.storage).forEach((value) => { if (typeof value === "string" && value.endsWith("_v1")) localStorage.removeItem(CONFIG.storage.prefix + value); });
  state.chats = []; state.currentChatId = null; state.attachments = []; $("#message-input").value = ""; $("#settings-dialog").close(); UI.render(); toast("Local data cleared.");
  setTimeout(() => window.location.reload(), 500);
}

/* Event routing uses data-action hooks so content nodes stay declarative. */
document.addEventListener("click", async (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) {
    if (!event.target.closest(".attach-control")) { $("#attach-menu").classList.add("hidden"); $("#attach-button").setAttribute("aria-expanded", "false"); }
    if (!event.target.closest(".model-picker")) closeModelMenu();
    return;
  }
  const action = target.dataset.action;
  if (!target.closest(".model-picker")) closeModelMenu();
  const chatId = target.dataset.chatId;
  const attachmentId = target.dataset.attachmentId;
  const modelTag = target.dataset.modelTag;
  switch (action) {
    case "new-chat": Chat.openNewChat(); break;
    case "open-chat": Chat.openChat(chatId); break;
    case "show-models-view": UI.closeArtifact(); state.view = "models"; UI.renderWorkspace(); ModelLibrary.render(); closeMobileSidebar(); if (!state.modelManager.loading) ModelLibrary.refresh(); break;
    case "toggle-temporary-chat": Chat.toggleTemporaryChat(); break;
    case "focus-search": $("#chat-search").focus(); if (window.innerWidth < 768) { $("#app-shell").classList.add("mobile-menu-open"); $("#mobile-scrim").classList.remove("hidden"); } break;
    case "toggle-sidebar": {
      const collapsed = $("#app-shell").classList.toggle("sidebar-collapsed");
      $(".sidebar-toggle").setAttribute("aria-label", collapsed ? "Expand sidebar" : "Collapse sidebar");
      $("#sidebar-reveal").setAttribute("aria-label", collapsed ? "Expand sidebar" : "Collapse sidebar");
      break;
    }
    case "toggle-library": UI.showLibrary(); break;
    case "open-settings": openSettings(); closeMobileSidebar(); break;
    case "close-settings": $("#settings-dialog").close(); break;
    case "open-mobile-sidebar": $("#app-shell").classList.add("mobile-menu-open"); $("#mobile-scrim").classList.remove("hidden"); break;
    case "close-mobile-sidebar": closeMobileSidebar(); break;
    case "toggle-model-menu": toggleModelMenu(); break;
    case "select-model": selectModel(target.dataset.modelId); break;
    case "install-model": await ModelLibrary.install(target.dataset.modelId); break;
    case "remove-model": await ModelLibrary.remove(target.dataset.modelId); break;
    case "remove-installed-model": await ModelLibrary.removeInstalledTag(modelTag); break;
    case "refresh-models": await ModelLibrary.refresh(); break;
    case "pin-chat": { const chat = state.chats.find((item) => item.id === chatId); if (chat) { chat.pinned = !chat.pinned; Store.saveChats(); UI.renderSidebar(); } break; }
    case "rename-chat": state.renameId = chatId; UI.renderSidebar(); break;
    case "export-chat": exportChat(state.chats.find((item) => item.id === chatId)); break;
    case "delete-chat": {
      const chat = state.chats.find((item) => item.id === chatId); if (!chat) break;
      if (target.dataset.confirm === "true") { state.chats = state.chats.filter((item) => item.id !== chatId); if (state.currentChatId === chatId) { state.currentChatId = null; UI.closeArtifact(); } Store.saveChats(); UI.render(); }
      else { target.replaceChildren(); target.textContent = "Sure?"; target.classList.add("is-confirming"); target.dataset.confirm = "true"; target.title = "Click again to delete"; setTimeout(() => { if (target.isConnected) { target.replaceChildren(); appendIcon(target, "delete"); target.classList.remove("is-confirming"); delete target.dataset.confirm; target.title = "Delete"; } }, 2600); }
      break;
    }
    case "toggle-attach-menu": { const menu = $("#attach-menu"); menu.classList.toggle("hidden"); $("#attach-button").setAttribute("aria-expanded", String(!menu.classList.contains("hidden"))); break; }
    case "upload-pdf": case "upload-image": case "upload-any": {
      const input = $("#file-input"); input.accept = action === "upload-pdf" ? ".pdf,application/pdf" : action === "upload-image" ? CONFIG.limits.allowedImageTypes.join(",") : ".pdf,application/pdf," + CONFIG.limits.allowedImageTypes.join(",");
      input.value = ""; input.click(); $("#attach-menu").classList.add("hidden"); $("#attach-button").setAttribute("aria-expanded", "false"); break;
    }
    case "remove-attachment": Attachments.remove(attachmentId); break;
    case "preview-pdf": UI.showPreview(Attachments.find(attachmentId)); break;
    case "lightbox": { const file = Attachments.find(attachmentId); if (file?.dataUrl) { $("#lightbox-image").src = file.dataUrl; $("#lightbox-image").alt = file.name || "Attached image"; $("#lightbox-dialog").showModal(); } else if (file && state.pendingImports > 0) toast("Image is still loading."); else toast("This image preview is not available in saved storage.", true); break; }
    case "close-preview": $("#preview-dialog").close(); break;
    case "close-lightbox": $("#lightbox-dialog").close(); break;
    case "send": Chat.send(); break;
    case "stop": Chat.stop(); break;
    case "jump-bottom": UI.scrollToBottom(); break;
    case "copy-message": Chat.copyMessage(target.dataset.messageId); break;
    case "edit-message": Chat.edit(target.dataset.messageId); break;
    case "regenerate": Chat.regenerate(target.dataset.messageId); break;
    case "copy-code": {
      const code = state.codeBlocks.get(target.dataset.codeId)?.text || "";
      copyToClipboard(code, "Code copied.");
      break;
    }
    case "preview-html": UI.toggleArtifact(target.dataset.codeId); break;
    case "close-artifact": UI.closeArtifact(); break;
    case "reload-artifact": UI.reloadArtifact(); break;
    case "toggle-artifact-expand": UI.toggleArtifactExpand(); break;
    case "voice-input": startVoiceInput(); break;
    case "test-connection": await testConnection(); break;
    case "save-settings": saveSettings(); break;
    case "reveal-api-key": { const field = $("#setting-api-key"); const reveal = field.type === "password"; field.type = reveal ? "text" : "password"; target.textContent = reveal ? "Hide" : "Show"; break; }
    case "export-all": exportAll(); break;
    case "clear-data": clearLocalData(); break;
  }
});

function startVoiceInput() {
  const API = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!API) { toast("Voice input is not supported in this browser."); return; }
  const recognition = new API(); recognition.lang = navigator.language || "en-US"; recognition.interimResults = false;
  recognition.onresult = (event) => { const input = $("#message-input"); input.value = `${input.value}${input.value ? " " : ""}${event.results[0][0].transcript}`; resizeComposer(); input.focus(); };
  recognition.onerror = () => toast("Voice input could not start.", true); recognition.start();
}

document.addEventListener("change", (event) => {
  if (event.target.id === "file-input") Attachments.addFiles(event.target.files || []);
});
syncModelPicker();
document.title = `${CONFIG.appName} · ${CONFIG.modelName}`;
$("#message-input").addEventListener("input", () => { resizeComposer(); Chat.persistDraft(); });
$("#message-input").addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing) { event.preventDefault(); Chat.send(); }
});
$("#chat-search").addEventListener("input", (event) => { state.search = event.target.value; UI.renderSidebar(); });
$("#settings-form").addEventListener("submit", (event) => event.preventDefault());
$("#setting-protocol").addEventListener("change", updateProtocolFields);
$$(".mode-pill").forEach((button) => button.addEventListener("click", () => Chat.setMode(button.dataset.mode)));
$("#starter-prompts").addEventListener("click", (event) => { const button = event.target.closest("[data-prompt]"); if (!button) return; $("#message-input").value = button.dataset.prompt; resizeComposer(); $("#message-input").focus(); Chat.persistDraft(); });
$("#model-search").addEventListener("input", (event) => { state.modelManager.query = event.target.value; ModelLibrary.render(); });
$("#chat-scroll").addEventListener("scroll", () => {
  const el = $("#chat-scroll"); const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
  state.autoScroll = distance <= CONFIG.ui.autoScrollThresholdPx;
  $("#jump-bottom").classList.toggle("hidden", state.autoScroll || !Store.currentChat?.messages.length);
});
document.addEventListener("paste", Attachments.handlePaste);
const workspace = $("#main-workspace");
workspace.addEventListener("dragenter", Attachments.handleDragEnter); workspace.addEventListener("dragover", (event) => { if ([...(event.dataTransfer?.types || [])].includes("Files")) event.preventDefault(); });
workspace.addEventListener("dragleave", Attachments.handleDragLeave); workspace.addEventListener("drop", Attachments.handleDrop);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.artifactExpanded && !document.querySelector("dialog[open]")) { event.preventDefault(); UI.setArtifactExpanded(false); return; }
  if (event.key === "Escape") { $("#attach-menu").classList.add("hidden"); closeModelMenu(); closeMobileSidebar(); return; }
  if (!$("#model-menu").classList.contains("hidden") && ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
    const options = $$(".model-option");
    const activeIndex = options.indexOf(document.activeElement);
    const currentIndex = activeIndex < 0 ? options.findIndex((option) => option.getAttribute("aria-checked") === "true") : activeIndex;
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : (currentIndex + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
    event.preventDefault(); options[nextIndex]?.focus(); return;
  }
  const target = event.target; const writing = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target.isContentEditable;
  if (event.key === "/" && !writing && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    if (window.innerWidth < 768) { $("#app-shell").classList.add("mobile-menu-open"); $("#mobile-scrim").classList.remove("hidden"); }
    $("#chat-search").focus();
  }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); Chat.openNewChat(); }
  if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === "o") { event.preventDefault(); Chat.openNewChat(); }
});

/* Boot. Restore a text-only draft; attachment data remains attached to saved messages. */
UI.greeting(); UI.initStarters(); UI.initArtifactResize(); syncModelPicker(); UI.render(); ModelLibrary.refresh();
try {
  const draft = JSON.parse(localStorage.getItem(CONFIG.storage.prefix + CONFIG.storage.draftKey) || "null");
  if (draft && typeof draft.text === "string") { $("#message-input").value = draft.text; resizeComposer(); if (draft.mode) Chat.setMode(draft.mode); }
} catch (_) { /* Ignore a corrupt optional draft. */ }
const voiceApi = window.SpeechRecognition || window.webkitSpeechRecognition;
$("#voice-button").disabled = !voiceApi;
$("#voice-button").title = voiceApi ? "Voice input" : "Voice input unavailable in this browser";
if (window.__pdfJsUnavailable) console.info("PDF.js could not load; PDF text extraction will show an inline fallback message.");
