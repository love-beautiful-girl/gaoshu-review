// 伴学智能体模块（右侧固定面板）
// 1) 始终自动接收当前打开的题目上下文（题号/题型/题干/选项/答案/精解/知识点/分步拆解）
// 2) 默认离线智能伴学引擎（无需 Key，开箱即用，精准匹配名词/步骤/原因/技巧）
// 3) 可选接入任意 OpenAI 兼容在线大模型（DeepSeek / 通义千问 / Gemini / OpenAI / Ollama）

(() => {
  "use strict";

  const CFG_KEY = "gaoshu_tutor_api_cfg_v1";
  const CHAT_KEY = "gaoshu_tutor_chats_v1";
  const WIDTH_KEY = "gaoshu_tutor_panel_width_v1";
  const DEFAULT_AGENT_W = 380;
  const MIN_AGENT_W = 280;
  const MAX_AGENT_W = 820;

  const API_PRESETS = {
    deepseek: { label: "DeepSeek", baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" },
    qwen: { label: "通义千问", baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1", model: "qwen-plus" },
    gemini: { label: "Gemini", baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai", model: "gemini-2.5-flash" },
    openai: { label: "OpenAI", baseUrl: "https://api.openai.com/v1", model: "gpt-4o-mini" },
    ollama: { label: "本地 Ollama", baseUrl: "http://127.0.0.1:11434/v1", model: "qwen2.5:7b" }
  };

  let cfg = loadJson(CFG_KEY, { enabled: false, baseUrl: "", apiKey: "", model: "", panelOpen: true });
  let chats = loadJson(CHAT_KEY, {}); // { [`ch${chId}_${qId}`]: { messages: [...], ... } }
  let desiredPanelWidth = loadPanelWidth();
  let activeChapterId = window.ACTIVE_CHAPTER_ID || 1;
  let activeChapterTitle = "第一章 函数 极限 连续";
  let activeChapterCn = "一";
  let activeQuestion = null;
  let sending = false;
  let fitRafId = 0;
  let agentResizeObserver = null;
  let mainResizeObserver = null;

  function loadPanelWidth() {
    try {
      const raw = Number(localStorage.getItem(WIDTH_KEY));
      if (Number.isFinite(raw) && raw >= MIN_AGENT_W) return Math.round(raw);
    } catch {}
    return DEFAULT_AGENT_W;
  }

  function savePanelWidth(w) {
    try { localStorage.setItem(WIDTH_KEY, String(Math.round(w))); } catch {}
  }

  function getActiveChId(q) {
    return Number((q && q._chapterId) || activeChapterId || window.ACTIVE_CHAPTER_ID || 1);
  }
  function getChatKey(qOrId, chOverride) {
    if (qOrId && typeof qOrId === "object") {
      return `ch${getActiveChId(qOrId)}_${qOrId.id}`;
    }
    const chId = Number(chOverride || activeChapterId || window.ACTIVE_CHAPTER_ID || 1);
    return `ch${chId}_${qOrId}`;
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? { ...fallback, ...JSON.parse(raw) } : { ...fallback };
    } catch {
      return { ...fallback };
    }
  }
  function saveCfg() {
    try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch {}
  }
  function saveChats() {
    try { localStorage.setItem(CHAT_KEY, JSON.stringify(chats)); } catch {}
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtRich(str) {
    if (!str) return "";
    const parts = String(str).split(/(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$[^$]+\$)/g);
    return parts.map((p) => {
      if (p.startsWith("$") || p.startsWith("\\[") || p.startsWith("\\(")) {
        return p.replace(/</g, "&lt;");
      }
      return p
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/`([^`]+)`/g, "<code>$1</code>");
    }).join("");
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false,
        strict: false
      });
    } catch {}
    if (el.id === "agentMessages" || (el.closest && el.closest("#agentMessages"))) {
      fitAgentMath(el);
    }
  }

  function injectMathBreakPoints(container) {
    if (!container) return;
    container.querySelectorAll(".katex-html").forEach((khtml) => {
      if (khtml.dataset.wbrReady === "1") return;
      const bases = Array.from(khtml.children).filter((ch) => ch.classList && ch.classList.contains("base"));
      if (bases.length > 1) {
        for (let i = 1; i < bases.length; i++) {
          const prev = bases[i].previousSibling;
          if (!prev || prev.nodeName !== "WBR") {
            khtml.insertBefore(document.createElement("wbr"), bases[i]);
          }
        }
      }
      khtml.dataset.wbrReady = "1";
    });
  }

  function getInnerContentWidth(el) {
    if (!el) return 0;
    const cs = getComputedStyle(el);
    const pl = parseFloat(cs.paddingLeft) || 0;
    const pr = parseFloat(cs.paddingRight) || 0;
    return Math.max(0, el.clientWidth - pl - pr);
  }

  function resetMathFitStyles(root) {
    root.querySelectorAll(".katex-display").forEach((disp) => {
      disp.classList.remove("math-scaled");
      disp.style.height = "";
      disp.style.overflow = "";
      const k = disp.querySelector(":scope > .katex");
      if (k) {
        k.style.fontSize = "";
        k.style.transform = "";
        k.style.transformOrigin = "";
        k.style.width = "";
      }
    });
    root.querySelectorAll(".katex").forEach((k) => {
      if (k.closest(".katex-display")) return;
      k.classList.remove("math-inline-scaled");
      k.style.fontSize = "";
      k.style.width = "";
      k.style.height = "";
      k.style.overflow = "";
      const khtml = k.querySelector(":scope > .katex-html");
      if (khtml) {
        khtml.style.display = "";
        khtml.style.transform = "";
        khtml.style.transformOrigin = "";
        khtml.style.width = "";
      }
    });
  }

  function measureWidestBase(katexEl) {
    let maxW = 0;
    katexEl.querySelectorAll(".katex-html > .base").forEach((b) => {
      const w = b.getBoundingClientRect().width;
      if (w > maxW) maxW = w;
    });
    return Math.ceil(maxW);
  }

  function fitAgentMath(container) {
    const target = container || document.getElementById("agentMessages");
    if (!target) return;
    const bubbles = target.classList && target.classList.contains("agent-bubble")
      ? [target]
      : Array.from(target.querySelectorAll(".agent-bubble"));
    if (!bubbles.length) return;

    injectMathBreakPoints(target);

    for (const bubble of bubbles) {
      const bubbleAvail = getInnerContentWidth(bubble);
      if (bubbleAvail <= 20) continue;

      // Always reset first so widening the panel immediately restores normal size & natural wrapping
      resetMathFitStyles(bubble);

      // Fit display math blocks ($$...$$)
      bubble.querySelectorAll(".katex-display").forEach((disp) => {
        const k = disp.querySelector(":scope > .katex");
        if (!k) return;
        const host = disp.parentElement || bubble;
        const avail = Math.min(bubbleAvail, getInnerContentWidth(host) || bubbleAvail);
        if (avail <= 20) return;

        const curW = Math.max(disp.scrollWidth, measureWidestBase(k));
        if (curW <= avail + 0.5) return;

        const fontRatio = Math.max(0.68, Math.min(1, (avail - 2) / curW));
        k.style.fontSize = `${(1.08 * fontRatio).toFixed(3)}em`;

        const afterFontW = Math.max(disp.scrollWidth, measureWidestBase(k));
        if (afterFontW <= avail + 0.5) return;

        // Unbreakable wide block (e.g. long fraction/matrix): scale proportionally & adjust box height
        const scale = Math.max(0.32, (avail - 2) / afterFontW);
        k.style.width = `${afterFontW}px`;
        k.style.transformOrigin = "left top";
        k.style.transform = `scale(${scale.toFixed(4)})`;
        const scaledRect = k.getBoundingClientRect();
        disp.style.height = `${Math.ceil(scaledRect.height) + 2}px`;
        disp.classList.add("math-scaled");
      });

      // Fit inline math ($...$) that contains an unbreakable wide .base
      bubble.querySelectorAll(".katex").forEach((k) => {
        if (k.closest(".katex-display")) return;
        const khtml = k.querySelector(":scope > .katex-html");
        if (!khtml) return;
        const host = k.closest(".agent-inline-card, p, li, td, th") || bubble;
        const avail = Math.min(bubbleAvail, getInnerContentWidth(host) || bubbleAvail);
        if (avail <= 20) return;

        const maxBaseW = measureWidestBase(k);
        if (maxBaseW <= avail + 0.5) return;

        const fontRatio = Math.max(0.68, Math.min(1, (avail - 2) / maxBaseW));
        k.style.fontSize = `${(1.08 * fontRatio).toFixed(3)}em`;

        const afterFontW = measureWidestBase(k);
        if (afterFontW <= avail + 0.5) return;

        const scale = Math.max(0.32, (avail - 2) / afterFontW);
        k.classList.add("math-inline-scaled");
        khtml.style.display = "inline-block";
        khtml.style.width = `${afterFontW}px`;
        khtml.style.transformOrigin = "left top";
        khtml.style.transform = `scale(${scale.toFixed(4)})`;
        const scaledRect = khtml.getBoundingClientRect();
        k.style.width = `${Math.ceil(avail)}px`;
        k.style.height = `${Math.ceil(scaledRect.height) + 2}px`;
      });
    }
  }

  function scheduleFitAgentMath() {
    if (fitRafId) cancelAnimationFrame(fitRafId);
    fitRafId = requestAnimationFrame(() => {
      fitRafId = 0;
      fitAgentMath(document.getElementById("agentMessages"));
    });
  }

  function getAgentWidthBounds() {
    const vw = window.innerWidth || document.documentElement.clientWidth || 1280;
    if (vw <= 1180) {
      return { min: MIN_AGENT_W, max: Math.max(MIN_AGENT_W, vw - 24) };
    }
    const desktopHardCap = Math.min(MAX_AGENT_W, vw - 360);
    const sidebarEl = document.getElementById("sidebar");
    const sidebarVisible = !!(
      sidebarEl &&
      !document.body.classList.contains("sidebar-collapsed") &&
      getComputedStyle(sidebarEl).display !== "none"
    );
    const sidebarW = sidebarVisible ? Math.round(sidebarEl.getBoundingClientRect().width) : 0;
    const safeCap = sidebarW > 0
      ? Math.min(desktopHardCap, Math.max(MIN_AGENT_W, vw - sidebarW - 340))
      : desktopHardCap;
    return { min: MIN_AGENT_W, max: Math.max(MIN_AGENT_W, safeCap) };
  }

  function clampAgentWidth(width) {
    const num = Number(width);
    const base = Number.isFinite(num) && num > 0 ? num : DEFAULT_AGENT_W;
    const { min, max } = getAgentWidthBounds();
    return Math.round(Math.min(max, Math.max(min, base)));
  }

  function syncMainAreaLayout() {
    const mainEl = document.querySelector(".main-area");
    if (!mainEl) return;
    const w = mainEl.getBoundingClientRect().width;
    if (w <= 0) return;
    document.body.classList.toggle("main-compact", w < 720);
    document.body.classList.toggle("main-narrow", w < 560);
  }

  function applyPanelWidth(width, { persist = false } = {}) {
    const { min, max } = getAgentWidthBounds();
    const clamped = clampAgentWidth(width);
    document.documentElement.style.setProperty("--agent-w", `${clamped}px`);
    const resizer = document.getElementById("agentResizer");
    if (resizer) {
      resizer.setAttribute("aria-valuemin", String(min));
      resizer.setAttribute("aria-valuemax", String(max));
      resizer.setAttribute("aria-valuenow", String(clamped));
    }
    if (persist) {
      desiredPanelWidth = clamped;
      savePanelWidth(clamped);
    }
    syncMainAreaLayout();
    scheduleFitAgentMath();
    return clamped;
  }

  function initPanelResizer() {
    const resizer = document.getElementById("agentResizer");
    const panel = document.getElementById("agentPanel");
    if (!resizer || !panel) return;

    let dragging = false;
    let activePointerId = null;
    let startX = 0;
    let startW = DEFAULT_AGENT_W;
    let pendingW = DEFAULT_AGENT_W;
    let dragRaf = 0;

    const flushWidth = () => {
      dragRaf = 0;
      applyPanelWidth(pendingW, { persist: false });
    };

    const endDrag = (commit) => {
      if (!dragging) return;
      dragging = false;
      if (dragRaf) {
        cancelAnimationFrame(dragRaf);
        dragRaf = 0;
      }
      document.body.classList.remove("agent-resizing");
      resizer.classList.remove("dragging");
      if (activePointerId !== null) {
        try {
          if (resizer.hasPointerCapture && resizer.hasPointerCapture(activePointerId)) {
            resizer.releasePointerCapture(activePointerId);
          }
        } catch {}
      }
      activePointerId = null;
      if (commit) {
        applyPanelWidth(pendingW, { persist: true });
      }
    };

    resizer.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      dragging = true;
      activePointerId = e.pointerId;
      startX = e.clientX;
      startW = Math.round(panel.getBoundingClientRect().width) || desiredPanelWidth;
      pendingW = startW;
      document.body.classList.add("agent-resizing");
      resizer.classList.add("dragging");
      try { resizer.setPointerCapture(e.pointerId); } catch {}
    });

    resizer.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const deltaX = startX - e.clientX;
      pendingW = startW + deltaX;
      if (!dragRaf) {
        dragRaf = requestAnimationFrame(flushWidth);
      }
    });

    resizer.addEventListener("pointerup", () => endDrag(true));
    resizer.addEventListener("pointercancel", () => endDrag(true));
    resizer.addEventListener("lostpointercapture", () => endDrag(true));

    resizer.addEventListener("dblclick", (e) => {
      e.preventDefault();
      desiredPanelWidth = DEFAULT_AGENT_W;
      applyPanelWidth(DEFAULT_AGENT_W, { persist: true });
      showMiniNotice(`已恢复默认宽度（${DEFAULT_AGENT_W}px）`);
    });

    resizer.addEventListener("keydown", (e) => {
      const cur = Math.round(panel.getBoundingClientRect().width) || desiredPanelWidth;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        applyPanelWidth(cur + 24, { persist: true });
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        applyPanelWidth(cur - 24, { persist: true });
      } else if (e.key === "Home" || e.key === "Enter") {
        e.preventDefault();
        desiredPanelWidth = DEFAULT_AGENT_W;
        applyPanelWidth(DEFAULT_AGENT_W, { persist: true });
      }
    });

    // Observe agent message container & main area for seamless live reflow
    if (typeof ResizeObserver === "function") {
      const msgEl = document.getElementById("agentMessages");
      if (msgEl) {
        agentResizeObserver = new ResizeObserver(() => scheduleFitAgentMath());
        agentResizeObserver.observe(msgEl);
      }
      const mainEl = document.querySelector(".main-area");
      if (mainEl) {
        mainResizeObserver = new ResizeObserver(() => syncMainAreaLayout());
        mainResizeObserver.observe(mainEl);
      }
    }

    window.addEventListener("resize", () => {
      applyPanelWidth(desiredPanelWidth, { persist: false });
    });

    document.getElementById("sidebarCollapseBtn")?.addEventListener("click", () => {
      requestAnimationFrame(() => applyPanelWidth(desiredPanelWidth, { persist: false }));
    });
    document.getElementById("sidebarOpenBtn")?.addEventListener("click", () => {
      requestAnimationFrame(() => applyPanelWidth(desiredPanelWidth, { persist: false }));
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => scheduleFitAgentMath());
    }

    applyPanelWidth(desiredPanelWidth, { persist: false });
  }

  // ===== Offline Smart Math Tutor Engine =====
  function buildLocalReply(q, userMsg) {
    const chId = getActiveChId(q);
    const isCh1Q1 = chId === 1 && q.id === 1;
    const msg = userMsg.trim().toLowerCase();
    const knowCards = typeof window.getQuestionKnowledge === "function" ? window.getQuestionKnowledge(q) : [];
    const allCards = window.KNOWLEDGE_CARDS || [];
    const steps = (window.TUTOR_STEPS && window.TUTOR_STEPS[q.id]) || null;

    // 1. Specific step request ("第1步", "第一步", "第2步", ...)
    const stepMatch = msg.match(/第\s*([1-9一二三四五六])\s*步/);
    if (stepMatch) {
      const cnMap = { "一": 1, "二": 2, "三": 3, "四": 4, "五": 5, "六": 6 };
      const idx = (cnMap[stepMatch[1]] || Number(stepMatch[1])) - 1;
      if (steps && steps[idx]) {
        return `好的，我们单独把 **第 ${idx + 1} 步** 掰开看：<br><br><strong>${steps[idx].t}</strong><br>${steps[idx].c}<br><br>这步如果还有哪个符号看不懂（比如 \`lg\`、\`arcsin\`、\`分母\`），直接打字问我！`;
      }
      if (steps && idx >= steps.length) {
        return `这道题的保姆级拆解一共只有 **${steps.length} 步**哦！你可以问我第 1 到第 ${steps.length} 步，或者点「给我完整思路」。`;
      }
    }

    // 2. Ask about a specific math term / symbol ("lg", "真数", "分母", "arcsin", etc.)
    const isWhyQuestion = /为什么|原因|依据|剔除|排除|报错|容易错|坑|错哪/.test(msg);
    const termHits = allCards.filter((c) => {
      const keys = [
        ...(c.keywords || []).map((k) => k.replace(/^\\+/, "").replace(/\{+$/, "").toLowerCase()),
        ...c.title.toLowerCase().split(/[\s/（）()&·]+/)
      ].filter((w) => w && w.length >= 2);
      return keys.some((k) => msg.includes(k));
    });
    if (termHits.length && !/答案|选哪个|结果/.test(msg) && (!isWhyQuestion || isCh1Q1)) {
      const top = termHits.slice(0, 2);
      const body = top.map((kc) => `<div class="agent-inline-card"><strong>📘 ${kc.title}</strong><br>${kc.html}</div>`).join("");
      const tie = /剔除|排除|不能等于|为什么.*1|为什么.*0/.test(msg) && isCh1Q1
        ? `<br>结合本题 **#1**：\`x = 1\` 会让 $\\lg\\frac{1+x}{1-x}$ 里的分母 $1-x = 0$，除法直接报错，真数也算不出来，所以 $x=1$ 必须剔除！`
        : "";
      return `没问题，我用白话解释一下你问的概念：${body}${tie}`;
    }

    // 3. Why / reason / trap questions
    if (/为什么|原因|依据|剔除|排除|不能|报错|容易错|坑|错哪|注意/.test(msg)) {
      const parts = [];
      if (isCh1Q1 && /1|分母|剔除|排除|lg|真数|大于/.test(msg)) {
        return `好问题！这两个点恰恰是 **#1** 最容易糊涂的地方：<br><br>① <strong>为什么 $\\lg$ 后面必须 $\\gt 0$？</strong> $\\lg$ 后面的 $\\frac{1+x}{1-x}$ 叫<strong>「真数」</strong>。$\\lg$ 是以 $10$ 为底的对数，而 $10$ 的任何次方永远是正数，永远算不出 $0$ 或负数，所以真数必须严格 $\\gt 0$！<br><br>② <strong>为什么 $x=1$ 要剔除？</strong> 把 $x=1$ 代进真数 $\\frac{1+x}{1-x}$，分母变成 $1-1=0$！除数为 $0$ 直接报错，整个真数都不存在，所以 $x=1$ 必须用小括号 <strong>$1)$</strong> 踢出去！`;
      }
      if (q.keyPoint) parts.push(`<strong>⚡ 核心原因 / 避坑：</strong>${q.keyPoint}`);
      if (steps) {
        parts.push(`<strong>📌 本题完整依据（第 1 步开始）：</strong><br>` + steps.map((s, i) => `<strong>${i + 1}. ${s.t}：</strong>${s.c}`).join("<br><br>"));
      } else {
        parts.push(`<strong>💡 提示：</strong>${q.hint}`);
        if (knowCards.length) {
          parts.push(`<strong>相关基础规则：</strong>${knowCards.slice(0, 2).map((c) => `「${c.title}」（${c.summary}）`).join("、")}。你想听哪个展开讲？`);
        }
      }
      return parts.join("<br><br>");
    }

    // 4. Ask for explanation of concepts used in this question
    if (/知识点|概念|名词|基础|公式|用到什么/.test(msg)) {
      if (!knowCards.length) return `本题主要考察综合逻辑推理，你可以直接问我「第一步怎么看」或「给我完整步骤」。`;
      return `做 **#${q.id}** 主要会用到这 **${knowCards.length}** 个基础点：<br>` +
        knowCards.map((kc) => `<div class="agent-inline-card"><strong>📘 ${kc.title}</strong><br>${kc.summary}</div>`).join("") +
        `<br>告诉我你想深挖哪一个（比如输入「讲讲${knowCards[0].title.slice(0, 4)}」），我马上给你细讲！`;
    }

    // 5. Ask for first step / hint / how to start
    if (/第一步|怎么看|怎么开始|思路|提示|切入|不会做|没思路|引导/.test(msg)) {
      if (steps && steps.length) {
        return `别慌，我们先只看**第一步**，不剧透后面的：<br><br><strong>第 1 步 · ${steps[0].t}</strong><br>${steps[0].c}<br><br>想继续看的话，回复「第 2 步」或「看完整步骤」！`;
      }
      return `给你个不剧透的切入点：<br><br><strong>💡 思路提示：</strong>${q.hint}<br><br>试着在草稿纸上写一下，写不下去就回复「看不懂」或「看完整步骤」，我把答案和推导拆给你看！`;
    }

    // 6. Ask for shortcut / summary / exam tip
    if (/口诀|秒杀|技巧|快|总结|方法|规律|怎么记/.test(msg)) {
      const tip = q.keyPoint ? `<strong>⚡ 本题秒杀 / 口诀：</strong>${q.keyPoint}` : `这题属于「${getTypeName(q)}」，先记住标准起手式：${q.hint}`;
      return `${tip}<br><br>如果考试遇到长得很像的变式题，也是先抓这一个核心点就够了！`;
    }

    // 7. Ask for answer directly
    if (/答案|选什么|选哪个|结果是什么|等于多少/.test(msg)) {
      return `本题 **#${q.id}** 的参考答案是：<br><div class="agent-inline-card"><strong>${q.answer}</strong></div><br><strong>一句话记住：</strong>${q.keyPoint || q.hint}`;
    }

    // 8. Ask for full step-by-step / too hard / explain simply
    if (/完整|步骤|过程|全解|详细|通俗|看不懂|太难|听不懂|讲解|推导/.test(msg)) {
      if (steps) {
        return `好，我按最白话的顺序一步步带你过一遍 **#${q.id}**：<br><br>` +
          steps.map((s, i) => `<strong>第 ${i + 1} 步 · ${s.t}</strong><br>${s.c}`).join("<br><br>") +
          `<br><br><strong>最终答案：</strong>${q.answer}`;
      }
      return `来，我们把 **#${q.id}** 的完整解法过一遍：<br><br><strong>思路：</strong>${q.hint}<br><br><strong>参考解答：</strong><br>${q.solution}<br><br><strong>最终答案：</strong>${q.answer}` +
        (q.keyPoint ? `<br><br><strong>⚡ 记住：</strong>${q.keyPoint}` : "");
    }

    // 9. Friendly default response tailored to the current question
    return `我已收到你正在看的 **#${q.id}（${getTypeName(q)}）**！<br><br>` +
      `刚才你问「<em>${esc(userMsg)}</em>」，离线伴学模式下你可以试着这样问我：<br>` +
      `• 「第一步怎么看？」<br>` +
      `• 「这题用到哪些知识点？」<br>` +
      `• 「为什么这样算 / 最容易错哪？」<br>` +
      `• 「看不懂，给我详细步骤」<br>` +
      `• 或直接输入不懂的符号/名词（如 \`lg\`、\`真数\`、\`分母\`、\`arcsin\`、\`洛必达\`）<br><br>` +
      `<span class="muted">💡 想进行完全自由的多轮追问？点右上角「⚙ 接口」填入 DeepSeek / 通义千问 / Gemini / Ollama 的 Key 即可切换为实时大模型！</span>`;
  }

  function getTypeName(q) {
    const t = (window.PROBLEM_TYPES || []).find((x) => x.id === q.typeId);
    return t ? t.name : "";
  }

  const KIND_NAMES = { mcq: "选择题", fill: "填空题", solve: "解答/计算题", proof: "证明题" };

  // Strip ONLY real HTML tags while preserving mathematical "<" inequalities (e.g. x<0, -1<x<0, a<b)
  function htmlToPlain(str) {
    return String(str ?? "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|li|tr|h[1-6])>/gi, "\n")
      .replace(/<\/?(p|div|span|strong|em|b|i|code|details|summary|h[1-6]|ul|ol|li|table|thead|tbody|tr|th|td|hr|a)\b[^>]*>/gi, "")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&")
      .replace(/\\lt\s+/g, "< ")
      .replace(/\\lt(?![a-zA-Z])/g, "<")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  // Full snapshot of everything the student sees on screen for question q
  function buildQuestionContextBlock(q) {
    const knowCards = typeof window.getQuestionKnowledge === "function" ? window.getQuestionKnowledge(q) : [];
    const opts = q.options ? "\n【选项】\n" + q.options.map((o) => `${o.key}. ${htmlToPlain(o.text)}`).join("\n") : "";
    const knowText = knowCards.length
      ? "\n【本题用到的零基础知识点（含完整白话解释）】\n" +
        knowCards.map((c, i) => `${i + 1}. ${c.title}\n${htmlToPlain(c.html)}`).join("\n\n")
      : "";
    const steps = (window.TUTOR_STEPS && window.TUTOR_STEPS[q.id])
      ? "\n【保姆级逐步拆解】\n" + window.TUTOR_STEPS[q.id].map((s, i) => `第 ${i + 1} 步 · ${htmlToPlain(s.t)}\n${htmlToPlain(s.c)}`).join("\n\n")
      : "";
    let stuNote = "";
    const chId = getActiveChId(q);
    try {
      const st = JSON.parse(localStorage.getItem("gaoshu_ch1_review_v1") || "{}");
      const rec = st?.chapters?.[chId]?.progress?.[q.id] || (chId === 1 ? st?.progress?.[q.id] : null);
      if (rec) {
        const parts = [];
        if (rec.lastChoice) parts.push(`学生选择：${rec.lastChoice}${rec.status === "wrong" ? "（答错）" : rec.status === "mastered" ? "（已掌握）" : ""}`);
        if (rec.fillInput) parts.push(`学生填写草稿：${rec.fillInput}`);
        if (rec.note) parts.push(`学生个人笔记：${rec.note}`);
        if (parts.length) stuNote = "\n【学生当前作答状态】\n" + parts.join("\n");
      }
    } catch {}
    return `【学生当前打开的题目上下文】
章节：${activeChapterTitle}
题号：#${q.id}（${KIND_NAMES[q.kind] || "习题"} · ${getTypeName(q)} · 教材 P${q.page || "?"}）
题干：${htmlToPlain(q.prompt)}${opts}${stuNote}${knowText}

【参考答案】${htmlToPlain(q.answer)}
【思路提示】${htmlToPlain(q.hint || "")}
【参考精解】${htmlToPlain(q.solution || "")}${steps}
【方法归纳 / 避坑】${htmlToPlain(q.keyPoint || "")}`;
  }

  function buildSystemPrompt(q) {
    return `你是一位非常耐心、温暖、擅长给零基础同学补课的《高等数学》一对一伴学老师。
当前学生过两天就要考试，数学基础比较薄弱（可能会忘记高中概念，比如什么是真数、为什么分母不能为0、不等式怎么变号）。
请用通俗易懂的简体中文回答，多讲“为什么”和“这一步怎么变过来的”，少用干巴巴的术语。
数学公式请统一使用 $...$（行内）或 $$...$$（独立公式块），不要输出 HTML 标签。
如果学生还没有说要直接看答案、只问思路或某个名词，请先循序渐进引导；不要重复复述整段题干。

${buildQuestionContextBlock(q)}`;
  }

  function buildChatEndpoint(rawBase) {
    const clean = String(rawBase || "").trim().replace(/\/+$/, "");
    if (!clean) return "";
    if (/\/chat\/completions$/i.test(clean)) return clean;
    // Handle common bare DeepSeek / OpenAI host URLs missing /v1
    if (/^https:\/\/api\.(deepseek|openai)\.com$/i.test(clean)) {
      return `${clean}/v1/chat/completions`;
    }
    return `${clean}/chat/completions`;
  }

  // Clean & normalize history so strict OpenAI-compatible APIs (Gemini/Qwen/DeepSeek) never reject it
  function buildCleanApiMessages(q, history) {
    const filtered = history
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && !m.isError)
      .slice(-12)
      .map((m) => ({
        role: m.role,
        content: m.role === "user" ? String(m.text || "").trim() : htmlToPlain(m.text)
      }))
      .filter((m) => m.content.length > 0);

    // Drop leading assistant messages (must begin with user after system)
    while (filtered.length && filtered[0].role !== "user") {
      filtered.shift();
    }

    // Merge consecutive identical roles if any
    const merged = [];
    for (const msg of filtered) {
      const prev = merged[merged.length - 1];
      if (prev && prev.role === msg.role) {
        prev.content += "\n\n" + msg.content;
      } else {
        merged.push({ ...msg });
      }
    }

    return [{ role: "system", content: buildSystemPrompt(q) }, ...merged];
  }

  function extractMessageText(content) {
    if (typeof content === "string") return content;
    if (Array.isArray(content)) {
      return content.map((part) => (typeof part === "string" ? part : part?.text || "")).join("");
    }
    return "";
  }

  // Ensure chat record structure stores per-(chapter, question) context sync metadata
  function getChatMeta(qOrId) {
    const isObj = qOrId && typeof qOrId === "object";
    const key = getChatKey(qOrId);
    const chId = isObj ? getActiveChId(qOrId) : activeChapterId;
    const rawId = isObj ? qOrId.id : qOrId;
    // Migrate legacy Chapter 1 chat history keyed only by qId
    if (!chats[key] && chId === 1 && chats[rawId] !== undefined) {
      chats[key] = chats[rawId];
      delete chats[rawId];
      saveChats();
    }
    const raw = chats[key];
    if (Array.isArray(raw)) {
      chats[key] = { messages: raw, contextSynced: raw.some((m) => m.role === "user"), contextLen: 0, contextChars: 0, ctxHash: "", syncTurnCount: raw.filter((m) => m.role === "user").length };
    } else if (!raw || typeof raw !== "object") {
      chats[key] = { messages: [], contextSynced: false, contextLen: 0, contextChars: 0, ctxHash: "", syncTurnCount: 0 };
    }
    return chats[key];
  }

  function getHistory(qOrId) {
    return getChatMeta(qOrId).messages;
  }

  function getCtxSummaryText(q) {
    const knowCards = typeof window.getQuestionKnowledge === "function" ? window.getQuestionKnowledge(q) : [];
    const hasSteps = !!(window.TUTOR_STEPS && window.TUTOR_STEPS[q.id]);
    const bits = ["题干"];
    if (q.options) bits.push("选项");
    if (knowCards.length) bits.push(`${knowCards.length}张知识点`);
    bits.push(hasSteps ? "保姆级拆解" : "精解");
    return bits.join(" · ");
  }

  async function postChatCompletion({ endpoint, apiKey, payload, timeoutMs = 45000 }) {
    const cleanEndpoint = String(endpoint || "").trim();
    const cleanKey = String(apiKey || "").trim();
    const isHttpOrigin = window.location.protocol === "http:" || window.location.protocol === "https:";
    const isStaticPagesHost = /\.github\.io$/i.test(window.location.hostname || "");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    const doDirectFetch = () => {
      const headers = { "Content-Type": "application/json" };
      if (cleanKey) headers["Authorization"] = `Bearer ${cleanKey}`;
      return fetch(cleanEndpoint, {
        method: "POST",
        headers,
        signal: controller.signal,
        body: JSON.stringify(payload)
      });
    };

    let res;
    let viaProxy = false;
    try {
      if (isHttpOrigin && !isStaticPagesHost) {
        try {
          res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: JSON.stringify({
              endpoint: cleanEndpoint,
              apiKey: cleanKey,
              payload
            })
          });
          if (res.status === 404 || res.status === 405) {
            // Static HTTP server without /api/chat proxy: fall back to direct fetch
            res = await doDirectFetch();
          } else {
            viaProxy = true;
          }
        } catch (proxyErr) {
          if (proxyErr && proxyErr.name === "AbortError") throw proxyErr;
          res = await doDirectFetch();
        }
      } else {
        res = await doDirectFetch();
      }
    } catch (e) {
      if (e && e.name === "AbortError") {
        throw new Error(`请求超时（${Math.round(timeoutMs / 1000)}秒），请检查网络或接口地址`);
      }
      const corsTip = isStaticPagesHost
        ? "（GitHub Pages 静态版仅支持允许浏览器跨域的接口，或直接使用内置离线伴学）"
        : !isHttpOrigin
          ? "（当前为 file:// 打开方式，浏览器可能拦截跨域请求；请双击桌面启动脚本运行本地服务以启用无跨域代理）"
          : "（网络异常或目标接口不可达）";
      throw new Error(`${e?.message || "网络请求失败"} ${corsTip}`);
    } finally {
      clearTimeout(timer);
    }

    const rawText = await res.text().catch(() => "");
    let data = null;
    try {
      data = rawText ? JSON.parse(rawText) : null;
    } catch {}

    if (!res.ok) {
      const errMsg =
        data?.error?.message ||
        (typeof data?.error === "string" ? data.error : "") ||
        data?.message ||
        rawText.slice(0, 180) ||
        `HTTP ${res.status}`;
      throw new Error(`接口返回 ${res.status}：${String(errMsg).slice(0, 200)}`);
    }
    if (!data || typeof data !== "object") {
      throw new Error("接口返回的不是有效 JSON 数据");
    }
    return { data, viaProxy };
  }

  async function callOpenAICompatible(q, history) {
    const endpoint = buildChatEndpoint(cfg.baseUrl);
    if (!endpoint || !cfg.model.trim()) throw new Error("请先在「⚙ 接口」中填写 Base URL 和模型名称");

    const messages = buildCleanApiMessages(q, history);
    const { data } = await postChatCompletion({
      endpoint,
      apiKey: cfg.apiKey,
      payload: { model: cfg.model.trim(), messages, temperature: 0.4 },
      timeoutMs: 45000
    });
    const content = extractMessageText(data?.choices?.[0]?.message?.content);
    if (!content.trim()) throw new Error("接口未返回有效回复内容");
    // Escape raw HTML from LLM first (prevents XSS and prevents <-inequalities like $-1<x<0$ from truncating!)
    return esc(content)
      .replace(/\r\n/g, "\n")
      .replace(/^###\s+(.+)$/gm, "<strong>$1</strong>")
      .replace(/\n{2,}/g, "<br><br>")
      .replace(/\n/g, "<br>");
  }

  function getQuickPrompts(q) {
    const list = [
      "这题第一步怎么看？",
      "这题用到哪些知识点？",
      "看不懂，给我详细步骤",
      "最容易错哪 / 有口诀吗？"
    ];
    if (getActiveChId(q) === 1 && q.id === 1) list.unshift("为什么 lg 后面 > 0，x=1 要剔除？");
    return list;
  }

  function renderPanel() {
    const body = document.getElementById("agentPanel");
    if (!body) return;
    const isDesktop = window.innerWidth > 1180;
    document.body.classList.toggle("agent-open", !!cfg.panelOpen);
    document.getElementById("toggleAgentBtn")?.classList.toggle("active", !!cfg.panelOpen);
    applyPanelWidth(desiredPanelWidth, { persist: false });

    const modeBadge = document.getElementById("agentModeBadge");
    if (modeBadge) {
      if (cfg.enabled && cfg.baseUrl && cfg.model) {
        modeBadge.textContent = `在线 · ${cfg.model}`;
        modeBadge.classList.add("online");
      } else {
        modeBadge.textContent = "离线伴学";
        modeBadge.classList.remove("online");
      }
    }

    const q = activeQuestion;
    const ctxEl = document.getElementById("agentContextBar");
    if (ctxEl && q) {
      const meta = getChatMeta(q);
      const userTurns = meta.messages.filter((m) => m.role === "user").length;
      const savedCount = Math.max(0, userTurns - 1);
      const syncStatus = meta.contextSynced
        ? `<span class="ctx-sync-pill synced">✓ 已同步（同题追问不重复附带${savedCount > 0 ? ` · 已省 ${savedCount} 次重复` : ""}）</span>`
        : `<span class="ctx-sync-pill pending">首条消息将附带：${esc(getCtxSummaryText(q))}</span>`;
      ctxEl.innerHTML = `
        <div class="agent-ctx-top">
          <span class="agent-ctx-badge">第${esc(activeChapterCn)}章 · #${q.id}</span>
          <span class="agent-ctx-type">${esc(getTypeName(q))}</span>
          <button type="button" class="ctx-resync-btn" id="agentResyncBtn" title="重发本题最新作答状态与上下文">↻</button>
        </div>
        <div class="agent-ctx-preview">${fmtRich(q.prompt.replace(/<br\s*\/?>/g, " "))}</div>
        <div class="agent-ctx-status">${syncStatus}</div>`;
      ctxEl.querySelector("#agentResyncBtn")?.addEventListener("click", () => {
        meta.contextSynced = false;
        saveChats();
        renderPanel();
        showMiniNotice(`已标记：下条消息将重新同步 #${q.id} 最新上下文`);
      });
      renderMath(ctxEl);
    }

    const quickEl = document.getElementById("agentQuickChips");
    if (quickEl && q) {
      quickEl.innerHTML = getQuickPrompts(q).map((p) =>
        `<button type="button" class="agent-chip" data-aprompt="${esc(p)}">${esc(p)}</button>`
      ).join("");
      quickEl.querySelectorAll("[data-aprompt]").forEach((b) => {
        b.addEventListener("click", () => sendMessage(b.dataset.aprompt));
      });
    }

    const msgEl = document.getElementById("agentMessages");
    if (!msgEl || !q) return;
    const meta = getChatMeta(q);
    const hist = meta.messages;
    if (!hist.length) {
      msgEl.innerHTML = `
        <div class="agent-msg assistant welcome">
          <div class="agent-bubble">
            你好！我已经准备好接收 <strong>第${esc(activeChapterCn)}章 #${q.id}</strong> 的完整信息（${esc(getCtxSummaryText(q))}）😊<br>
            发送第一条问题时会自动带上一次；<strong>同一道题的后续追问不会重复发送</strong>。<br>
            哪一步没看懂、哪个数学名词忘了，直接打字问我！
          </div>
        </div>`;
    } else {
      msgEl.innerHTML = hist.map((m) => {
        const divider = m.withContext
          ? `<div class="agent-ctx-divider">📎 已附带第${esc(activeChapterCn)}章 #${q.id} 完整上下文（${esc(m.ctxSummary || getCtxSummaryText(q))} · 约 ${m.ctxChars || 0} 字），同题后续不再重复</div>`
          : "";
        return `${divider}<div class="agent-msg ${m.role}"><div class="agent-bubble">${m.role === "user" ? esc(m.text) : fmtRich(m.text)}</div></div>`;
      }).join("");
    }
    if (sending) {
      msgEl.innerHTML += `<div class="agent-msg assistant"><div class="agent-bubble typing">正在思考本题解析…</div></div>`;
    }
    renderMath(msgEl);
    scheduleFitAgentMath();
    msgEl.scrollTop = msgEl.scrollHeight;
    void isDesktop;
  }

  async function sendMessage(rawText) {
    const q = activeQuestion;
    const text = String(rawText || "").trim();
    if (!q || !text || sending) return;
    const input = document.getElementById("agentInput");
    if (input) input.value = "";

    const meta = getChatMeta(q);
    const hist = meta.messages;
    const shouldAttachCtx = !meta.contextSynced;
    const userEntry = { role: "user", text };
    if (shouldAttachCtx) {
      const ctxBlock = buildQuestionContextBlock(q);
      userEntry.withContext = true;
      userEntry.ctxSummary = getCtxSummaryText(q);
      userEntry.ctxChars = ctxBlock.length;
      meta.contextSynced = true;
      meta.contextChars = ctxBlock.length;
    }
    hist.push(userEntry);
    saveChats();

    if (cfg.enabled && cfg.baseUrl && cfg.model) {
      sending = true;
      renderPanel();
      try {
        const reply = await callOpenAICompatible(q, hist);
        hist.push({ role: "assistant", text: reply, mode: "llm" });
      } catch (err) {
        hist.push({
          role: "assistant",
          text: `在线接口调用失败（${esc(err.message)}）。<br>我先用离线伴学模式为你解答：<br><br>${buildLocalReply(q, text)}`,
          mode: "local",
          isError: true
        });
      } finally {
        sending = false;
        saveChats();
        renderPanel();
      }
    } else {
      const reply = buildLocalReply(q, text);
      hist.push({ role: "assistant", text: reply, mode: "local" });
      saveChats();
      renderPanel();
    }
  }

  function copyPromptForExternalAI() {
    const q = activeQuestion;
    if (!q) return;
    const prompt = buildSystemPrompt(q) + "\n\n请你先用最简单易懂的语言给我讲讲这题怎么入手、每一步为什么这么算。";
    navigator.clipboard?.writeText(prompt).then(() => {
      showMiniNotice("已复制本题完整提问！可直接粘贴给任意 AI");
    }).catch(() => {
      showMiniNotice("复制失败，请手动选中复制");
    });
  }

  function showMiniNotice(txt) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = txt;
    t.hidden = false;
    clearTimeout(t._timer);
    t._timer = setTimeout(() => { t.hidden = true; }, 2200);
  }

  function initSettingsModal() {
    const modal = document.getElementById("agentSettingsModal");
    if (!modal) return;
    const enabledEl = document.getElementById("agEnabled");
    const urlEl = document.getElementById("agBaseUrl");
    const keyEl = document.getElementById("agApiKey");
    const modelEl = document.getElementById("agModel");
    const testBtn = document.getElementById("testAgentConnBtn");
    const statusEl = document.getElementById("agentTestStatus");

    const setTestStatus = (type, text) => {
      if (!statusEl) return;
      if (!text) {
        statusEl.hidden = true;
        statusEl.textContent = "";
        statusEl.className = "ag-test-status";
        return;
      }
      statusEl.hidden = false;
      statusEl.textContent = text;
      statusEl.className = `ag-test-status${type ? " " + type : ""}`;
    };

    const open = () => {
      enabledEl.checked = !!cfg.enabled;
      urlEl.value = cfg.baseUrl || "";
      keyEl.value = cfg.apiKey || "";
      modelEl.value = cfg.model || "";
      setTestStatus("", "");
      modal.hidden = false;
    };
    document.getElementById("agentCfgBtn")?.addEventListener("click", open);
    document.getElementById("closeAgentSettings")?.addEventListener("click", () => { modal.hidden = true; });
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });

    document.querySelectorAll("[data-api-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = API_PRESETS[btn.dataset.apiPreset];
        if (!p) return;
        urlEl.value = p.baseUrl;
        modelEl.value = p.model;
        enabledEl.checked = true;
        setTestStatus("", "");
      });
    });

    testBtn?.addEventListener("click", async () => {
      const endpoint = buildChatEndpoint(urlEl.value);
      const model = modelEl.value.trim();
      const apiKey = keyEl.value.trim();
      if (!endpoint || !model) {
        setTestStatus("err", "✕ 请先填写 Base URL 和模型名称再测试连接");
        return;
      }
      testBtn.disabled = true;
      const oldLabel = testBtn.textContent;
      testBtn.textContent = "⏳ 测试中…";
      setTestStatus("", "正在发送连通性测试请求…");
      const t0 = performance.now();
      try {
        const { data, viaProxy } = await postChatCompletion({
          endpoint,
          apiKey,
          payload: {
            model,
            messages: [{ role: "user", content: "hi" }],
            max_tokens: 16,
            temperature: 0
          },
          timeoutMs: 25000
        });
        const elapsed = Math.max(1, Math.round(performance.now() - t0));
        const hasChoice = Array.isArray(data?.choices) && data.choices.length > 0;
        if (!hasChoice) {
          throw new Error("上游未返回 choices 字段，请检查 Base URL 是否为 OpenAI 兼容接口");
        }
        const routeLabel = viaProxy ? "本地代理无跨域" : "浏览器直连";
        setTestStatus("ok", `✓ 连接成功！响应正常（${routeLabel} · ${elapsed}ms）`);
      } catch (err) {
        setTestStatus("err", `✕ 连接失败：${err?.message || "未知错误"}`);
      } finally {
        testBtn.disabled = false;
        testBtn.textContent = oldLabel;
      }
    });

    document.getElementById("saveAgentSettings")?.addEventListener("click", () => {
      const nextEnabled = enabledEl.checked;
      const nextUrl = urlEl.value.trim();
      const nextKey = keyEl.value.trim();
      const nextModel = modelEl.value.trim();
      if (nextEnabled && (!nextUrl || !nextModel)) {
        showMiniNotice("请先填写 Base URL 和模型名称再启用在线模式");
        return;
      }
      if (nextEnabled && !nextKey && !/127\.0\.0\.1|localhost/i.test(nextUrl)) {
        showMiniNotice("提示：云端接口通常需要填写 API Key");
      }
      cfg.enabled = nextEnabled;
      cfg.baseUrl = nextUrl;
      cfg.apiKey = nextKey;
      cfg.model = nextModel;
      saveCfg();
      modal.hidden = true;
      renderPanel();
      showMiniNotice(cfg.enabled ? `已切换为在线模型：${cfg.model}` : "已切换为离线伴学模式");
    });
  }

  function init() {
    document.getElementById("toggleAgentBtn")?.addEventListener("click", () => {
      cfg.panelOpen = !cfg.panelOpen;
      saveCfg();
      renderPanel();
    });
    document.getElementById("closeAgentBtn")?.addEventListener("click", () => {
      cfg.panelOpen = false;
      saveCfg();
      renderPanel();
    });
    document.getElementById("clearAgentChatBtn")?.addEventListener("click", () => {
      if (!activeQuestion) return;
      const key = getChatKey(activeQuestion);
      chats[key] = { messages: [], contextSynced: false, contextChars: 0 };
      saveChats();
      renderPanel();
    });
    document.getElementById("copyAgentPromptBtn")?.addEventListener("click", copyPromptForExternalAI);

    const input = document.getElementById("agentInput");
    document.getElementById("agentSendBtn")?.addEventListener("click", () => sendMessage(input?.value));
    input?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage(input.value);
      }
    });

    initSettingsModal();
    initPanelResizer();
    if (window.innerWidth <= 1180) {
      cfg.panelOpen = false;
    }
    if (!activeQuestion && window.QUESTIONS && window.QUESTIONS.length) {
      activeQuestion = window.QUESTIONS[0];
    }
    renderPanel();
  }

  // Exposed hook called whenever user switches active chapter or question
  window.AgentTutor = {
    setChapter(chapterId, meta) {
      activeChapterId = Number(chapterId) || 1;
      activeChapterTitle = (meta && meta.title) || `第${meta?.cn || chapterId}章`;
      activeChapterCn = (meta && meta.cn) || String(chapterId);
      renderPanel();
    },
    setQuestion(q) {
      activeQuestion = q;
      if (q && q._chapterId) activeChapterId = Number(q._chapterId);
      renderPanel();
    },
    open() {
      cfg.panelOpen = true;
      saveCfg();
      renderPanel();
    },
    ask(text) {
      cfg.panelOpen = true;
      saveCfg();
      sendMessage(text);
    }
  };

  document.addEventListener("DOMContentLoaded", init);
})();
