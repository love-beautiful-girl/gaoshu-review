(() => {
  "use strict";

  const STORAGE_KEY = "gaoshu_ch1_review_v1";
  const KIND_LABEL = { mcq: "选择", fill: "填空", solve: "解答", proof: "证明" };

  // Snapshot Chapter 1 originals loaded from data.js & tutor.js
  const CH1_SECTIONS = (window.CHAPTER_SECTIONS || []).slice();
  const CH1_TYPES = (window.PROBLEM_TYPES || []).slice();
  const CH1_NOTES = (window.CORE_NOTES || []).slice();
  const CH1_QUESTIONS = (window.QUESTIONS || []).map((q) => ({ ...q, _chapterId: 1 }));
  const CH1_KNOWLEDGE_CARDS = (window.CH1_KNOWLEDGE_CARDS || window.KNOWLEDGE_CARDS || []).slice();
  const CH1_TUTOR_STEPS = { ...(window.CH1_TUTOR_STEPS || window.TUTOR_STEPS || {}) };
  const CH1_LAB_LINK_BY_QID = { ...(window.CH1_LAB_LINK_BY_QID || window.LAB_LINK_BY_QID || {}) };
  const CH1_GET_KNOWLEDGE = window.CH1_GET_QUESTION_KNOWLEDGE || window.getQuestionKnowledge || (() => []);

  // Whole-book chapter definitions (Chapters 1–6)
  const CHAPTER_DEFS = [
    {
      id: 1,
      cn: "一",
      title: "第一章 函数 极限 连续",
      short: "函数 · 极限 · 连续",
      pages: "P1–P23",
      partKeys: null
    },
    {
      id: 2,
      cn: "二",
      title: "第二章 微分学",
      short: "一元微分 · 多元微分",
      pages: "P24–P76",
      partKeys: ["ch2a1", "ch2a2", "ch2b"]
    },
    {
      id: 3,
      cn: "三",
      title: "第三章 积分学",
      short: "不定积分 · 定积分 · 二重积分",
      pages: "P77–P124",
      partKeys: ["ch3a", "ch3b", "ch3b2", "ch3c"]
    },
    {
      id: 4,
      cn: "四",
      title: "第四章 微分方程",
      short: "一阶方程 · 二阶常系数方程",
      pages: "P125–P136",
      partKeys: ["ch4"]
    },
    {
      id: 5,
      cn: "五",
      title: "第五章 无穷级数",
      short: "常数项级数 · 幂级数",
      pages: "P137–P157",
      partKeys: ["ch5"]
    },
    {
      id: 6,
      cn: "六",
      title: "第六章 向量代数与空间解析几何",
      short: "向量 · 平面直线 · 曲面曲线",
      pages: "P158–P169",
      partKeys: ["ch6"]
    }
  ];

  // Merge one or more window.CHAPTER_PARTS fragments into a unified chapter object
  function buildChapter(def) {
    if (def.id === 1) {
      const ids = CH1_QUESTIONS.map((q) => Number(q.id)).sort((a, b) => a - b);
      const minId = ids[0] || 1;
      const maxId = ids[ids.length - 1] || 0;
      return {
        ...def,
        status: "ready",
        loadedParts: 1,
        totalParts: 1,
        sections: CH1_SECTIONS,
        types: CH1_TYPES,
        notes: CH1_NOTES,
        questions: CH1_QUESTIONS,
        knowledgeCards: CH1_KNOWLEDGE_CARDS,
        glossaryCards: CH1_KNOWLEDGE_CARDS,
        tutorSteps: CH1_TUTOR_STEPS,
        labLinkByQid: CH1_LAB_LINK_BY_QID,
        plotPresets: null,
        minId,
        maxId,
        rangeLabel: ids.length ? `${minId}–${maxId}` : "0"
      };
    }

    const partStore = window.CHAPTER_PARTS || {};
    const keys = def.partKeys || [];
    const loaded = keys.map((k) => partStore[k]).filter((p) => p && Array.isArray(p.questions) && p.questions.length > 0);
    const status = loaded.length === 0 ? "loading" : (loaded.length < keys.length ? "partial" : "ready");

    // 1. Sections (dedupe by id, sort ascending)
    const secMap = new Map();
    loaded.forEach((p) => {
      (p.sections || []).forEach((s) => {
        if (!secMap.has(s.id)) secMap.set(s.id, { ...s });
      });
    });
    const sections = Array.from(secMap.values()).sort((a, b) => a.id - b.id);
    if (sections.length === 0 && loaded.length > 0) {
      sections.push({ id: 1, name: def.title, short: def.short, pages: def.pages });
    }

    // 2. Types (collision-proof merging by sec + normalized name)
    const mergedTypes = [];
    const usedTypeIds = new Set();
    let nextTypeId = 1;
    const partTypeMaps = new Map();

    const reserveFreeId = (preferred) => {
      const n = Number(preferred);
      if (Number.isInteger(n) && n > 0 && !usedTypeIds.has(n)) {
        usedTypeIds.add(n);
        if (n >= nextTypeId) nextTypeId = n + 1;
        return n;
      }
      while (usedTypeIds.has(nextTypeId)) nextTypeId++;
      const assigned = nextTypeId++;
      usedTypeIds.add(assigned);
      return assigned;
    };

    loaded.forEach((p, pIdx) => {
      const tMap = new Map();
      (p.types || []).forEach((t) => {
        const normName = String(t.name || "").trim().replace(/\s+/g, " ");
        const secId = Number(t.sec) || 1;
        const dup = mergedTypes.find((x) => x.sec === secId && String(x.name || "").trim().replace(/\s+/g, " ") === normName);
        if (dup) {
          tMap.set(t.id, dup.id);
          return;
        }
        const assignedId = reserveFreeId(t.id);
        mergedTypes.push({ ...t, id: assignedId, sec: secId, name: normName || `题型${mergedTypes.length + 1}` });
        tMap.set(t.id, assignedId);
      });
      partTypeMaps.set(pIdx, tMap);
    });

    // 3. Questions (preserve book [N] ids, remap typeIds, dedupe safely)
    const qMap = new Map();
    const ensureFallbackType = (secId) => {
      const found = mergedTypes.find((t) => t.sec === secId && t.name === "综合题");
      if (found) return found.id;
      const fid = reserveFreeId(nextTypeId);
      mergedTypes.push({ id: fid, sec: secId, name: "综合题" });
      return fid;
    };

    loaded.forEach((p, pIdx) => {
      const tMap = partTypeMaps.get(pIdx) || new Map();
      (p.questions || []).forEach((q) => {
        const idNum = Number(q.id);
        if (!Number.isFinite(idNum)) return;
        if (qMap.has(idNum)) {
          console.warn(`[Chapter ${def.id}] duplicate question id #${idNum}, keeping first.`);
          return;
        }
        const secId = Number(q.sec) || (sections[0]?.id || 1);
        if (!secMap.has(secId)) {
          secMap.set(secId, { id: secId, name: `第${secId}节`, short: `第${secId}节`, pages: def.pages });
        }
        let mappedTypeId = tMap.get(q.typeId);
        if (!mappedTypeId) {
          const exists = mergedTypes.find((t) => t.id === q.typeId && t.sec === secId);
          mappedTypeId = exists ? exists.id : ensureFallbackType(secId);
        }
        qMap.set(idNum, {
          ...q,
          id: idNum,
          sec: secId,
          typeId: mappedTypeId,
          page: q.page ?? "?",
          kind: q.kind || "solve",
          diff: q.diff || 2,
          tags: Array.isArray(q.tags) ? q.tags : [],
          options: Array.isArray(q.options) ? q.options : [],
          answer: q.answer ?? "",
          hint: q.hint || "",
          solution: q.solution || "",
          keyPoint: q.keyPoint || "",
          _chapterId: def.id
        });
      });
    });

    const finalSections = Array.from(secMap.values()).sort((a, b) => a.id - b.id);
    const questions = Array.from(qMap.values()).sort((a, b) => a.id - b.id);
    const ids = questions.map((q) => q.id);
    const minId = ids[0] || 1;
    const maxId = ids[ids.length - 1] || 0;

    // 4. Notes
    const notes = [];
    loaded.forEach((p) => {
      (p.notes || []).forEach((n) => {
        notes.push({ ...n, sec: Number(n.sec) || (finalSections[0]?.id || 1) });
      });
    });

    // 5. Knowledge cards (chapter cards deduped + Ch1 foundation cards for glossary)
    const chCardMap = new Map();
    loaded.forEach((p) => {
      (p.knowledgeCards || []).forEach((c) => {
        if (c && c.id && !chCardMap.has(c.id)) chCardMap.set(c.id, { ...c });
      });
    });
    const knowledgeCards = Array.from(chCardMap.values());
    const glossaryMap = new Map();
    knowledgeCards.forEach((c) => glossaryMap.set(c.id, c));
    CH1_KNOWLEDGE_CARDS.forEach((c) => { if (!glossaryMap.has(c.id)) glossaryMap.set(c.id, c); });

    // 6. Tutor steps & plot presets & lab links
    const tutorSteps = {};
    const labLinkByQid = {};
    const plotPresets = [];
    loaded.forEach((p) => {
      if (p.tutorSteps && typeof p.tutorSteps === "object") Object.assign(tutorSteps, p.tutorSteps);
      if (p.labLinkByQid && typeof p.labLinkByQid === "object") Object.assign(labLinkByQid, p.labLinkByQid);
      if (Array.isArray(p.plotPresets) && p.plotPresets.length) plotPresets.push(...p.plotPresets);
    });

    return {
      ...def,
      status,
      loadedParts: loaded.length,
      totalParts: keys.length,
      sections: finalSections,
      types: mergedTypes,
      notes,
      questions,
      knowledgeCards,
      glossaryCards: Array.from(glossaryMap.values()),
      tutorSteps,
      labLinkByQid,
      plotPresets: plotPresets.length ? plotPresets : null,
      minId,
      maxId,
      rangeLabel: ids.length ? `${minId}–${maxId}` : "0"
    };
  }

  const CHAPTERS = CHAPTER_DEFS.map(buildChapter);
  const CHAPTER_MAP = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));

  function buildKnowledgeMatcher(chapter) {
    if (chapter.id === 1) return CH1_GET_KNOWLEDGE;
    const chCards = chapter.knowledgeCards || [];
    const baseCards = CH1_KNOWLEDGE_CARDS || [];
    const typeById = Object.fromEntries((chapter.types || []).map((t) => [t.id, t.name]));

    return function (q) {
      if (!q) return [];
      const picked = [];
      const seen = new Set();
      const push = (card) => {
        if (card && !seen.has(card.id) && picked.length < 4) {
          seen.add(card.id);
          picked.push(card);
        }
      };

      if (Array.isArray(q.knowledgeIds)) {
        q.knowledgeIds.forEach((kid) => {
          const found = chCards.find((c) => c.id === kid) || baseCards.find((c) => c.id === kid);
          push(found);
        });
      }

      const hay = `${q.prompt || ""} ${q.solution || ""} ${q.hint || ""} ${q.keyPoint || ""} ${typeById[q.typeId] || ""} ${(q.options || []).map((o) => o.text).join(" ")}`.toLowerCase();

      if (picked.length < 4 && chCards.length) {
        const scored = chCards.map((c) => {
          let score = 0;
          (c.keywords || []).forEach((raw) => {
            const kw = String(raw || "").trim().toLowerCase();
            if (!kw) return;
            if (hay.includes(kw)) score += kw.length >= 3 ? 2 : 1;
          });
          if (score === 0) {
            const titleTokens = String(c.title || "").toLowerCase().split(/[\s/（）()·、，&]+/).filter((w) => w.length >= 2);
            titleTokens.forEach((tk) => { if (hay.includes(tk)) score += 1; });
          }
          return { c, score };
        }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score);
        scored.forEach((x) => push(x.c));
      }

      if (picked.length < 4) {
        if (/\\lg|\\ln|\\log/.test(hay)) push(baseCards.find((c) => c.id === "log"));
        if (/\\sqrt/.test(hay)) push(baseCards.find((c) => c.id === "sqrt"));
        if (/\\arcsin|\\arccos/.test(hay)) push(baseCards.find((c) => c.id === "arcsin"));
        if (/\\sin|\\cos|\\tan|\\cot|\\arctan|\\sec/.test(hay)) push(baseCards.find((c) => c.id === "trig"));
        if (/e\^|a\^/.test(hay)) push(baseCards.find((c) => c.id === "exp"));
        if (/\\frac|\\dfrac/.test(hay)) push(baseCards.find((c) => c.id === "denom"));
      }
      return picked;
    };
  }

  // Persistent state (per-chapter namespaced progress + automatic Ch1 migration)
  function defaultChapterState(lastQId = 1) {
    return {
      progress: {},
      streak: 0,
      lastQId
    };
  }
  function defaultStore() {
    return {
      activeChapterId: 1,
      sidebarCollapsed: false,
      migratedV2: true,
      chapters: { 1: defaultChapterState(1) }
    };
  }
  let store = loadStore();
  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      const parsed = JSON.parse(raw);
      const base = defaultStore();
      const chapters = (parsed.chapters && typeof parsed.chapters === "object") ? { ...parsed.chapters } : {};
      if (!chapters[1]) {
        chapters[1] = defaultChapterState(parsed.lastQId || 1);
      }
      if (parsed.progress && typeof parsed.progress === "object" && !parsed.migratedV2) {
        chapters[1].progress = { ...(parsed.progress || {}), ...(chapters[1].progress || {}) };
        if (typeof parsed.streak === "number" && !chapters[1].streak) chapters[1].streak = parsed.streak;
        if (parsed.lastQId && (!chapters[1].lastQId || chapters[1].lastQId === 1)) chapters[1].lastQId = parsed.lastQId;
      }
      return {
        ...base,
        activeChapterId: Number(parsed.activeChapterId) || 1,
        sidebarCollapsed: !!parsed.sidebarCollapsed,
        migratedV2: true,
        chapters
      };
    } catch {
      return defaultStore();
    }
  }
  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {}
  }
  function getChapterStore(chId) {
    const id = Number(chId) || activeChapterId;
    if (!store.chapters[id]) {
      const ch = CHAPTER_MAP[id];
      const firstId = ch?.questions?.[0]?.id || 1;
      store.chapters[id] = defaultChapterState(firstId);
    }
    if (!store.chapters[id].progress) store.chapters[id].progress = {};
    return store.chapters[id];
  }
  function getActiveStore() {
    return getChapterStore(activeChapterId);
  }
  function getRec(id) {
    const cs = getActiveStore();
    if (!cs.progress[id]) {
      cs.progress[id] = { status: null, starred: false, attempts: 0, lastChoice: null, fillInput: "", note: "" };
    }
    return cs.progress[id];
  }

  // Active chapter references (updated whenever user switches chapter)
  let activeChapterId = CHAPTER_MAP[store.activeChapterId]?.questions?.length ? store.activeChapterId : 1;
  let activeChapter = CHAPTER_MAP[activeChapterId];
  let SECTIONS = activeChapter.sections;
  let TYPES = activeChapter.types;
  let NOTES = activeChapter.notes;
  let QUESTIONS = activeChapter.questions;
  let TYPE_MAP = Object.fromEntries(TYPES.map((t) => [t.id, t]));
  let SEC_MAP = Object.fromEntries(SECTIONS.map((s) => [s.id, s]));

  function applyChapterGlobals(ch) {
    window.ACTIVE_CHAPTER_ID = ch.id;
    window.CHAPTER_SECTIONS = ch.sections;
    window.PROBLEM_TYPES = ch.types;
    window.CORE_NOTES = ch.notes;
    window.QUESTIONS = ch.questions;
    window.KNOWLEDGE_CARDS = ch.glossaryCards || ch.knowledgeCards || CH1_KNOWLEDGE_CARDS;
    window.TUTOR_STEPS = ch.tutorSteps || {};
    window.LAB_LINK_BY_QID = ch.labLinkByQid || {};
    window.getQuestionKnowledge = buildKnowledgeMatcher(ch);
  }
  applyChapterGlobals(activeChapter);

  function getTypeDisplayLabel(t) {
    if (!t) return "综合题";
    if (activeChapterId === 1) {
      return t.id <= 27 ? `题型${t.id} · ${t.name}` : t.name;
    }
    const orderIdx = TYPES.findIndex((x) => x.id === t.id);
    return orderIdx >= 0 ? `题型${orderIdx + 1} · ${t.name}` : t.name;
  }

  function getChapterMasteredCount(ch) {
    const cs = store.chapters[ch.id];
    if (!cs || !cs.progress || !ch.questions.length) return 0;
    return ch.questions.reduce((acc, q) => acc + (cs.progress[q.id]?.status === "mastered" ? 1 : 0), 0);
  }

  // Ephemeral UI state
  const initChState = getActiveStore();
  const ui = {
    tab: "practice",
    sec: 0,
    typeId: 0,
    kind: "all",
    status: "all",
    tag: "all",
    search: "",
    viewMode: "focus",
    currentId: QUESTIONS.some((q) => q.id === initChState.lastQId) ? initChState.lastQId : (QUESTIONS[0]?.id || 1),
    hintOpen: false,
    solOpen: false,
    knowOpen: false,
    tempChoice: null,
    switcherOpen: false,
    // Notes
    noteSec: 0,
    recallMode: false,
    // Quiz
    quizScope: "0",
    quizKind: "mcq",
    quizCount: 20,
    quizMins: 20,
    quiz: null, // active session
    quizTimerId: null,
    // Lab
    labPreset: 0,
    labParam: 2,
    labProbeX: 0,
    labScale: 1
  };

  // KaTeX render helper
  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: false
      });
    } catch (e) {
      console.warn("KaTeX render error:", e);
    }
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 1900);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Safely format rich text: convert **bold** outside math to <strong>, and escape raw < inside math
  function fmtRich(str) {
    if (!str) return "";
    const parts = String(str).split(/(\$\$[\s\S]*?\$\$|\$[^$]+\$)/g);
    return parts.map((p) => {
      if (p.startsWith("$")) {
        return p.replace(/</g, "&lt;");
      }
      return p.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    }).join("");
  }

  // Filtered question list
  function getFilteredQuestions() {
    const q = ui.search.trim().toLowerCase();
    const prog = getActiveStore().progress;
    return QUESTIONS.filter((item) => {
      if (ui.sec !== 0 && item.sec !== ui.sec) return false;
      if (ui.typeId !== 0 && item.typeId !== ui.typeId) return false;
      if (ui.kind !== "all" && item.kind !== ui.kind) return false;
      if (ui.tag !== "all" && !(item.tags || []).includes(ui.tag)) return false;
      const rec = prog[item.id];
      if (ui.status === "unseen" && rec && (rec.status === "mastered" || rec.status === "wrong")) return false;
      if (ui.status === "wrong" && (!rec || rec.status !== "wrong")) return false;
      if (ui.status === "mastered" && (!rec || rec.status !== "mastered")) return false;
      if (ui.status === "starred" && (!rec || !rec.starred)) return false;
      if (q) {
        const cleanNum = q.replace(/^#/, "");
        if (/^\d+$/.test(cleanNum) && String(item.id) === cleanNum) return true;
        const typeName = (TYPE_MAP[item.typeId]?.name || "").toLowerCase();
        const hay = `${item.id} ${item.prompt} ${typeName} ${(item.tags || []).join(" ")} ${item.keyPoint || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  // Populate Type Select based on section
  function populateTypeSelect() {
    const sel = document.getElementById("typeFilter");
    const prev = ui.typeId;
    const pool = ui.sec === 0 ? TYPES : TYPES.filter((t) => t.sec === ui.sec);
    sel.innerHTML = `<option value="0">全部题型 (${pool.length}种)</option>` +
      pool.map((t) => {
        const cnt = QUESTIONS.filter((q) => q.typeId === t.id).length;
        return `<option value="${t.id}">${getTypeDisplayLabel(t)} (${cnt})</option>`;
      }).join("");
    if (pool.some((t) => t.id === prev)) {
      sel.value = String(prev);
    } else {
      ui.typeId = 0;
      sel.value = "0";
    }
  }

  // Update sidebar stats & section bars
  function updateSidebarStats() {
    const cs = getActiveStore();
    const prog = cs.progress;
    const total = QUESTIONS.length || 1;
    let mastered = 0, wrong = 0, starred = 0;
    QUESTIONS.forEach((q) => {
      const r = prog[q.id];
      if (!r) return;
      if (r.status === "mastered") mastered++;
      if (r.status === "wrong") wrong++;
      if (r.starred) starred++;
    });
    const unseen = Math.max(0, QUESTIONS.length - mastered - wrong);
    const pct = QUESTIONS.length ? Math.round((mastered / total) * 100) : 0;

    document.getElementById("progressPercent").textContent = `${pct}%`;
    document.getElementById("barMastered").style.width = `${(mastered / total) * 100}%`;
    document.getElementById("barWrong").style.width = `${(wrong / total) * 100}%`;
    document.getElementById("statMastered").textContent = mastered;
    document.getElementById("statWrong").textContent = wrong;
    document.getElementById("statStarred").textContent = starred;
    document.getElementById("statUnseen").textContent = unseen;
    document.getElementById("streakCount").textContent = cs.streak || 0;

    document.getElementById("metaHighFreq").textContent = `${QUESTIONS.filter((q) => (q.tags || []).includes("高频必考")).length}题`;
    document.getElementById("metaMcq").textContent = `${QUESTIONS.filter((q) => q.kind === "mcq").length}题`;
    document.getElementById("metaTrap").textContent = `${QUESTIONS.filter((q) => (q.tags || []).includes("易错陷阱")).length}题`;
    document.getElementById("metaWrong").textContent = `${wrong}题`;
    document.getElementById("metaStarred").textContent = `${starred}题`;

    const secList = document.getElementById("sectionProgressList");
    secList.innerHTML = SECTIONS.map((s) => {
      const qs = QUESTIONS.filter((q) => q.sec === s.id);
      const m = qs.filter((q) => prog[q.id]?.status === "mastered").length;
      const pctS = qs.length ? (m / qs.length) * 100 : 0;
      return `
        <button class="sec-row" data-jump-sec="${s.id}">
          <div class="sec-row-top">
            <span>${s.name}</span>
            <span>${m}/${qs.length}</span>
          </div>
          <div class="sec-mini-bar"><div class="sec-mini-fill" style="width:${pctS}%"></div></div>
        </button>`;
    }).join("");
    secList.querySelectorAll("[data-jump-sec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab("practice");
        setSectionFilter(Number(btn.dataset.jumpSec));
        closeMobileSidebar();
      });
    });

    if (ui.switcherOpen) renderChapterSwitcher();
  }

  // ===== CHAPTER SWITCHER (FULL SIDEBAR) =====
  function renderChapterSwitcher() {
    const listEl = document.getElementById("chapterList");
    if (!listEl) return;
    let loadedChCount = 0;
    let totalBookQ = 0;
    let totalBookMastered = 0;
    CHAPTERS.forEach((ch) => {
      if (ch.questions.length > 0) {
        loadedChCount++;
        totalBookQ += ch.questions.length;
        totalBookMastered += getChapterMasteredCount(ch);
      }
    });

    const pill = document.getElementById("switcherSummaryPill");
    if (pill) pill.textContent = `${loadedChCount}/${CHAPTERS.length} 章已加载`;
    const bookText = document.getElementById("bookProgressText");
    if (bookText) bookText.textContent = `${totalBookMastered} / ${totalBookQ} 题`;
    const bookBar = document.getElementById("bookProgressBar");
    if (bookBar) bookBar.style.width = `${totalBookQ ? (totalBookMastered / totalBookQ) * 100 : 0}%`;

    listEl.innerHTML = CHAPTERS.map((ch) => {
      const isActive = ch.id === activeChapterId;
      const isLoading = ch.status === "loading";
      const isPartial = ch.status === "partial";
      const total = ch.questions.length;
      const mastered = getChapterMasteredCount(ch);
      const pct = total ? Math.round((mastered / total) * 100) : 0;

      let statusBadge = "";
      if (isLoading) statusBadge = `<span class="ch-badge loading">生成中…</span>`;
      else if (isActive && isPartial) statusBadge = `<span class="ch-badge active">当前 · ${ch.loadedParts}/${ch.totalParts}</span>`;
      else if (isActive) statusBadge = `<span class="ch-badge active">当前章</span>`;
      else if (isPartial) statusBadge = `<span class="ch-badge partial">部分 ${ch.loadedParts}/${ch.totalParts}</span>`;
      else statusBadge = `<span class="ch-badge pct">${pct}%</span>`;

      const numLabel = String(ch.id).padStart(2, "0");
      const metaText = isLoading
        ? `${ch.pages} · 内容正在生成`
        : `${ch.short} · ${ch.pages}`;
      const countText = isLoading ? "生成中…" : `已掌握 ${mastered} / ${total} 题`;

      return `
        <button type="button" class="chapter-card ${isActive ? "active" : ""} ${isLoading ? "loading" : ""}" data-switch-ch="${ch.id}">
          <div class="chapter-card-num">${numLabel}</div>
          <div class="chapter-card-body">
            <div class="chapter-card-top">
              <span class="chapter-card-title">${escapeHtml(ch.title)}</span>
              ${statusBadge}
            </div>
            <div class="chapter-card-sub">${escapeHtml(metaText)}</div>
            <div class="chapter-card-prog">
              <div class="chapter-mini-bar"><div class="chapter-mini-fill" style="width:${pct}%"></div></div>
              <span class="chapter-count-text">${countText}</span>
            </div>
          </div>
        </button>`;
    }).join("");

    listEl.querySelectorAll("[data-switch-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chId = Number(btn.dataset.switchCh);
        const ch = CHAPTER_MAP[chId];
        if (!ch || ch.status === "loading") {
          showToast(`${ch?.title || "该章节"} 正在生成中，请稍后再试`);
          return;
        }
        if (chId === activeChapterId) {
          closeChapterSwitcher();
          return;
        }
        switchChapter(chId);
      });
    });
  }

  function openChapterSwitcher() {
    ui.switcherOpen = true;
    const sidebar = document.getElementById("sidebar");
    const normal = document.getElementById("sidebarNormalBody");
    const switcher = document.getElementById("chapterSwitcherView");
    const btn = document.getElementById("chapterMenuBtn");
    const titleEl = document.getElementById("brandTitle");
    const subEl = document.getElementById("brandSubtitle");
    if (sidebar) sidebar.classList.add("switcher-mode");
    if (normal) normal.hidden = true;
    if (switcher) switcher.hidden = false;
    if (btn) btn.setAttribute("aria-expanded", "true");
    if (titleEl) titleEl.textContent = "全书章节目录";
    if (subEl) subEl.textContent = "高等数学习题精选精解（第1–6章）";
    renderChapterSwitcher();
  }

  function closeChapterSwitcher() {
    ui.switcherOpen = false;
    const sidebar = document.getElementById("sidebar");
    const normal = document.getElementById("sidebarNormalBody");
    const switcher = document.getElementById("chapterSwitcherView");
    const btn = document.getElementById("chapterMenuBtn");
    if (sidebar) sidebar.classList.remove("switcher-mode");
    if (normal) normal.hidden = false;
    if (switcher) switcher.hidden = true;
    if (btn) btn.setAttribute("aria-expanded", "false");
    syncBrandText();
  }

  function syncBrandText() {
    const titleEl = document.getElementById("brandTitle");
    const subEl = document.getElementById("brandSubtitle");
    if (titleEl) titleEl.textContent = `高数第${activeChapter.cn}章精解`;
    if (subEl) subEl.textContent = `${activeChapter.short} · ${QUESTIONS.length}题`;
  }

  function syncChapterChrome() {
    document.title = `高数第${activeChapter.cn}章交互复习 · ${activeChapter.short}`;
    if (!ui.switcherOpen) syncBrandText();

    const pCount = document.getElementById("navPracticeCount");
    if (pCount) pCount.textContent = QUESTIONS.length;
    const nCount = document.getElementById("navNotesCount");
    if (nCount) nCount.textContent = `${SECTIONS.length}节`;
    const mapTitle = document.getElementById("qMapTitle");
    if (mapTitle) mapTitle.textContent = `题号导览（${activeChapter.rangeLabel}）`;
    const quizDesc = document.getElementById("quizHeroDesc");
    if (quizDesc) quizDesc.textContent = `随机抽取第${activeChapter.cn}章习题模拟考场节奏，交卷后自动统计各题型得分，错题一键加入错题本。`;

    // Rebuild section filter buttons dynamically
    const secFilter = document.getElementById("sectionFilter");
    if (secFilter) {
      secFilter.innerHTML = `<button class="seg-btn ${ui.sec === 0 ? "active" : ""}" data-sec="0">全部</button>` +
        SECTIONS.map((s) => `<button class="seg-btn ${ui.sec === s.id ? "active" : ""}" data-sec="${s.id}">${escapeHtml(s.short || s.name)}</button>`).join("");
      secFilter.querySelectorAll(".seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => setSectionFilter(Number(btn.dataset.sec)));
      });
    }

    // Rebuild notes section filter buttons dynamically
    const notesFilter = document.getElementById("notesSectionFilter");
    if (notesFilter) {
      notesFilter.innerHTML = `<button class="seg-btn ${ui.noteSec === 0 ? "active" : ""}" data-nsec="0">全部${SECTIONS.length}节</button>` +
        SECTIONS.map((s) => `<button class="seg-btn ${ui.noteSec === s.id ? "active" : ""}" data-nsec="${s.id}">${escapeHtml(s.short || s.name)}</button>`).join("");
      notesFilter.querySelectorAll(".seg-btn").forEach((b) => {
        b.addEventListener("click", () => {
          ui.noteSec = Number(b.dataset.nsec);
          notesFilter.querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
          renderNotes();
        });
      });
    }

    // Rebuild quiz scope buttons dynamically
    const quizScope = document.getElementById("quizScopeGroup");
    if (quizScope) {
      quizScope.innerHTML =
        `<button class="seg-btn ${ui.quizScope === "0" ? "active" : ""}" data-scope="0">全章综合</button>` +
        SECTIONS.map((s) => `<button class="seg-btn ${ui.quizScope === String(s.id) ? "active" : ""}" data-scope="${s.id}">${escapeHtml(s.name)}</button>`).join("") +
        `<button class="seg-btn ${ui.quizScope === "wrong" ? "active" : ""}" data-scope="wrong">错题专项</button>`;
      quizScope.querySelectorAll(".seg-btn").forEach((b) => {
        b.addEventListener("click", () => {
          ui.quizScope = b.dataset.scope;
          quizScope.querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
          updateQuizPoolInfo();
        });
      });
    }
  }

  function switchChapter(chId) {
    const target = CHAPTER_MAP[chId];
    if (!target || target.status === "loading") {
      showToast(`${target?.title || "该章节"} 正在生成中`);
      return;
    }
    // Persist outgoing chapter's last question id
    getActiveStore().lastQId = ui.currentId;

    activeChapterId = chId;
    activeChapter = target;
    store.activeChapterId = chId;
    SECTIONS = target.sections;
    TYPES = target.types;
    NOTES = target.notes;
    QUESTIONS = target.questions;
    TYPE_MAP = Object.fromEntries(TYPES.map((t) => [t.id, t]));
    SEC_MAP = Object.fromEntries(SECTIONS.map((s) => [s.id, s]));
    applyChapterGlobals(target);

    // Clear running quiz if any
    if (ui.quizTimerId) {
      clearInterval(ui.quizTimerId);
      ui.quizTimerId = null;
    }
    ui.quiz = null;
    const qr = document.getElementById("quizRunning");
    const qs = document.getElementById("quizSetup");
    const qres = document.getElementById("quizResult");
    if (qr) qr.hidden = true;
    if (qres) qres.hidden = true;
    if (qs) qs.hidden = false;

    // Reset filters & restore target chapter's last question
    ui.sec = 0;
    ui.typeId = 0;
    ui.kind = "all";
    ui.status = "all";
    ui.tag = "all";
    ui.search = "";
    ui.noteSec = 0;
    ui.quizScope = "0";
    ui.hintOpen = false;
    ui.solOpen = false;
    ui.knowOpen = false;
    ui.tempChoice = null;
    ui.labPreset = 0;
    ui.labScale = 1;

    const cs = getActiveStore();
    ui.currentId = QUESTIONS.some((q) => q.id === cs.lastQId) ? cs.lastQId : (QUESTIONS[0]?.id || 1);
    cs.lastQId = ui.currentId;
    saveStore();

    closeChapterSwitcher();
    syncChapterChrome();
    populateTypeSelect();
    syncFilterUI();
    updateSidebarStats();
    switchTab(ui.tab);

    if (window.AgentTutor) {
      if (typeof window.AgentTutor.setChapter === "function") {
        window.AgentTutor.setChapter(chId, target);
      }
      if (typeof window.AgentTutor.setQuestion === "function" && QUESTIONS.length) {
        const curQ = QUESTIONS.find((q) => q.id === ui.currentId) || QUESTIONS[0];
        window.AgentTutor.setQuestion(curQ);
      }
    }
    showToast(`已切换至 ${target.title}（${QUESTIONS.length}题）`);
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Switch Main Tab
  function switchTab(tab) {
    ui.tab = tab;
    document.querySelectorAll(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tab}`));
    const titles = {
      practice: ["刷题练习", `${activeChapter.title} · 习题精选精解`],
      notes: ["核心知识速查", `${SECTIONS.length} 节定义、公式、定理与考前背诵遮挡卡片`],
      quiz: ["考前模拟自测", "随机组卷 · 倒计时练手 · 错题自动汇总"],
      lab: ["互动函数图像实验室", activeChapter.plotPresets ? `拖动游标与参数滑块，直观理解第${activeChapter.cn}章重点图像` : "拖动游标与参数滑块，直观理解极限与间断点"]
    };
    document.getElementById("viewTitle").textContent = titles[tab][0];
    document.getElementById("viewSubtitle").textContent = titles[tab][1];
    if (tab === "practice") renderPractice();
    if (tab === "notes") renderNotes();
    if (tab === "quiz") updateQuizPoolInfo();
    if (tab === "lab") { renderLab(); }
  }

  function setSectionFilter(sec) {
    ui.sec = sec;
    document.querySelectorAll("#sectionFilter .seg-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.sec) === sec);
    });
    populateTypeSelect();
    ensureValidCurrent();
    renderPractice();
  }

  function syncFilterUI() {
    document.querySelectorAll("#sectionFilter .seg-btn").forEach((b) => b.classList.toggle("active", Number(b.dataset.sec) === ui.sec));
    document.getElementById("typeFilter").value = String(ui.typeId);
    document.getElementById("kindFilter").value = ui.kind;
    document.getElementById("statusFilter").value = ui.status;
    document.getElementById("tagFilter").value = ui.tag;
    document.getElementById("searchInput").value = ui.search;
    document.getElementById("clearSearchBtn").hidden = !ui.search;
    document.querySelectorAll("#viewModeToggle .seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.mode === ui.viewMode));
  }

  function ensureValidCurrent() {
    const list = getFilteredQuestions();
    if (list.length === 0) return;
    if (!list.some((q) => q.id === ui.currentId)) {
      ui.currentId = list[0].id;
      ui.hintOpen = false;
      ui.solOpen = false;
      ui.tempChoice = null;
    }
  }

  function goToQuestion(id) {
    ui.currentId = id;
    ui.hintOpen = false;
    ui.solOpen = false;
    ui.knowOpen = false;
    ui.tempChoice = null;
    getActiveStore().lastQId = id;
    saveStore();
    if (ui.viewMode === "list") {
      ui.viewMode = "focus";
      syncFilterUI();
    }
    renderPractice();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Render Practice View
  function renderPractice() {
    const list = getFilteredQuestions();
    document.getElementById("navPracticeCount").textContent = QUESTIONS.length;

    const focusWrap = document.getElementById("focusContainer");
    const listWrap = document.getElementById("listContainer");

    if (ui.viewMode === "list") {
      focusWrap.hidden = true;
      listWrap.hidden = false;
      renderListView(list);
      return;
    }

    focusWrap.hidden = false;
    listWrap.hidden = true;

    const card = document.getElementById("questionCard");
    const mapGrid = document.getElementById("qMapGrid");
    const counter = document.getElementById("focusCounter");

    if (list.length === 0) {
      counter.textContent = "共 0 题";
      document.getElementById("prevQBtn").disabled = true;
      document.getElementById("nextQBtn").disabled = true;
      card.innerHTML = `
        <div class="empty-state">
          <h3>当前筛选下没有题目</h3>
          <p>试试清空筛选条件，或切换到其他标签查看。</p>
          <button class="primary-btn compact" id="emptyResetBtn" style="margin-top:8px">显示全部 ${QUESTIONS.length} 题</button>
        </div>`;
      card.querySelector("#emptyResetBtn")?.addEventListener("click", resetFilters);
      mapGrid.innerHTML = "";
      return;
    }

    ensureValidCurrent();
    const idx = list.findIndex((q) => q.id === ui.currentId);
    const q = list[idx];
    const rec = getRec(q.id);
    const secInfo = SEC_MAP[q.sec] || { short: `第${q.sec}节` };
    const typeInfo = TYPE_MAP[q.typeId];
    const typeLabel = getTypeDisplayLabel(typeInfo);

    counter.textContent = `第 ${idx + 1} / ${list.length} 题（原书 #${q.id} · P${q.page}）`;
    document.getElementById("prevQBtn").disabled = idx <= 0;
    document.getElementById("nextQBtn").disabled = idx >= list.length - 1;

    const tagsHtml = (q.tags || []).map((t) => `<span class="badge tag-${escapeHtml(t)}">${escapeHtml(t)}</span>`).join("");
    const diffStars = "★".repeat(q.diff || 1) + "☆".repeat(Math.max(0, 3 - (q.diff || 1)));

    // Build interactive area by question kind
    let interactHtml = "";
    const chosen = ui.tempChoice ?? null;

    if (q.kind === "mcq") {
      const longOpts = q.options.some((o) => o.text.length > 34 || o.text.includes("begin{cases}"));
      const isGraded = chosen !== null;
      interactHtml += `<div class="mcq-grid ${longOpts ? "single-col" : ""}">` +
        q.options.map((opt) => {
          let cls = "mcq-opt";
          if (isGraded) {
            cls += " locked";
            if (opt.key === q.answer) cls += " correct";
            else if (opt.key === chosen) cls += " incorrect";
          }
          return `<button class="${cls}" data-opt="${opt.key}">
            <span class="opt-key">${opt.key}</span>
            <span class="opt-text">${fmtRich(opt.text)}</span>
          </button>`;
        }).join("") +
        `</div>`;
      if (isGraded) {
        const ok = chosen === q.answer;
        interactHtml += `
          <div class="feedback-banner ${ok ? "ok" : "bad"}">
            <span>${ok ? `✓ 回答正确！（选 ${q.answer}）` : `✗ 选了 ${chosen}，正确答案是 ${q.answer}，已自动加入错题本`}</span>
            <button class="ghost-btn compact" id="retryMcqBtn">重做此题</button>
          </div>`;
      }
    } else if (q.kind === "fill") {
      interactHtml += `
        <div class="fill-box">
          <input type="text" class="fill-input" id="fillInput" placeholder="输入你的答案草稿（也可直接在纸上算完点看答案）" value="${escapeHtml(rec.fillInput || "")}" />
          <button class="primary-btn compact" id="checkFillBtn">对照答案</button>
        </div>`;
    } else {
      interactHtml += `
        <div class="fill-box">
          <span class="muted">本题为<strong>${KIND_LABEL[q.kind]}题</strong>：建议先在草稿纸上写出关键步骤，再点下方「思路提示」或「完整精解」对照评分。</span>
        </div>`;
    }

    // Knowledge & Hint & Solution drawers
    const knowCards = typeof window.getQuestionKnowledge === "function" ? window.getQuestionKnowledge(q) : [];
    const knowHtml = ui.knowOpen && knowCards.length ? `
      <div class="drawer-box knowledge">
        <div class="drawer-title">📚 本题用到的零基础知识点（先补基础再做题，不剧透答案！）</div>
        <div class="kc-grid">
          ${knowCards.map((kc) => `
            <div class="kc-card">
              <h5>${fmtRich(kc.title)}</h5>
              ${fmtRich(kc.html)}
            </div>`).join("")}
        </div>
      </div>` : "";

    const hintHtml = ui.hintOpen ? `
      <div class="drawer-box hint">
        <div class="drawer-title">💡 解题思路提示</div>
        <div>${fmtRich(q.hint)}</div>
      </div>` : "";

    const tutorSteps = (window.TUTOR_STEPS && window.TUTOR_STEPS[q.id]) || null;
    const labPresetIdx = window.LAB_LINK_BY_QID ? window.LAB_LINK_BY_QID[q.id] : undefined;
    const bodySolHtml = tutorSteps
      ? `<div class="tutor-steps-list">${tutorSteps.map((st, i) => `
          <div class="tutor-step-card">
            <div class="tutor-step-head">第 ${i + 1} 步 · ${fmtRich(st.t)}</div>
            <div>${fmtRich(st.c)}</div>
          </div>`).join("")}</div>
         <details style="margin-top:6px"><summary class="muted" style="cursor:pointer">查看教材简洁版书写格式</summary><div style="margin-top:6px">${fmtRich(q.solution)}</div></details>`
      : `<div>${fmtRich(q.solution)}</div>`;

    const solHtml = ui.solOpen ? `
      <div class="drawer-box solution">
        <div class="drawer-title">📖 参考答案与${tutorSteps ? "保姆级逐步精解" : "精解"}</div>
        <div class="answer-line">答案：${fmtRich(q.answer)}</div>
        ${bodySolHtml}
        ${q.keyPoint ? `<div class="keypoint-line"><strong>⚡ 方法归纳 / 避坑：</strong>${fmtRich(q.keyPoint)}</div>` : ""}
        <div class="sol-helper-row">
          ${knowCards.length ? `<button class="ghost-btn compact" id="solOpenKnowBtn">📚 哪一步看不懂？点开本题基础知识点 (${knowCards.length})</button>` : ""}
          ${labPresetIdx !== undefined ? `<button class="ghost-btn compact" id="solJumpLabBtn">∿ 去图像实验室看代数推导与动图</button>` : ""}
        </div>
        <div class="self-grade-row">
          <span class="muted">这题掌握了吗？</span>
          <button class="act-btn ${rec.status === "mastered" ? "mastered" : ""}" data-self="mastered">✓ 会了（已掌握）</button>
          <button class="act-btn ${rec.status === "wrong" ? "wrong" : ""}" data-self="wrong">✗ 不会 / 做错了</button>
        </div>
      </div>` : "";

    card.innerHTML = `
      <div class="q-meta-top">
        <div class="q-badges">
          <span class="q-num-badge">#${q.id}</span>
          <span class="badge sec">${secInfo.short}</span>
          <span class="badge">${typeLabel}</span>
          <span class="badge kind">${KIND_LABEL[q.kind]}题</span>
          ${tagsHtml}
          <span class="q-diff" title="难度 ${q.diff}/3">${diffStars}</span>
        </div>
        <div class="q-status-actions">
          <button class="act-btn ${rec.starred ? "starred" : ""}" id="starBtn">${rec.starred ? "★ 已收藏" : "☆ 收藏"}</button>
          <button class="act-btn ${rec.status === "mastered" ? "mastered" : ""}" id="masterBtn">${rec.status === "mastered" ? "✓ 已掌握" : "标掌握"}</button>
          <button class="act-btn ${rec.status === "wrong" ? "wrong" : ""}" id="wrongBtn">${rec.status === "wrong" ? "✗ 错题中" : "加错题"}</button>
        </div>
      </div>

      <div class="q-prompt">${fmtRich(q.prompt)}</div>

      ${interactHtml}

      <div class="reveal-controls">
        ${knowCards.length ? `<button class="ghost-btn ${ui.knowOpen ? "active" : ""}" id="toggleKnowBtn">📚 ${ui.knowOpen ? "收起知识点" : `本题知识点 (${knowCards.length})`} (K)</button>` : ""}
        <button class="ghost-btn ${ui.hintOpen ? "active" : ""}" id="toggleHintBtn">💡 ${ui.hintOpen ? "收起提示" : "看思路提示"} (H)</button>
        <button class="primary-btn" id="toggleSolBtn">📖 ${ui.solOpen ? "收起精解" : (tutorSteps ? "看保姆级精解" : "查看答案与精解")} (Space)</button>
        ${labPresetIdx !== undefined ? `<button class="ghost-btn" id="quickJumpLabBtn">∿ 看函数图像推导</button>` : ""}
      </div>

      ${knowHtml}
      ${hintHtml}
      ${solHtml}

      <details class="personal-note" ${rec.note ? "open" : ""}>
        <summary>✎ 我的错因 / 个人笔记（自动保存）</summary>
        <textarea class="note-textarea" id="noteTextarea" placeholder="记下这题的易错点、常用等价无穷小或二刷心得...">${escapeHtml(rec.note || "")}</textarea>
      </details>
    `;

    // Bind events inside card
    card.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => handleMcqAnswer(q, btn.dataset.opt));
    });
    card.querySelector("#retryMcqBtn")?.addEventListener("click", () => {
      ui.tempChoice = null;
      ui.solOpen = false;
      renderPractice();
    });
    card.querySelector("#fillInput")?.addEventListener("input", (e) => {
      rec.fillInput = e.target.value;
      saveStore();
    });
    card.querySelector("#checkFillBtn")?.addEventListener("click", () => {
      ui.solOpen = true;
      ui.knowOpen = false;
      ui.hintOpen = false;
      renderPractice();
    });
    // Helper to switch the single shared drawer slot ('know' | 'hint' | 'sol' | null)
    const toggleDrawerSlot = (slot) => {
      if (slot === "know") {
        ui.knowOpen = !ui.knowOpen;
        if (ui.knowOpen) { ui.hintOpen = false; ui.solOpen = false; }
      } else if (slot === "hint") {
        ui.hintOpen = !ui.hintOpen;
        if (ui.hintOpen) { ui.knowOpen = false; ui.solOpen = false; }
      } else if (slot === "sol") {
        ui.solOpen = !ui.solOpen;
        if (ui.solOpen) { ui.knowOpen = false; ui.hintOpen = false; }
      }
      renderPractice();
    };
    card.querySelector("#toggleKnowBtn")?.addEventListener("click", () => toggleDrawerSlot("know"));
    card.querySelector("#solOpenKnowBtn")?.addEventListener("click", () => {
      ui.knowOpen = true;
      ui.hintOpen = false;
      ui.solOpen = false;
      renderPractice();
      card.querySelector(".drawer-box.knowledge")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    const jumpLabFn = () => {
      if (labPresetIdx === undefined) return;
      const presets = getActiveLabPresets();
      if (!presets[labPresetIdx]) return;
      ui.labPreset = labPresetIdx;
      const preset = presets[labPresetIdx];
      ui.labParam = preset.param ? preset.param.def : 2;
      ui.labProbeX = preset.probeDefault;
      ui.labScale = 1;
      switchTab("lab");
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    card.querySelector("#solJumpLabBtn")?.addEventListener("click", jumpLabFn);
    card.querySelector("#quickJumpLabBtn")?.addEventListener("click", jumpLabFn);
    card.querySelector("#toggleHintBtn").addEventListener("click", () => toggleDrawerSlot("hint"));
    card.querySelector("#toggleSolBtn").addEventListener("click", () => toggleDrawerSlot("sol"));
    card.querySelector("#starBtn").addEventListener("click", () => toggleStar(q.id));
    card.querySelector("#masterBtn").addEventListener("click", () => setStatus(q.id, rec.status === "mastered" ? null : "mastered"));
    card.querySelector("#wrongBtn").addEventListener("click", () => setStatus(q.id, rec.status === "wrong" ? null : "wrong"));
    card.querySelectorAll("[data-self]").forEach((b) => {
      b.addEventListener("click", () => {
        const s = b.dataset.self;
        const cs = getActiveStore();
        if (s === "mastered") cs.streak = (cs.streak || 0) + 1;
        else cs.streak = 0;
        setStatus(q.id, s);
      });
    });
    card.querySelector("#noteTextarea")?.addEventListener("input", (e) => {
      rec.note = e.target.value;
      saveStore();
    });

    // Render continuous 1–104 question map (dim items outside current filter)
    const filteredIds = new Set(list.map((it) => it.id));
    const isFiltered = list.length !== QUESTIONS.length;
    const mapSub = document.getElementById("qMapSub");
    const mapShowAll = document.getElementById("mapShowAllBtn");
    if (mapSub) {
      mapSub.textContent = isFiltered ? `当前筛选命中 ${list.length} / ${QUESTIONS.length} 题（虚线为未命中）` : `当前显示全部 ${QUESTIONS.length} 题`;
    }
    if (mapShowAll) mapShowAll.hidden = !isFiltered;

    const prog = getActiveStore().progress;
    mapGrid.innerHTML = QUESTIONS.map((item) => {
      const r = prog[item.id];
      const inFilter = filteredIds.has(item.id);
      const cls = [
        "q-map-cell",
        r?.status === "mastered" ? "mastered" : "",
        r?.status === "wrong" ? "wrong" : "",
        r?.starred ? "starred" : "",
        !inFilter ? "dimmed" : "",
        item.id === q.id ? "current" : ""
      ].filter(Boolean).join(" ");
      return `<button class="${cls}" data-map-id="${item.id}" title="#${item.id} ${TYPE_MAP[item.typeId]?.name || ""}">${item.id}</button>`;
    }).join("");
    mapGrid.querySelectorAll("[data-map-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = Number(btn.dataset.mapId);
        if (!filteredIds.has(targetId)) {
          ui.sec = 0; ui.typeId = 0; ui.kind = "all"; ui.status = "all"; ui.tag = "all"; ui.search = "";
          populateTypeSelect();
          syncFilterUI();
          showToast(`已切换至全部题库并打开 #${targetId}`);
        }
        goToQuestion(targetId);
      });
    });

    renderMath(card);
    updateSidebarStats();
    if (window.AgentTutor && typeof window.AgentTutor.setQuestion === "function") {
      window.AgentTutor.setQuestion(q);
    }
  }

  function handleMcqAnswer(q, key) {
    if (ui.tempChoice !== null) return;
    ui.tempChoice = key;
    const cs = getActiveStore();
    const rec = getRec(q.id);
    rec.attempts = (rec.attempts || 0) + 1;
    rec.lastChoice = key;
    if (key === q.answer) {
      rec.status = "mastered";
      cs.streak = (cs.streak || 0) + 1;
      ui.solOpen = true;
      ui.knowOpen = false;
      ui.hintOpen = false;
      showToast(`✓ 答对了！连对 ${cs.streak}`);
    } else {
      rec.status = "wrong";
      cs.streak = 0;
      ui.solOpen = true;
      ui.knowOpen = false;
      ui.hintOpen = false;
      showToast(`已加入错题本（正确答案 ${q.answer}）`);
    }
    saveStore();
    renderPractice();
  }

  function toggleStar(id) {
    const rec = getRec(id);
    rec.starred = !rec.starred;
    saveStore();
    showToast(rec.starred ? "★ 已收藏" : "已取消收藏");
    renderPractice();
  }

  function setStatus(id, status) {
    const rec = getRec(id);
    rec.status = status;
    saveStore();
    if (status === "mastered") showToast("✓ 已标记为掌握");
    else if (status === "wrong") showToast("已加入错题本");
    else showToast("已清除状态");
    renderPractice();
  }

  function renderListView(list) {
    document.getElementById("listSummary").textContent = `当前筛选共 ${list.length} 道题，点击任意题目进入专注刷题模式：`;
    const box = document.getElementById("qList");
    if (list.length === 0) {
      box.innerHTML = `<div class="empty-state"><h3>没有匹配的题目</h3></div>`;
      return;
    }
    const prog = getActiveStore().progress;
    box.innerHTML = list.map((q) => {
      const r = prog[q.id];
      const cls = ["q-list-item", r?.status === "mastered" ? "mastered" : "", r?.status === "wrong" ? "wrong" : ""].filter(Boolean).join(" ");
      const plainTags = (q.tags || []).map((t) => `<span class="badge tag-${escapeHtml(t)}">${escapeHtml(t)}</span>`).join("");
      const statusText = r?.status === "mastered" ? "✓ 已掌握" : r?.status === "wrong" ? "✗ 错题" : "未刷";
      return `
        <button class="${cls}" data-list-id="${q.id}">
          <div class="q-list-num">#${q.id}</div>
          <div class="q-list-body">
            <div class="q-list-prompt">${fmtRich(q.prompt.replace(/<br\s*\/?>/g, " "))}</div>
            <div class="q-list-meta">
              <span>${SEC_MAP[q.sec]?.short || `第${q.sec}节`}</span>
              <span>· ${TYPE_MAP[q.typeId]?.name || "综合题"}</span>
              <span>· ${KIND_LABEL[q.kind]}</span>
              <span>· ${statusText}</span>
              ${r?.starred ? "<span>· ★收藏</span>" : ""}
              ${plainTags}
            </div>
          </div>
        </button>`;
    }).join("");
    box.querySelectorAll("[data-list-id]").forEach((btn) => {
      btn.addEventListener("click", () => goToQuestion(Number(btn.dataset.listId)));
    });
    renderMath(box);
  }

  function resetFilters() {
    ui.sec = 0;
    ui.typeId = 0;
    ui.kind = "all";
    ui.status = "all";
    ui.tag = "all";
    ui.search = "";
    populateTypeSelect();
    syncFilterUI();
    ensureValidCurrent();
    renderPractice();
  }

  // ===== CORE NOTES TAB =====
  function renderNotes() {
    const grid = document.getElementById("notesGrid");
    grid.classList.toggle("recall-mode", ui.recallMode);
    const items = NOTES.filter((n) => ui.noteSec === 0 || n.sec === ui.noteSec);
    if (!items.length) {
      grid.innerHTML = `<div class="empty-state"><h3>本节暂无速查卡片</h3><p>试试切换上方“全部${SECTIONS.length}节”查看。</p></div>`;
      return;
    }
    grid.innerHTML = items.map((n, idx) => `
      <div class="note-card" data-note-idx="${idx}">
        <div class="note-card-head">
          <h3>${n.title}</h3>
          <span class="muted">${n.subtitle} ▾</span>
        </div>
        <div class="note-card-body">${n.html}</div>
      </div>`).join("");

    grid.querySelectorAll(".note-card-head").forEach((head) => {
      head.addEventListener("click", () => {
        head.parentElement.classList.toggle("collapsed");
      });
    });
    grid.querySelectorAll(".cloze").forEach((el) => {
      el.addEventListener("click", () => {
        if (ui.recallMode) el.classList.toggle("revealed");
      });
    });
    renderMath(grid);
  }

  // ===== QUIZ TAB =====
  function getQuizPool() {
    const prog = getActiveStore().progress;
    return QUESTIONS.filter((q) => {
      if (ui.quizScope === "wrong") {
        if (prog[q.id]?.status !== "wrong") return false;
      } else if (ui.quizScope !== "0" && q.sec !== Number(ui.quizScope)) {
        return false;
      }
      if (ui.quizKind === "mcq" && q.kind !== "mcq") return false;
      if (ui.quizKind === "obj" && q.kind !== "mcq" && q.kind !== "fill") return false;
      return true;
    });
  }

  function updateQuizPoolInfo() {
    const pool = getQuizPool();
    document.getElementById("quizPoolInfo").textContent = `当前题池共 ${pool.length} 题（本次将抽取 ${Math.min(pool.length, ui.quizCount)} 题）`;
    document.getElementById("startQuizBtn").disabled = pool.length === 0;
  }

  function startQuiz() {
    const pool = getQuizPool();
    if (!pool.length) return;
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, Math.min(shuffled.length, ui.quizCount));
    ui.quiz = {
      items: picked,
      idx: 0,
      answers: {}, // { [id]: string }
      remainSec: ui.quizMins > 0 ? ui.quizMins * 60 : null,
      startTime: Date.now()
    };
    document.getElementById("quizSetup").hidden = true;
    document.getElementById("quizResult").hidden = true;
    document.getElementById("quizRunning").hidden = false;

    clearInterval(ui.quizTimerId);
    const timerEl = document.getElementById("quizTimer");
    if (ui.quiz.remainSec !== null) {
      timerEl.hidden = false;
      tickQuizTimer();
      ui.quizTimerId = setInterval(() => {
        if (!ui.quiz) return;
        ui.quiz.remainSec--;
        tickQuizTimer();
        if (ui.quiz.remainSec <= 0) {
          clearInterval(ui.quizTimerId);
          showToast("时间到！自动交卷");
          finishQuiz();
        }
      }, 1000);
    } else {
      timerEl.hidden = true;
    }
    renderQuizQuestion();
  }

  function tickQuizTimer() {
    const s = Math.max(0, ui.quiz.remainSec);
    const m = Math.floor(s / 60), r = s % 60;
    const el = document.getElementById("quizTimer");
    el.textContent = `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
    el.classList.toggle("urgent", s <= 60);
  }

  function renderQuizQuestion() {
    const qz = ui.quiz;
    const q = qz.items[qz.idx];
    document.getElementById("quizProgressLabel").textContent = `第 ${qz.idx + 1} / ${qz.items.length} 题（原书 #${q.id}）`;
    const curAns = qz.answers[q.id] || "";

    let body = "";
    if (q.kind === "mcq") {
      const longOpts = q.options.some((o) => o.text.length > 34 || o.text.includes("begin{cases}"));
      body = `<div class="mcq-grid ${longOpts ? "single-col" : ""}">` +
        q.options.map((o) => `
          <button class="mcq-opt ${curAns === o.key ? "selected" : ""}" data-qopt="${o.key}">
            <span class="opt-key">${o.key}</span>
            <span class="opt-text">${fmtRich(o.text)}</span>
          </button>`).join("") + `</div>`;
    } else {
      body = `<div class="fill-box">
        <input type="text" class="fill-input" id="quizTextInput" placeholder="填写你的答案或思路关键词（交卷后对照精解）" value="${escapeHtml(curAns)}" />
      </div>`;
    }

    const card = document.getElementById("quizCard");
    card.innerHTML = `
      <div class="q-meta-top">
        <div class="q-badges">
          <span class="q-num-badge">#${q.id}</span>
          <span class="badge sec">${SEC_MAP[q.sec]?.short || `第${q.sec}节`}</span>
          <span class="badge">${TYPE_MAP[q.typeId]?.name || "综合题"}</span>
          <span class="badge kind">${KIND_LABEL[q.kind]}</span>
        </div>
        <div class="focus-arrows">
          <button class="nav-arrow" id="qzPrev" ${qz.idx === 0 ? "disabled" : ""}>← 上一题</button>
          <button class="nav-arrow primary" id="qzNext" ${qz.idx === qz.items.length - 1 ? "disabled" : ""}>下一题 →</button>
        </div>
      </div>
      <div class="q-prompt">${fmtRich(q.prompt)}</div>
      ${body}
    `;
    card.querySelectorAll("[data-qopt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        qz.answers[q.id] = btn.dataset.qopt;
        renderQuizQuestion();
      });
    });
    card.querySelector("#quizTextInput")?.addEventListener("input", (e) => {
      qz.answers[q.id] = e.target.value;
      renderQuizDots();
    });
    card.querySelector("#qzPrev")?.addEventListener("click", () => { qz.idx--; renderQuizQuestion(); });
    card.querySelector("#qzNext")?.addEventListener("click", () => { qz.idx++; renderQuizQuestion(); });

    renderQuizDots();
    renderMath(card);
  }

  function renderQuizDots() {
    const qz = ui.quiz;
    const dots = document.getElementById("quizDots");
    dots.innerHTML = qz.items.map((item, i) => `
      <button class="quiz-dot ${qz.answers[item.id] ? "answered" : ""} ${i === qz.idx ? "current" : ""}" data-qdot="${i}">${i + 1}</button>`).join("");
    dots.querySelectorAll("[data-qdot]").forEach((b) => {
      b.addEventListener("click", () => { qz.idx = Number(b.dataset.qdot); renderQuizQuestion(); });
    });
  }

  function finishQuiz() {
    clearInterval(ui.quizTimerId);
    const qz = ui.quiz;
    if (!qz) return;
    const elapsed = Math.round((Date.now() - qz.startTime) / 1000);
    const mm = Math.floor(elapsed / 60), ss = elapsed % 60;

    let mcqTotal = 0, mcqOk = 0;
    const wrongIds = [];
    const itemsHtml = qz.items.map((q) => {
      const userAns = qz.answers[q.id] || "";
      if (q.kind === "mcq") {
        mcqTotal++;
        const ok = userAns === q.answer;
        const rec = getRec(q.id);
        if (ok) {
          mcqOk++;
          rec.status = "mastered";
        } else {
          rec.status = "wrong";
          wrongIds.push(q.id);
        }
        return `
          <div class="result-item ${ok ? "ok" : "bad"}">
            <div class="q-badges" style="margin-bottom:6px">
              <span class="q-num-badge">#${q.id}</span>
              <span class="badge">${TYPE_MAP[q.typeId]?.name || "综合题"}</span>
              <strong>${ok ? "✓ 正确" : `✗ 错误（你选 ${userAns || "未作答"} · 正确 ${q.answer}）`}</strong>
            </div>
            <div style="font-size:14px;margin-bottom:6px">${fmtRich(q.prompt)}</div>
            <div style="font-size:13.5px;color:var(--text-secondary)">${fmtRich(q.solution)}</div>
          </div>`;
      }
      return `
        <div class="result-item manual">
          <div class="q-badges" style="margin-bottom:6px">
            <span class="q-num-badge">#${q.id}</span>
            <span class="badge">${KIND_LABEL[q.kind]}</span>
            <span class="muted">你的填写：${escapeHtml(userAns || "（空）")}</span>
          </div>
          <div style="font-size:14px;margin-bottom:6px">${fmtRich(q.prompt)}</div>
          <div class="answer-line">参考答案：${fmtRich(q.answer)}</div>
          <div style="font-size:13.5px;color:var(--text-secondary)">${fmtRich(q.solution)}</div>
        </div>`;
    }).join("");

    saveStore();
    updateSidebarStats();

    const pct = mcqTotal ? Math.round((mcqOk / mcqTotal) * 100) : null;
    const resBox = document.getElementById("quizResult");
    document.getElementById("quizRunning").hidden = true;
    resBox.hidden = false;
    resBox.innerHTML = `
      <div class="score-hero">
        <div>
          <div class="muted">本次用时 ${mm} 分 ${ss} 秒 · 共 ${qz.items.length} 题</div>
          ${pct !== null ? `<div class="score-big">${pct}%</div><div>选择题答对 <strong>${mcqOk} / ${mcqTotal}</strong> 题，错题已自动加入错题本！</div>` : `<div>已完成 ${qz.items.length} 道主客观练习，请对照下方精解核对。</div>`}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${wrongIds.length ? `<button class="ghost-btn" id="reviewQuizWrongBtn">📕 去刷本次错题 (${wrongIds.length})</button>` : ""}
          <button class="primary-btn" id="newQuizBtn">再测一组</button>
        </div>
      </div>
      ${itemsHtml}
    `;
    resBox.querySelector("#newQuizBtn").addEventListener("click", () => {
      ui.quiz = null;
      resBox.hidden = true;
      document.getElementById("quizSetup").hidden = false;
      updateQuizPoolInfo();
    });
    resBox.querySelector("#reviewQuizWrongBtn")?.addEventListener("click", () => {
      ui.quiz = null;
      ui.status = "wrong";
      ui.sec = 0; ui.typeId = 0; ui.kind = "all"; ui.tag = "all"; ui.search = "";
      syncFilterUI();
      switchTab("practice");
    });
    renderMath(resBox);
  }

  // ===== INTERACTIVE PLOT LAB =====
  const CH1_LAB_PRESETS = [
    {
      name: "题[90] 经典双间断点：$f(x)=\\frac{1}{e^{\\frac{x}{x-1}}-1}$",
      fn: (x) => {
        if (Math.abs(x - 1) < 1e-6) return NaN;
        const u = x / (x - 1);
        if (u > 60) return 0;
        if (u < -60) return -1;
        const e = Math.exp(u);
        if (Math.abs(e - 1) < 1e-6) return NaN;
        return 1 / (e - 1);
      },
      xRange: [-3, 4], yRange: [-4, 4],
      breaks: [0, 1],
      hLines: [{ y: 1 / (Math.E - 1), label: "y = 1/(e−1) ≈ 0.58" }],
      holes: [{ x: 1, y: -1 }, { x: 1, y: 0 }],
      quickProbes: [-1, -0.1, 0, 0.5, 1, 2],
      probeDefault: 1,
      explain: "<strong>观察亮点：</strong><br>• $x=0$ 处两侧奔向 $\\pm\\infty$ $\\Rightarrow$ <strong>第二类无穷间断点</strong>；<br>• $x=1$ 处左侧趋于 $-1$、右侧趋于 $0$ $\\Rightarrow$ <strong>第一类跳跃间断点</strong>！",
      chain: (x) => {
        const u = x / (x - 1);
        const eu = u > 60 ? Infinity : u < -60 ? 0 : Math.exp(u);
        const denom = eu === Infinity ? Infinity : eu - 1;
        const y = denom === Infinity ? 0 : (Math.abs(denom) < 1e-9 ? NaN : 1 / denom);
        const fNum = (v) => !isFinite(v) ? (v > 0 ? "+∞" : v < 0 ? "−∞" : "∞") : (Math.abs(v) > 999 ? (v > 0 ? "+∞" : "−∞") : v.toFixed(3));
        return [
          `u = x/(x−1) = ${fNum(u)}`,
          `e^u = ${eu === Infinity ? "+∞" : eu.toFixed(3)}`,
          `分母 e^u−1 = ${fNum(denom)}`,
          `f(x) = ${y === 0 ? "0.000" : fNum(y)}`
        ];
      },
      steps: [
        { title: "定义域与竖直切线", html: "要使分式有意义，需满足两处约束：<br>• 指数分母 $x-1\\neq 0 \\Rightarrow x\\neq 1$；<br>• 总分母 $e^{\\frac{x}{x-1}}-1\\neq 0 \\Rightarrow \\frac{x}{x-1}\\neq 0 \\Rightarrow x\\neq 0$。<br>因此把数轴在 <strong>$x=0$</strong> 和 <strong>$x=1$</strong> 处切开（图中橙色虚线）。" },
        { title: "正负号分区（图像上下位置）", html: "看总分母 $e^u-1$ 的符号，它与 $u=\\frac{x}{x-1}$ <strong>完全同号</strong>！<br>• $x\\lt 0$：分子分母都负 $\\Rightarrow u>0 \\Rightarrow f(x)>0$（在 $x$ 轴<strong>上方</strong>）；<br>• $0\\lt x\\lt 1$：分子正分母负 $\\Rightarrow u\\lt 0 \\Rightarrow f(x)\\lt 0$（在 $x$ 轴<strong>下方</strong>）；<br>• $x>1$：分子分母都正 $\\Rightarrow u>0 \\Rightarrow f(x)>0$（在 $x$ 轴<strong>上方</strong>）。" },
        { title: "关键点拆解（套娃代入）", html: "• <strong>$x\\to 0^-$：</strong>$u\\to 0^+ \\Rightarrow e^u-1\\to 0^+ \\Rightarrow f(x)\\to +\\infty$；<br>• <strong>$x\\to 0^+$：</strong>$u\\to 0^- \\Rightarrow e^u-1\\to 0^- \\Rightarrow f(x)\\to -\\infty$；<br>• <strong>$x\\to 1^-$：</strong>$u=\\frac{1}{0^-}=-\\infty \\Rightarrow e^u\\to 0 \\Rightarrow f(x)\\to\\frac{1}{0-1}=-1$；<br>• <strong>$x\\to 1^+$：</strong>$u=\\frac{1}{0^+}=+\\infty \\Rightarrow e^u\\to +\\infty \\Rightarrow f(x)\\to 0^+$。" },
        { title: "无穷远渐近线", html: "当 $x\\to\\pm\\infty$ 时：$$u=\\frac{x}{x-1}=\\frac{1}{1-\\frac{1}{x}}\\to 1$$所以 $$f(x)\\to\\frac{1}{e-1}\\approx 0.582$$图中红色虚线就是它的<strong>水平渐近线</strong>！$x\\to -\\infty$ 从上方贴近，$x\\to +\\infty$ 从下方贴近。" }
      ]
    },
    {
      name: "第一重要极限：$f(x)=\\frac{\\sin x}{x}$",
      fn: (x) => Math.abs(x) < 1e-6 ? NaN : Math.sin(x) / x,
      xRange: [-10, 10], yRange: [-0.6, 1.4],
      breaks: [0],
      hLines: [{ y: 0, label: "y = 0" }],
      holes: [{ x: 0, y: 1 }],
      quickProbes: [-3.14, -1, 0, 1, 3.14, 6.28],
      probeDefault: 0,
      explain: "<strong>观察亮点：</strong>在 $x=0$ 处无定义，但左右极限都趋近于 $1$，是典型的<strong>可去间断点</strong>！",
      chain: (x) => {
        const s = Math.sin(x);
        const y = Math.abs(x) < 1e-9 ? NaN : s / x;
        return [`sin(x) = ${s.toFixed(4)}`, `x = ${x.toFixed(4)}`, `f(x) = sin(x)/x = ${isFinite(y) ? y.toFixed(4) : "∞"}`];
      },
      steps: [
        { title: "定义域与对称性", html: "分母 $x\\neq 0$，定义域 $(-\\infty,0)\\cup(0,+\\infty)$。<br>检验奇偶性：$f(-x)=\\frac{\\sin(-x)}{-x}=\\frac{-\\sin x}{-x}=f(x)$，是<strong>偶函数</strong>，图像关于 $y$ 轴对称！" },
        { title: "零点与振幅衰减", html: "因为 $-1\\le\\sin x\\le 1$，所以当 $x>0$ 时：$$-\\frac{1}{x}\\le \\frac{\\sin x}{x}\\le \\frac{1}{x}$$分子在 $\\pm 1$ 间振荡，除以越来越大的 $x$，波峰越来越矮，在 $x=k\\pi\\,(k\\neq 0)$ 处穿过 $x$ 轴。" },
        { title: "$x\\to 0$ 为什么是 $1$？", html: "当 $x$ 很小时（单位为弧度），单位圆上正弦线 $\\sin x$ 与弧长 $x$ 几乎重合：$$\\cos x \\lt \\frac{\\sin x}{x} \\lt 1$$由夹逼准则得 $\\lim\\limits_{x\\to 0}\\frac{\\sin x}{x}=1$，但 $x=0$ 无定义，所以画<strong>空心圆点 $(0,1)$</strong>。" },
        { title: "无穷远趋势", html: "当 $x\\to\\pm\\infty$ 时，$|f(x)|\\le\\frac{1}{|x|}\\to 0$（有界×无穷小=无穷小），所以曲线贴着 <strong>$y=0$</strong> 上下摆动衰减。" }
      ]
    },
    {
      name: "题[23] 指数左右极限：$g(x)=\\frac{1-a^{1/x}}{1+a^{1/x}}$",
      param: { label: "底数 $a$", min: 1.2, max: 5, step: 0.2, def: 2 },
      fn: (x, a) => {
        if (Math.abs(x) < 1e-6) return NaN;
        const u = (1 / x) * Math.log(a);
        if (u > 60) return -1;
        if (u < -60) return 1;
        const ax = Math.exp(u);
        return (1 - ax) / (1 + ax);
      },
      xRange: [-4, 4], yRange: [-1.8, 1.8],
      breaks: [0],
      hLines: [{ y: 1, label: "y = 1" }, { y: -1, label: "y = −1" }],
      holes: [{ x: 0, y: 1 }, { x: 0, y: -1 }],
      quickProbes: [-2, -0.5, 0, 0.5, 2],
      probeDefault: 0,
      explain: "<strong>观察亮点：</strong>$a>1$ 时，$x\\to 0^-$ 函数值趋近 $+1$，$x\\to 0^+$ 函数值趋近 $-1$，左右极限不等（跳跃间断点）。",
      chain: (x, a) => {
        const inv = 1 / x;
        const u = inv * Math.log(a);
        const ax = u > 60 ? Infinity : u < -60 ? 0 : Math.exp(u);
        const y = ax === Infinity ? -1 : (1 - ax) / (1 + ax);
        return [
          `1/x = ${Math.abs(inv) > 999 ? (inv > 0 ? "+∞" : "−∞") : inv.toFixed(3)}`,
          `a^(1/x) = ${ax === Infinity ? "+∞" : ax.toFixed(3)}`,
          `f(x) = ${y.toFixed(4)}`
        ];
      },
      steps: [
        { title: "定义域与奇偶性", html: "分母 $1+a^{1/x}>0$ 恒成立，唯一无定义点是 <strong>$x=0$</strong>。<br>检验奇偶性：$g(-x)=\\frac{1-a^{-1/x}}{1+a^{-1/x}}=\\frac{a^{1/x}-1}{a^{1/x}+1}=-g(x)$，是<strong>奇函数</strong>，关于原点中心对称！" },
        { title: "为什么永远夹在 $(-1,1)$ 之间？", html: "因为 $a^{1/x}>0$ 恒成立，分子 $1-a^{1/x}$ 的绝对值永远小于分母 $1+a^{1/x}$！<br>• $x\\lt 0$ 时 $a^{1/x}\\in(0,1)$ $\\Rightarrow g(x)\\in(0,1)$（全在上方）；<br>• $x>0$ 时 $a^{1/x}>1$ $\\Rightarrow g(x)\\in(-1,0)$（全在下方）。" },
        { title: "$x\\to 0^-$ 与 $0^+$ 的代数推导", html: "因 $a>1$：<br>• <strong>$x\\to 0^-$：</strong>$\\frac{1}{x}\\to -\\infty \\Rightarrow a^{1/x}\\to 0 \\Rightarrow g(0^-)=\\frac{1-0}{1+0}=1$；<br>• <strong>$x\\to 0^+$：</strong>$\\frac{1}{x}\\to +\\infty \\Rightarrow a^{1/x}\\to +\\infty$，同除 $a^{1/x}$ 得 $g(0^+)=\\frac{0-1}{0+1}=-1$。" },
        { title: "无穷远与参数 $a$ 的作用", html: "当 $x\\to\\pm\\infty$ 时，$\\frac{1}{x}\\to 0 \\Rightarrow a^{1/x}\\to 1 \\Rightarrow g(x)\\to\\frac{1-1}{1+1}=0$。<br>拖动滑块增大 $a$，过渡会更陡峭，但 $0^-$ 与 $0^+$ 的高度 $+1$ 和 $-1$ <strong>始终不变</strong>！" }
      ]
    },
    {
      name: "题[97] 分段极限函数：$f_n(x)=\\frac{1-x^{2n}}{1+x^{2n}}x$",
      param: { label: "幂次参数 $n$", min: 1, max: 20, step: 1, def: 3 },
      fn: (x, n) => {
        const p = Math.pow(Math.abs(x), 2 * n);
        if (!isFinite(p)) return -x;
        return ((1 - p) / (1 + p)) * x;
      },
      xRange: [-2.6, 2.6], yRange: [-2.6, 2.6],
      breaks: [-1, 1],
      holes: [],
      quickProbes: [-2, -1, -0.5, 0, 0.5, 1, 2],
      probeDefault: 1,
      explain: "<strong>拖动滑块 $n$：</strong>当 $n$ 越来越大，曲线在 $x=\\pm 1$ 处越来越陡峭，最终收敛到跳跃间断点 $f(\\pm 1^-)=1,\\,f(\\pm 1^+)=-1$！",
      chain: (x, n) => {
        const p = Math.pow(Math.abs(x), 2 * n);
        const ratio = !isFinite(p) ? -1 : (1 - p) / (1 + p);
        const y = ratio * x;
        return [
          `x^(2n) = ${!isFinite(p) ? "+∞" : (p > 9999 ? p.toExponential(1) : p.toFixed(4))}`,
          `(1−x^(2n))/(1+x^(2n)) = ${ratio.toFixed(4)}`,
          `f_n(x) = ${y.toFixed(4)}`
        ];
      },
      steps: [
        { title: "核心钥匙：看 $x^{2n}$ 的大小", html: "整条曲线的开关全在 <strong>$|x|$ 与 $1$ 的比较</strong>（偶数次幂 $x^{2n}=|x|^{2n}\\ge 0$）：<br>• $|x|\\lt 1$：越乘越小，$x^{2n}\\to 0$；<br>• $|x|=1$：$x^{2n}\\equiv 1$；<br>• $|x|>1$：越乘越大，$x^{2n}\\to +\\infty$。" },
        { title: "三种情况代入代数式", html: "• <strong>$|x|\\lt 1$：</strong>$\\frac{1-0}{1+0}\\cdot x = x$（中间是一条斜率 $1$ 的直线 $y=x$）；<br>• <strong>$|x|=1$：</strong>$\\frac{1-1}{1+1}\\cdot(\\pm 1)=0$（固定锚点 $(\\pm 1,0)$）；<br>• <strong>$|x|>1$：</strong>同除 $x^{2n}$ 得 $\\frac{0-1}{0+1}\\cdot x = -x$（两侧是斜率 $-1$ 的直线 $y=-x$）。" },
        { title: "为什么 $n$ 越大越像“折断的直线”？", html: "有限的 $n$ 时 $f_n(x)$ 光滑连续，但如 $n=20$ 时 $0.95^{40}\\approx 0.13$ 而 $1.05^{40}\\approx 7.04$，在 $x=\\pm 1$ 附近瞬间完成从 $+x$ 到 $-x$ 的翻转！" },
        { title: "间断点类型判定", html: "极限函数 $f(x)$ 在 $x=1$ 处左极限 $1$、右极限 $-1$（函数值 $0$）；在 $x=-1$ 处左极限 $-(-1)=1$、右极限 $-1$（函数值 $0$），两处都是<strong>第一类跳跃间断点</strong>！" }
      ]
    },
    {
      name: "有界×无穷小：$f(x)=x\\sin\\frac{1}{x}$",
      fn: (x) => Math.abs(x) < 1e-6 ? NaN : x * Math.sin(1 / x),
      xRange: [-0.8, 0.8], yRange: [-0.6, 0.6],
      breaks: [0],
      holes: [{ x: 0, y: 0 }],
      envelopes: true,
      quickProbes: [-0.3, -0.08, 0, 0.08, 0.3],
      probeDefault: 0,
      explain: "<strong>观察亮点：</strong>虽然 $\\sin\\frac{1}{x}$ 在 $0$ 附近疯狂振荡，但被上下两条直线 $y=\\pm x$ 牢牢夹住，极限 $=0$！",
      chain: (x) => {
        const s = Math.sin(1 / x);
        return [`sin(1/x) = ${s.toFixed(3)} ∈ [−1,1]`, `包络界 ±|x| = ±${Math.abs(x).toFixed(3)}`, `f(x) = ${(x * s).toFixed(4)}`];
      },
      steps: [
        { title: "定义域与奇偶性", html: "分母 $x\\neq 0$，原点无定义。<br>$f(-x)=(-x)\\sin\\left(-\\frac{1}{x}\\right)=x\\sin\\frac{1}{x}=f(x)$，是<strong>偶函数</strong>，关于 $y$ 轴对称。" },
        { title: "夹逼包络线 $y=\\pm x$", html: "因为 $-1\\le\\sin\\frac{1}{x}\\le 1$，两边同乘 $|x|$ 得到：$$-|x| \\le x\\sin\\frac{1}{x} \\le |x|$$图中两条灰色虚线 $y=\\pm x$ 就像“喇叭口”，把波浪死死夹在中间！" },
        { title: "什么时候碰到包络线？", html: "当 $\\sin\\frac{1}{x}=\\pm 1$ 即 $x=\\frac{2}{(2k+1)\\pi}$ 时碰到 $y=\\pm x$；<br>当 $\\sin\\frac{1}{x}=0$ 即 $x=\\frac{1}{k\\pi}$ 时穿过 $x$ 轴。" },
        { title: "为什么 $x\\to 0$ 时极限必为 $0$？", html: "尽管 $\\sin\\frac{1}{x}$ 越近原点抖得越快，但“喇叭口”越来越窄（$|x|\\to 0$），故由夹逼准则得 $\\lim\\limits_{x\\to 0}x\\sin\\frac{1}{x}=0$（<strong>无穷小 × 有界量 = 无穷小</strong>）。" }
      ]
    },
    {
      name: "振荡间断点：$f(x)=\\sin\\frac{1}{x}$",
      fn: (x) => Math.abs(x) < 1e-6 ? NaN : Math.sin(1 / x),
      xRange: [-1.2, 1.2], yRange: [-1.5, 1.5],
      breaks: [0],
      hLines: [{ y: 1, label: "y = 1" }, { y: -1, label: "y = −1" }],
      holes: [],
      quickProbes: [-0.5, -0.1, 0, 0.1, 0.5],
      probeDefault: 0,
      explain: "<strong>观察亮点：</strong>越靠近 $x=0$ 振荡频率越高，左右极限均不存在，是典型的<strong>第二类振荡间断点</strong>！",
      chain: (x) => {
        const inv = 1 / x;
        return [`1/x = ${Math.abs(inv) > 999 ? (inv > 0 ? "+∞" : "−∞") : inv.toFixed(2)}`, `sin(1/x) = ${Math.sin(inv).toFixed(4)}`];
      },
      steps: [
        { title: "核心变换：倒数放大时间", html: "把 $u=\\frac{1}{x}$ 当成“时间”，那么曲线就是普通的 $y=\\sin u$！<br>当你往原点走（如 $x$ 从 $0.1$ 缩到 $0.01$），“时间” $u$ 从 $10$ 暴涨到 $100$，一口气转了 $\\frac{90}{2\\pi}\\approx 14$ 圈！" },
        { title: "零点与峰谷越来越密", html: "零点在 $x=\\frac{1}{k\\pi}$ 处：$\\frac{1}{\\pi},\\frac{1}{2\\pi},\\frac{1}{3\\pi},\\cdots$ 全部挤在原点附近，永远画不完。" },
        { title: "代数严格证明极限不存在", html: "取两列趋于 $0$ 的点：<br>• $x_k=\\frac{1}{2k\\pi+\\frac{\\pi}{2}}\\to 0 \\Rightarrow f(x_k)=1$；<br>• $y_k=\\frac{1}{2k\\pi-\\frac{\\pi}{2}}\\to 0 \\Rightarrow f(y_k)=-1$。<br>两列点趋于 $0$ 却得出不同极限，故左右极限都不存在！" },
        { title: "与 $x\\sin\\frac{1}{x}$ 对比", html: "它<strong>有界（$[-1,1]$）但无极限</strong>，属于<strong>第二类振荡间断点</strong>；前面乘一个 $x$ 就会把高度压扁成 $0$，变成可去间断点！" }
      ]
    },
    {
      name: "第二重要极限：$f(x)=(1+\\frac{1}{x})^x$",
      fn: (x) => {
        if (x >= -1 && x <= 0) return NaN;
        return Math.pow(1 + 1 / x, x);
      },
      xRange: [-8, 12], yRange: [-0.5, 5],
      breaks: [-1, 0],
      hLines: [{ y: Math.E, label: "y = e ≈ 2.718" }],
      holes: [],
      quickProbes: [-5, -2, 0.5, 1, 4, 10],
      probeDefault: 4,
      explain: "<strong>观察亮点：</strong>无论 $x\\to +\\infty$ 还是 $x\\to -\\infty$，曲线都紧紧贴近水平渐近线 $y = e \\approx 2.718$！",
      chain: (x) => {
        if (x >= -1 && x <= 0) return ["底数 1+1/x ≤ 0", "无实数定义"];
        const base = 1 + 1 / x;
        const y = Math.pow(base, x);
        return [`底数 1+1/x = ${base.toFixed(4)}`, `指数 x = ${x.toFixed(2)}`, `f(x) = ${y.toFixed(4)}`, `距 e 差 ${(y - Math.E).toFixed(4)}`];
      },
      steps: [
        { title: "定义域为什么中间空了一段 $[-1,0]$？", html: "指数底数需 $>0$：$$1+\\frac{1}{x} = \\frac{x+1}{x} > 0 \\iff x\\lt -1 \\text{ 或 } x>0$$所以图中 $(-1,0]$ 区间根本没有实数图像！" },
        { title: "为什么 $x>0$ 从下方逼近 $e$？", html: "取对数做泰勒展开（结合<strong>第 77 题</strong>！）：$$x\\ln\\!\\left(1+\\frac{1}{x}\\right) = x\\left(\\frac{1}{x}-\\frac{1}{2x^2}+\\cdots\\right) = 1 - \\frac{1}{2x} + \\cdots$$所以 $f(x)\\approx e\\left(1-\\frac{1}{2x}\\right) \\lt e$，当 $x>0$ 时永远在红线<strong>下方</strong>！" },
        { title: "为什么 $x\\lt -1$ 从上方逼近 $e$？", html: "同样的近似式 $1-\\frac{1}{2x}$ 里，因为 $x$ 是负数，$-\\frac{1}{2x}$ 反而是<strong>正数</strong>！<br>所以 $x\\to -\\infty$ 时曲线从红线 $y=e$ 的<strong>上方</strong>贴近！" },
        { title: "两个边界点验证", html: "• $x=1$：$(1+1)^1 = 2$；<br>• $x\\to 0^+$：底数 $\\to +\\infty$、指数 $\\to 0^+$，取对数 $x\\ln(1+1/x)\\sim -x\\ln x\\to 0 \\Rightarrow f(x)\\to e^0 = 1$；<br>• $x\\to -1^-$：底数 $\\to 0^+$、指数 $\\to -1 \\Rightarrow f(x)\\to +\\infty$。" }
      ]
    }
  ];

  function getActiveLabPresets() {
    return (activeChapter.plotPresets && activeChapter.plotPresets.length)
      ? activeChapter.plotPresets
      : CH1_LAB_PRESETS;
  }

  function renderLab() {
    const LAB_PRESETS = getActiveLabPresets();
    if (ui.labPreset >= LAB_PRESETS.length) ui.labPreset = 0;

    const banner = document.getElementById("labBanner");
    const subEl = document.getElementById("labSubtitle");
    const isFallback = !activeChapter.plotPresets || !activeChapter.plotPresets.length;
    if (banner) {
      if (isFallback && activeChapterId !== 1) {
        banner.hidden = false;
        banner.innerHTML = `💡 <strong>${escapeHtml(activeChapter.title)}</strong> 暂无专属互动图像，以下展示第一章经典函数图像供参考复习极限与间断点直观概念。`;
      } else {
        banner.hidden = true;
      }
    }
    if (subEl) {
      subEl.textContent = (isFallback || activeChapterId === 1)
        ? "选一个第一章高频母题函数，拖动 x 游标或参数滑块，直观感受左右极限与间断点类型。"
        : `选一个${activeChapter.title}重点函数，拖动 x 游标或参数滑块直观理解图像特征。`;
    }

    const presetsEl = document.getElementById("labPresets");
    presetsEl.innerHTML = LAB_PRESETS.map((p, i) => `
      <button class="preset-btn ${i === ui.labPreset ? "active" : ""}" data-preset="${i}">${p.name}</button>`).join("");
    presetsEl.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.labPreset = Number(btn.dataset.preset);
        const preset = LAB_PRESETS[ui.labPreset];
        ui.labParam = preset.param ? preset.param.def : 2;
        ui.labProbeX = preset.probeDefault;
        ui.labScale = 1;
        renderLab();
      });
    });

    const preset = LAB_PRESETS[ui.labPreset];
    const paramBox = document.getElementById("labParamBox");
    if (preset.param) {
      paramBox.innerHTML = `
        <label>${preset.param.label} = <strong id="labParamVal">${ui.labParam}</strong></label>
        <input type="range" id="labParamSlider" min="${preset.param.min}" max="${preset.param.max}" step="${preset.param.step}" value="${ui.labParam}" />`;
      paramBox.querySelector("#labParamSlider").addEventListener("input", (e) => {
        ui.labParam = Number(e.target.value);
        document.getElementById("labParamVal").textContent = ui.labParam;
        drawPlot();
        updateProbeReadout();
      });
    } else {
      paramBox.innerHTML = "";
    }

    const slider = document.getElementById("probeSlider");
    slider.min = preset.xRange[0];
    slider.max = preset.xRange[1];
    slider.step = (preset.xRange[1] - preset.xRange[0]) / 400;
    slider.value = ui.labProbeX;

    // Quick probe pills
    const qpb = document.getElementById("quickProbeBtns");
    qpb.innerHTML = (preset.quickProbes || []).map((val) =>
      `<button class="quick-probe-btn" data-qx="${val}">x = ${val}</button>`
    ).join("");
    qpb.querySelectorAll("[data-qx]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.labProbeX = Number(b.dataset.qx);
        slider.value = ui.labProbeX;
        drawPlot();
        updateProbeReadout();
      });
    });

    // Derivation step cards
    const stepsEl = document.getElementById("labDeriveSteps");
    stepsEl.innerHTML = (preset.steps || []).map((st, idx) => `
      <div class="derive-step">
        <h5><span class="step-badge">${idx + 1}</span>${st.title}</h5>
        <div>${fmtRich(st.html)}</div>
      </div>`).join("");

    document.getElementById("labExplain").innerHTML = fmtRich(preset.explain);
    renderMath(document.getElementById("tab-lab"));
    drawPlot();
    updateProbeReadout();
  }

  function fmtVal(v) {
    if (!isFinite(v) || isNaN(v)) return "无定义 / ∞";
    if (Math.abs(v) > 999) return v > 0 ? "+∞" : "−∞";
    return v.toFixed(4);
  }

  function updateProbeReadout() {
    const LAB_PRESETS = getActiveLabPresets();
    const preset = LAB_PRESETS[ui.labPreset] || LAB_PRESETS[0];
    const x0 = ui.labProbeX;
    document.getElementById("probeXVal").textContent = x0.toFixed(2);
    const eps = 1e-3;
    const fl = preset.fn(x0 - eps, ui.labParam);
    const fr = preset.fn(x0 + eps, ui.labParam);
    document.getElementById("probeReadout").innerHTML =
      `左逼近 $f(${x0.toFixed(2)}^-)$ ≈ <strong>${fmtVal(fl)}</strong><br>` +
      `右逼近 $f(${x0.toFixed(2)}^+)$ ≈ <strong>${fmtVal(fr)}</strong>`;
    renderMath(document.getElementById("probeReadout"));

    // Live intermediate algebraic chain
    const chainEl = document.getElementById("liveAlgebraChain");
    if (chainEl && preset.chain) {
      const renderRow = (sideCls, label, xVal) => {
        const steps = preset.chain(xVal, ui.labParam);
        const cells = steps.map((s, i) =>
          `<span class="chain-step ${i === steps.length - 1 ? "result" : ""}">${escapeHtml(s)}</span>`
        ).join('<span class="chain-arrow">→</span>');
        return `<div class="chain-row ${sideCls}"><span class="chain-label">${label}</span><span class="chain-step">x = ${xVal.toFixed(4)}</span><span class="chain-arrow">→</span>${cells}</div>`;
      };
      const isBreak = (preset.breaks || []).some((b) => Math.abs(x0 - b) < 0.03);
      if (isBreak) {
        chainEl.innerHTML =
          renderRow("left", `左逼近 x₀⁻`, x0 - 0.001) +
          renderRow("right", `右逼近 x₀⁺`, x0 + 0.001);
      } else {
        chainEl.innerHTML = renderRow("left", "精确代入", x0);
      }
    }
  }

  function drawPlot(hoverX = null) {
    const canvas = document.getElementById("plotCanvas");
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const LAB_PRESETS = getActiveLabPresets();
    const preset = LAB_PRESETS[ui.labPreset] || LAB_PRESETS[0];

    const cx = (preset.xRange[0] + preset.xRange[1]) / 2;
    const cy = (preset.yRange[0] + preset.yRange[1]) / 2;
    const halfX = ((preset.xRange[1] - preset.xRange[0]) / 2) / ui.labScale;
    const halfY = ((preset.yRange[1] - preset.yRange[0]) / 2) / ui.labScale;
    const xMin = cx - halfX, xMax = cx + halfX;
    const yMin = cy - halfY, yMax = cy + halfY;

    const toPxX = (x) => ((x - xMin) / (xMax - xMin)) * W;
    const toPxY = (y) => H - ((y - yMin) / (yMax - yMin)) * H;

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const pal = isDark
      ? {
          bg: "#131924",
          grid: "#212c3f",
          axis: "#687893",
          tick: "#96a4bc",
          envelope: "#7c8ca8",
          asymptote: "#f26d85",
          breakLine: "#f0ab4c",
          breakText: "#f4be6a",
          curve: "#6ba3ff",
          holeFill: "#131924",
          probeLine: "rgba(52, 199, 140, 0.55)",
          probeLeft: "#34c78c",
          probeRight: "#f26d85",
          tooltipBg: "rgba(11, 16, 26, 0.92)",
          tooltipBorder: "#344460",
          tooltipText: "#eef3fb",
          hoverDot: "#6ba3ff"
        }
      : {
          bg: "#fcfdff",
          grid: "#edf0f5",
          axis: "#98a2b3",
          tick: "#667085",
          envelope: "#98a2b3",
          asymptote: "#c4324c",
          breakLine: "#d99226",
          breakText: "#b4690e",
          curve: "#254d8a",
          holeFill: "#ffffff",
          probeLine: "rgba(15, 123, 85, 0.55)",
          probeLeft: "#0f7b55",
          probeRight: "#c4324c",
          tooltipBg: "rgba(24,34,48,0.88)",
          tooltipBorder: "transparent",
          tooltipText: "#fff",
          hoverDot: "#254d8a"
        };

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    // Grid with nice human-readable tick spacing (target ~6-9 ticks)
    function niceStep(range, targetTicks) {
      const rough = range / targetTicks;
      const pow = Math.pow(10, Math.floor(Math.log10(rough)));
      const norm = rough / pow;
      if (norm <= 1.5) return 1 * pow;
      if (norm <= 3) return 2 * pow;
      if (norm <= 7) return 5 * pow;
      return 10 * pow;
    }
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    const xStep = niceStep(xMax - xMin, 8);
    const yStep = niceStep(yMax - yMin, 6);
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
      const px = toPxX(x);
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, H); ctx.stroke();
    }
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
      const py = toPxY(y);
      ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(W, py); ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.5;
    if (yMin <= 0 && yMax >= 0) {
      const py0 = toPxY(0);
      ctx.beginPath(); ctx.moveTo(0, py0); ctx.lineTo(W, py0); ctx.stroke();
    }
    if (xMin <= 0 && xMax >= 0) {
      const px0 = toPxX(0);
      ctx.beginPath(); ctx.moveTo(px0, 0); ctx.lineTo(px0, H); ctx.stroke();
    }

    // Axis ticks (x and y, keeping labels inside canvas bounds)
    ctx.fillStyle = pal.tick;
    ctx.font = "11px ui-monospace, sans-serif";
    const pyAxis = yMin <= 0 && yMax >= 0 ? Math.min(H - 10, Math.max(14, toPxY(0) + 14)) : H - 8;
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
      if (Math.abs(x) < 1e-6) continue;
      const px = toPxX(x);
      if (px < 10 || px > W - 26) continue;
      ctx.fillText(Number(x.toFixed(2)).toString(), px + 3, pyAxis);
    }
    const pxAxis = xMin <= 0 && xMax >= 0 ? Math.min(W - 32, Math.max(6, toPxX(0) + 6)) : 6;
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
      if (Math.abs(y) < 1e-6) continue;
      const py = toPxY(y);
      if (py < 14 || py > H - 8) continue;
      ctx.fillText(Number(y.toFixed(2)).toString(), pxAxis, py - 3);
    }

    // Optional envelope lines y = ±x for x*sin(1/x)
    if (preset.envelopes) {
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = pal.envelope;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(toPxX(xMin), toPxY(xMin)); ctx.lineTo(toPxX(xMax), toPxY(xMax)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(toPxX(xMin), toPxY(-xMin)); ctx.lineTo(toPxX(xMax), toPxY(-xMax)); ctx.stroke();
      ctx.restore();
    }

    // Optional horizontal asymptote lines
    if (preset.hLines) {
      ctx.save();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = pal.asymptote;
      ctx.lineWidth = 1.3;
      ctx.fillStyle = pal.asymptote;
      ctx.font = "bold 11.5px sans-serif";
      preset.hLines.forEach((hl) => {
        const pyE = toPxY(hl.y);
        if (pyE < 6 || pyE > H - 6) return;
        ctx.beginPath(); ctx.moveTo(0, pyE); ctx.lineTo(W, pyE); ctx.stroke();
        ctx.fillText(hl.label, 12, Math.max(14, pyE - 6));
      });
      ctx.restore();
    }

    // Discontinuity vertical guides
    if (preset.breaks) {
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = pal.breakLine;
      ctx.lineWidth = 1.2;
      ctx.fillStyle = pal.breakText;
      ctx.font = "bold 11px ui-monospace, sans-serif";
      preset.breaks.forEach((bx) => {
        const px = toPxX(bx);
        ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, H); ctx.stroke();
        ctx.fillText(`x=${bx}`, Math.min(W - 36, px + 4), 15);
      });
      ctx.restore();
    }

    // Function Curve
    ctx.strokeStyle = pal.curve;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    let drawing = false;
    let prevY = null;
    const samples = 1400;
    for (let i = 0; i <= samples; i++) {
      const x = xMin + (i / samples) * (xMax - xMin);
      const y = preset.fn(x, ui.labParam);
      if (!isFinite(y) || isNaN(y) || Math.abs(y) > 200) {
        drawing = false;
        prevY = null;
        continue;
      }
      const py = toPxY(y);
      const px = toPxX(x);
      if (drawing && prevY !== null && Math.abs(py - prevY) > H * 0.45) {
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(px, py);
      } else if (!drawing) {
        ctx.moveTo(px, py);
        drawing = true;
      } else {
        ctx.lineTo(px, py);
      }
      prevY = py;
    }
    ctx.stroke();

    // Hollow open circles at discontinuity endpoints
    if (preset.holes && preset.holes.length) {
      ctx.save();
      preset.holes.forEach((h) => {
        const hx = toPxX(h.x), hy = toPxY(h.y);
        ctx.fillStyle = pal.holeFill;
        ctx.strokeStyle = pal.curve;
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(hx, hy, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.restore();
    }

    // Probe vertical marker & left/right dots
    const pxP = toPxX(ui.labProbeX);
    ctx.save();
    ctx.strokeStyle = pal.probeLine;
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(pxP, 0); ctx.lineTo(pxP, H); ctx.stroke();
    const fl = preset.fn(ui.labProbeX - 1e-3, ui.labParam);
    const fr = preset.fn(ui.labProbeX + 1e-3, ui.labParam);
    if (isFinite(fl) && Math.abs(fl) < 50) {
      ctx.fillStyle = pal.probeLeft;
      ctx.beginPath(); ctx.arc(pxP - 2, toPxY(fl), 5, 0, Math.PI * 2); ctx.fill();
    }
    if (isFinite(fr) && Math.abs(fr) < 50) {
      ctx.fillStyle = pal.probeRight;
      ctx.beginPath(); ctx.arc(pxP + 2, toPxY(fr), 5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Hover crosshair readout
    if (hoverX !== null) {
      const hy = preset.fn(hoverX, ui.labParam);
      const hpx = toPxX(hoverX);
      ctx.fillStyle = pal.tooltipBg;
      ctx.fillRect(W - 196, 10, 184, 34);
      if (pal.tooltipBorder !== "transparent") {
        ctx.strokeStyle = pal.tooltipBorder;
        ctx.lineWidth = 1;
        ctx.strokeRect(W - 196, 10, 184, 34);
      }
      ctx.fillStyle = pal.tooltipText;
      ctx.font = "12px ui-monospace, monospace";
      ctx.fillText(`x=${hoverX.toFixed(3)}  y=${isFinite(hy) ? hy.toFixed(3) : "—"}`, W - 186, 31);
      if (isFinite(hy) && Math.abs(hy) < 50) {
        ctx.fillStyle = pal.hoverDot;
        ctx.beginPath(); ctx.arc(hpx, toPxY(hy), 4, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  // ===== THEME TOGGLE (DARK EYE-CARE / LIGHT) =====
  const THEME_KEY = "gaoshu_theme_v1";

  function getCurrentTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch {}
    return "dark";
  }

  function applyTheme(theme, { persist = true, silent = false } = {}) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    if (persist) {
      try { localStorage.setItem(THEME_KEY, next); } catch {}
    }
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      const isDark = next === "dark";
      btn.textContent = isDark ? "☀ 浅色" : "🌙 护眼";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.title = isDark ? "切换为明亮浅色主题 (快捷键 T)" : "切换为深色护眼主题 (快捷键 T)";
    }
    try { drawPlot(); } catch {}
    if (!silent) {
      showToast(next === "dark" ? "已切换为深色护眼模式 🌙" : "已切换为明亮浅色模式 ☀");
    }
  }

  function toggleTheme() {
    applyTheme(getCurrentTheme() === "dark" ? "light" : "dark", { persist: true, silent: false });
  }

  // ===== MOBILE SIDEBAR =====
  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.remove("open");
  }

  // ===== EVENT WIRING =====
  function init() {
    applyTheme(getCurrentTheme(), { persist: false, silent: true });
    document.getElementById("themeToggleBtn")?.addEventListener("click", toggleTheme);
    syncChapterChrome();
    populateTypeSelect();
    updateSidebarStats();
    renderPractice();

    // Sync AgentTutor with active chapter on boot
    if (window.AgentTutor && typeof window.AgentTutor.setChapter === "function") {
      window.AgentTutor.setChapter(activeChapterId, activeChapter);
    }

    // Chapter switcher toggle on blue Σ badge button
    document.getElementById("chapterMenuBtn")?.addEventListener("click", () => {
      if (ui.switcherOpen) closeChapterSwitcher();
      else openChapterSwitcher();
    });
    document.getElementById("switcherBackTopBtn")?.addEventListener("click", closeChapterSwitcher);
    document.getElementById("switcherBackBottomBtn")?.addEventListener("click", closeChapterSwitcher);

    // Nav tabs
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.dataset.tab);
        closeMobileSidebar();
      });
    });

    // Apply saved desktop sidebar collapsed state
    if (store.sidebarCollapsed && window.innerWidth > 860) {
      document.body.classList.add("sidebar-collapsed");
    }

    // Desktop sidebar collapse / expand
    document.getElementById("sidebarCollapseBtn")?.addEventListener("click", () => {
      document.body.classList.add("sidebar-collapsed");
      store.sidebarCollapsed = true;
      saveStore();
    });

    // Mobile / collapsed-desktop sidebar open button
    document.getElementById("sidebarOpenBtn").addEventListener("click", () => {
      if (window.innerWidth > 860) {
        document.body.classList.remove("sidebar-collapsed");
        store.sidebarCollapsed = false;
        saveStore();
        return;
      }
      document.getElementById("sidebar").classList.add("open");
      document.getElementById("sidebarBackdrop").classList.add("open");
    });
    document.getElementById("sidebarCloseBtn").addEventListener("click", closeMobileSidebar);
    document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

    // Quick stats & sprint buttons
    document.querySelectorAll("[data-quick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        resetFilters();
        ui.status = btn.dataset.quick;
        syncFilterUI();
        switchTab("practice");
        closeMobileSidebar();
      });
    });
    document.querySelectorAll("[data-sprint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.sprint;
        ui.sec = 0; ui.typeId = 0; ui.kind = "all"; ui.status = "all"; ui.tag = "all"; ui.search = "";
        if (mode === "highfreq") ui.tag = "高频必考";
        if (mode === "mcq") ui.kind = "mcq";
        if (mode === "trap") ui.tag = "易错陷阱";
        if (mode === "wrong") ui.status = "wrong";
        if (mode === "starred") ui.status = "starred";
        populateTypeSelect();
        syncFilterUI();
        ensureValidCurrent();
        switchTab("practice");
        closeMobileSidebar();
      });
    });

    // Filter controls (sectionFilter buttons are wired inside syncChapterChrome)
    document.querySelectorAll("#viewModeToggle .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.viewMode = btn.dataset.mode;
        syncFilterUI();
        renderPractice();
      });
    });
    document.getElementById("typeFilter").addEventListener("change", (e) => {
      ui.typeId = Number(e.target.value); ensureValidCurrent(); renderPractice();
    });
    document.getElementById("kindFilter").addEventListener("change", (e) => {
      ui.kind = e.target.value; ensureValidCurrent(); renderPractice();
    });
    document.getElementById("statusFilter").addEventListener("change", (e) => {
      ui.status = e.target.value; ensureValidCurrent(); renderPractice();
    });
    document.getElementById("tagFilter").addEventListener("change", (e) => {
      ui.tag = e.target.value; ensureValidCurrent(); renderPractice();
    });
    const searchEl = document.getElementById("searchInput");
    searchEl.addEventListener("input", (e) => {
      ui.search = e.target.value;
      document.getElementById("clearSearchBtn").hidden = !ui.search;
      ensureValidCurrent();
      renderPractice();
    });
    document.getElementById("clearSearchBtn").addEventListener("click", () => {
      ui.search = "";
      searchEl.value = "";
      document.getElementById("clearSearchBtn").hidden = true;
      renderPractice();
    });
    document.getElementById("resetFiltersBtn").addEventListener("click", resetFilters);
    document.getElementById("mapShowAllBtn")?.addEventListener("click", resetFilters);

    // Focus navigation
    document.getElementById("prevQBtn").addEventListener("click", () => {
      const list = getFilteredQuestions();
      const idx = list.findIndex((q) => q.id === ui.currentId);
      if (idx > 0) goToQuestion(list[idx - 1].id);
    });
    document.getElementById("nextQBtn").addEventListener("click", () => {
      const list = getFilteredQuestions();
      const idx = list.findIndex((q) => q.id === ui.currentId);
      if (idx >= 0 && idx < list.length - 1) goToQuestion(list[idx + 1].id);
    });
    document.getElementById("randomNextBtn").addEventListener("click", () => {
      const list = getFilteredQuestions();
      if (!list.length) return;
      const pick = list[Math.floor(Math.random() * list.length)];
      goToQuestion(pick.id);
    });

    // Notes controls (notesSectionFilter buttons are wired inside syncChapterChrome)
    document.getElementById("toggleRecallModeBtn").addEventListener("click", (e) => {
      ui.recallMode = !ui.recallMode;
      e.target.classList.toggle("active", ui.recallMode);
      e.target.textContent = ui.recallMode ? "👁 关闭背诵遮挡模式" : "👁 开启背诵遮挡模式";
      renderNotes();
    });
    document.getElementById("expandAllCardsBtn").addEventListener("click", () => {
      document.querySelectorAll(".note-card").forEach((c) => c.classList.remove("collapsed"));
    });

    // Quiz config controls (quizScopeGroup buttons are wired inside syncChapterChrome)
    document.querySelectorAll("#quizKindGroup .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        ui.quizKind = b.dataset.qkind;
        document.querySelectorAll("#quizKindGroup .seg-btn").forEach((x) => x.classList.toggle("active", x === b));
        updateQuizPoolInfo();
      });
    });
    document.querySelectorAll("#quizCountGroup .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        ui.quizCount = Number(b.dataset.count);
        document.querySelectorAll("#quizCountGroup .seg-btn").forEach((x) => x.classList.toggle("active", x === b));
        updateQuizPoolInfo();
      });
    });
    document.querySelectorAll("#quizTimeGroup .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        ui.quizMins = Number(b.dataset.mins);
        document.querySelectorAll("#quizTimeGroup .seg-btn").forEach((x) => x.classList.toggle("active", x === b));
      });
    });
    document.getElementById("startQuizBtn").addEventListener("click", startQuiz);
    document.getElementById("submitQuizBtn").addEventListener("click", finishQuiz);
    document.getElementById("quitQuizBtn").addEventListener("click", () => {
      clearInterval(ui.quizTimerId);
      ui.quiz = null;
      document.getElementById("quizRunning").hidden = true;
      document.getElementById("quizSetup").hidden = false;
      updateQuizPoolInfo();
    });

    // Plot Lab controls
    document.getElementById("probeSlider").addEventListener("input", (e) => {
      ui.labProbeX = Number(e.target.value);
      drawPlot();
      updateProbeReadout();
    });
    document.getElementById("labZoomInBtn").addEventListener("click", () => {
      ui.labScale = Math.min(8, ui.labScale * 1.4); drawPlot();
    });
    document.getElementById("labZoomOutBtn").addEventListener("click", () => {
      ui.labScale = Math.max(0.4, ui.labScale / 1.4); drawPlot();
    });
    document.getElementById("labResetViewBtn").addEventListener("click", () => {
      ui.labScale = 1; drawPlot();
    });
    const canvas = document.getElementById("plotCanvas");
    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const frac = (e.clientX - rect.left) / rect.width;
      const LAB_PRESETS = getActiveLabPresets();
      const preset = LAB_PRESETS[ui.labPreset] || LAB_PRESETS[0];
      const cx = (preset.xRange[0] + preset.xRange[1]) / 2;
      const halfX = ((preset.xRange[1] - preset.xRange[0]) / 2) / ui.labScale;
      const hx = (cx - halfX) + frac * (2 * halfX);
      drawPlot(hx);
    });
    canvas.addEventListener("mouseleave", () => drawPlot());

    // Export / Import / Reset (multi-chapter aware)
    document.getElementById("exportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "gaoshu-all-chapters-progress.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("已导出全书复习进度");
    });
    document.getElementById("importBtn").addEventListener("click", () => document.getElementById("importFileInput").click());
    document.getElementById("importFileInput").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && parsed.chapters && typeof parsed.chapters === "object") {
            store = { ...defaultStore(), ...parsed, migratedV2: true };
            saveStore();
            if (CHAPTER_MAP[store.activeChapterId]?.questions?.length) {
              switchChapter(store.activeChapterId);
            } else {
              updateSidebarStats();
              renderPractice();
            }
            showToast("已恢复全书复习进度！");
          } else if (parsed && typeof parsed.progress === "object") {
            // Legacy Ch1-only backup file
            store.chapters[1] = {
              progress: parsed.progress,
              streak: parsed.streak || 0,
              lastQId: parsed.lastQId || 1
            };
            saveStore();
            updateSidebarStats();
            renderPractice();
            showToast("已导入第一章历史复习进度！");
          } else {
            showToast("文件格式无效");
          }
        } catch {
          showToast("文件格式无效");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });
    document.getElementById("resetBtn").addEventListener("click", () => {
      if (!confirm(`确定清空「${activeChapter.title}」的刷题记录、错题本、收藏和笔记吗？（其他章节不受影响）`)) return;
      store.chapters[activeChapterId] = defaultChapterState(QUESTIONS[0]?.id || 1);
      saveStore();
      ui.tempChoice = null; ui.solOpen = false; ui.hintOpen = false; ui.knowOpen = false;
      ui.currentId = QUESTIONS[0]?.id || 1;
      updateSidebarStats();
      renderPractice();
      showToast(`已重置第${activeChapter.cn}章进度`);
    });

    // Glossary modal (clickable accordion cards; auto-expand when searching)
    const gModal = document.getElementById("glossaryModal");
    const gSearch = document.getElementById("glossarySearch");
    const gList = document.getElementById("glossaryList");
    function renderGlossary(qText = "") {
      const cards = window.KNOWLEDGE_CARDS || [];
      const kw = qText.trim().toLowerCase();
      const matched = kw
        ? cards.filter((c) => `${c.title} ${c.summary} ${(c.keywords || []).join(" ")} ${c.html}`.toLowerCase().includes(kw))
        : cards;
      if (!matched.length) {
        gList.innerHTML = `<div class="muted" style="text-align:center;padding:28px">没找到相关词条，试试搜「真数」「分母」「arcsin」「洛必达」「间断点」</div>`;
        return;
      }
      gList.innerHTML = matched.map((kc, idx) => {
        const shouldOpen = kw ? true : idx === 0;
        return `
          <div class="glossary-item ${shouldOpen ? "open" : ""}">
            <button type="button" class="glossary-item-head">
              <div>
                <div class="glossary-item-title">${fmtRich(kc.title)}</div>
                <div class="glossary-item-summary">${fmtRich(kc.summary || "")}</div>
              </div>
              <span class="glossary-chevron">▾</span>
            </button>
            <div class="glossary-item-body">${fmtRich(kc.html)}</div>
          </div>`;
      }).join("");
      gList.querySelectorAll(".glossary-item-head").forEach((btn) => {
        btn.addEventListener("click", () => {
          btn.parentElement.classList.toggle("open");
        });
      });
      renderMath(gList);
    }
    document.getElementById("glossaryBtn")?.addEventListener("click", () => {
      gModal.hidden = false;
      renderGlossary(gSearch.value);
      gSearch.focus();
    });
    gSearch?.addEventListener("input", (e) => renderGlossary(e.target.value));
    document.getElementById("closeGlossaryModal")?.addEventListener("click", () => { gModal.hidden = true; });
    gModal?.addEventListener("click", (e) => { if (e.target === gModal) gModal.hidden = true; });

    // Shortcut modal
    const modal = document.getElementById("shortcutModal");
    document.getElementById("shortcutHelpBtn").addEventListener("click", () => { modal.hidden = false; });
    document.getElementById("closeShortcutModal").addEventListener("click", () => { modal.hidden = true; });
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      const tag = (e.target?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || e.target?.isContentEditable) return;
      if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === "t") {
        e.preventDefault();
        toggleTheme();
        return;
      }
      if (ui.tab !== "practice" || ui.viewMode !== "focus") return;
      const list = getFilteredQuestions();
      const idx = list.findIndex((q) => q.id === ui.currentId);
      if (idx < 0) return;
      const q = list[idx];

      if (e.key === "ArrowLeft" && idx > 0) {
        e.preventDefault(); goToQuestion(list[idx - 1].id);
      } else if (e.key === "ArrowRight" && idx < list.length - 1) {
        e.preventDefault(); goToQuestion(list[idx + 1].id);
      } else if (e.key.toLowerCase() === "k") {
        ui.knowOpen = !ui.knowOpen;
        if (ui.knowOpen) { ui.hintOpen = false; ui.solOpen = false; }
        renderPractice();
      } else if (e.key.toLowerCase() === "h") {
        ui.hintOpen = !ui.hintOpen;
        if (ui.hintOpen) { ui.knowOpen = false; ui.solOpen = false; }
        renderPractice();
      } else if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        ui.solOpen = !ui.solOpen;
        if (ui.solOpen) { ui.knowOpen = false; ui.hintOpen = false; }
        renderPractice();
      } else if (e.key.toLowerCase() === "s") {
        toggleStar(q.id);
      } else if (e.key.toLowerCase() === "m") {
        const rec = getRec(q.id);
        setStatus(q.id, rec.status === "mastered" ? null : "mastered");
      } else if (q.kind === "mcq" && ["a", "b", "c", "d"].includes(e.key.toLowerCase())) {
        handleMcqAnswer(q, e.key.toUpperCase());
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
