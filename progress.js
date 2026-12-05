(() => {
  const API_ROOT = "https://gemini-proxy.scrrhdvp7v.workers.dev/api/progress";
  const STORAGE_KEY = "decsi.learningProgress";
  const PAGE_STORAGE_KEY = "decsi.learningPageProgress";
  const QUIZ_ANSWERS_KEY = "decsi.quizAnswers";
  const token = () => sessionStorage.getItem("decsi.sessionToken");

  function readLocal() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return saved && typeof saved === "object" ? saved : {};
    } catch {
      return {};
    }
  }

  function key(trackId, topicId) {
    return `${trackId}:${topicId}`;
  }

  function saveLocal(progress) {
    const entries = readLocal();
    entries[key(progress.trackId, progress.topicId)] = progress;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }

  function readLocalPages() {
    try {
      const saved = JSON.parse(localStorage.getItem(PAGE_STORAGE_KEY) || "{}");
      return saved && typeof saved === "object" ? saved : {};
    } catch {
      return {};
    }
  }

  function pageKey(trackId, topicId, pageId) {
    return `${trackId}:${topicId}:${pageId}`;
  }

  function saveLocalPage(page) {
    const pages = readLocalPages();
    const recordKey = pageKey(page.trackId, page.topicId, page.pageId);
    const existing = pages[recordKey];
    pages[recordKey] = {
      ...existing,
      ...page,
      completed: Boolean(existing?.completed || page.completed),
    };
    localStorage.setItem(PAGE_STORAGE_KEY, JSON.stringify(pages));
  }

  async function getAll(topicsByTrack) {
    const entries = readLocal();
    const topicsByKey = new Map(Object.values(entries).map((record) => [
      key(record.trackId, record.topicId),
      record,
    ]));
    for (const [trackId, topics] of Object.entries(topicsByTrack || {})) {
      for (const topic of topics) {
        const topicKey = key(trackId, topic.id);
        const oldCompletionKey = `decsi-learning:${trackId}:${topic.id}:concluido`;
        if (localStorage.getItem(oldCompletionKey) === "true" && topicsByKey.get(topicKey)?.status !== "completed") {
          topicsByKey.set(topicKey, {
            ...topicsByKey.get(topicKey),
            trackId,
            topicId: topic.id,
            status: "completed",
            lastAccessedAt: topicsByKey.get(topicKey)?.lastAccessedAt || "1970-01-01T00:00:00.000Z",
            completedAt: topicsByKey.get(topicKey)?.completedAt || "",
          });
        }
      }
    }

    const pagesByKey = new Map(Object.values(readLocalPages()).map((page) => [
      pageKey(page.trackId, page.topicId, page.pageId),
      page,
    ]));
    const sessionToken = token();
    if (sessionToken) {
      try {
        const response = await fetch(API_ROOT, {
          headers: { Authorization: `Bearer ${sessionToken}` },
          cache: "no-store",
        });
        if (response.ok) {
          const result = await response.json();
          for (const record of Array.isArray(result.progress) ? result.progress : []) {
            const recordKey = key(record.trackId, record.topicId);
            const local = topicsByKey.get(recordKey);
            topicsByKey.set(recordKey, local?.status === "completed" && record.status !== "completed"
              ? local
              : record);
          }
          for (const page of Array.isArray(result.pages) ? result.pages : []) {
            const recordKey = pageKey(page.trackId, page.topicId, page.pageId);
            const local = pagesByKey.get(recordKey);
            const completed = Boolean(local?.completed || page.completed);
            if (!local || Date.parse(page.lastAccessedAt || "") > Date.parse(local.lastAccessedAt || "")) {
              pagesByKey.set(recordKey, { ...page, completed });
            } else if (completed && !local.completed) {
              pagesByKey.set(recordKey, { ...local, completed: true });
            }
          }
        }
      } catch {
        // Keep a usable local fallback if the service is temporarily unavailable.
      }
    }
    return { topics: [...topicsByKey.values()], pages: [...pagesByKey.values()] };
  }

  function calculateTrack(trackId, topics, progressState) {
    const progressByTopic = new Map((progressState.topics || []).map((record) => [
      `${record.trackId}:${record.topicId}`,
      record,
    ]));
    const pagesByTopic = new Map();
    for (const page of progressState.pages || []) {
      if (page.trackId !== trackId) continue;
      const topicKey = `${page.trackId}:${page.topicId}`;
      if (!pagesByTopic.has(topicKey)) pagesByTopic.set(topicKey, new Set());
      pagesByTopic.get(topicKey).add(page.pageId);
    }

    let completedPages = 0;
    let totalPages = 0;
    const items = topics.map((topic) => {
      const pageIds = Array.isArray(topic.pages) && topic.pages.length
        ? topic.pages.map((page) => page.id || topic.id)
        : [topic.id];
      const topicProgress = progressByTopic.get(`${trackId}:${topic.id}`);
      const visited = pagesByTopic.get(`${trackId}:${topic.id}`) || new Set();
      const visitedPages = topicProgress?.status === "completed"
        ? pageIds.length
        : pageIds.filter((pageId) => visited.has(pageId)).length;
      const displayVisitedPages = visitedPages === 0 && topicProgress?.status === "in_progress"
        ? 1
        : visitedPages;
      const countedPages = Math.min(pageIds.length, displayVisitedPages);
      const percent = pageIds.length ? Math.round((countedPages / pageIds.length) * 100) : 0;
      completedPages += countedPages;
      totalPages += pageIds.length;
      return {
        topicId: topic.id,
        completedPages: countedPages,
        totalPages: pageIds.length,
        percent,
        status: topicProgress?.status || "not_started",
      };
    });

    return {
      completedPages,
      totalPages,
      percent: totalPages ? Math.round((completedPages / totalPages) * 100) : 0,
      items,
    };
  }

  async function mark(trackId, topicId, pageId, status, options = {}) {
    const existing = readLocal()[key(trackId, topicId)];
    const progress = {
      trackId,
      topicId,
      status: existing?.status === "completed" ? "completed" : status,
      lastAccessedAt: new Date().toISOString(),
      completedAt: status === "completed" ? new Date().toISOString() : (existing?.completedAt || null),
    };
    saveLocal(progress);
    const accessedAt = new Date().toISOString();
    const pageCompleted = Boolean(options.pageCompleted) || status === "completed";
    saveLocalPage({ trackId, topicId, pageId, lastAccessedAt: accessedAt, completed: pageCompleted });
    if (status === "completed") {
      localStorage.setItem(`decsi-learning:${trackId}:${topicId}:concluido`, "true");
    }

    const sessionToken = token();
    if (!sessionToken) return;
    try {
      await fetch(API_ROOT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionToken}`,
        },
        body: JSON.stringify({ trackId, topicId, pageId, status }),
      });
    } catch {
      // The local copy remains available if the service is temporarily unavailable.
    }
  }

  function markPageCompleted(trackId, topicId, pageId) {
    return mark(trackId, topicId, pageId, "in_progress", { pageCompleted: true });
  }

  function isPageCompleted(trackId, topicId, pageId) {
    const topicRecord = readLocal()[key(trackId, topicId)];
    if (topicRecord?.status === "completed") return true;
    if (localStorage.getItem(`decsi-learning:${trackId}:${topicId}:concluido`) === "true") return true;
    const pageRecord = readLocalPages()[pageKey(trackId, topicId, pageId)];
    return Boolean(pageRecord?.completed);
  }

  function getQuizAnswers(trackId, topicId, pageId) {
    try {
      const all = JSON.parse(localStorage.getItem(QUIZ_ANSWERS_KEY) || "{}");
      const saved = all?.[pageKey(trackId, topicId, pageId)];
      return saved && typeof saved === "object" ? saved : {};
    } catch {
      return {};
    }
  }

  function saveQuizAnswer(trackId, topicId, pageId, quizIndex, optionValue) {
    try {
      const all = JSON.parse(localStorage.getItem(QUIZ_ANSWERS_KEY) || "{}");
      const pk = pageKey(trackId, topicId, pageId);
      const current = all[pk] && typeof all[pk] === "object" ? all[pk] : {};
      current[String(quizIndex)] = String(optionValue);
      all[pk] = current;
      localStorage.setItem(QUIZ_ANSWERS_KEY, JSON.stringify(all));
    } catch {
      // Ignore storage errors if localStorage is unavailable or full.
    }
  }

  window.decsiProgress = {
    getAll,
    mark,
    markPageCompleted,
    isPageCompleted,
    getQuizAnswers,
    saveQuizAnswer,
    calculateTrack,
  };
})();
