(() => {
  const SVG_NS = "http://www.w3.org/2000/svg";

  function makeSvg(className, pathMarkup, size = 16) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    if (className) svg.setAttribute("class", className);
    svg.innerHTML = pathMarkup;
    return svg;
  }

  function getPageMap(progressState, trackId, topicId) {
    const map = new Map();
    for (const page of progressState?.pages || []) {
      if (page.trackId === trackId && page.topicId === topicId && page.pageId) {
        map.set(page.pageId, page);
      }
    }
    return map;
  }

  function buildSubtopicUrl(trackId, topicId, pageId) {
    const params = new URLSearchParams({ trilha: trackId, id: topicId });
    if (pageId) params.set("pagina", pageId);
    return `topico.html?${params.toString()}`;
  }

  function createSubtopicsList({ trackId, topic, progressState, topicProgress, listId }) {
    const pages = Array.isArray(topic?.pages) ? topic.pages : [];
    const pageMap = getPageMap(progressState, trackId, topic.id);
    const isTopicDone = topicProgress?.status === "completed";

    const list = document.createElement("ol");
    list.className = "subtopics-list";
    list.id = listId;
    list.hidden = true;

    pages.forEach((page, index) => {
      const pageId = page.id || topic.id;
      const pageRecord = pageMap.get(pageId);
      const isDone = isTopicDone || Boolean(pageRecord?.completed);
      const isVisited = isDone || Boolean(pageRecord);
      const prevPageId = index > 0 ? (pages[index - 1].id || topic.id) : null;
      const prevDone = index === 0 ? true : (isTopicDone || Boolean(pageMap.get(prevPageId)?.completed));
      const isUnlocked = index === 0 || isDone || prevDone;

      const item = document.createElement("li");
      const container = document.createElement(isUnlocked ? "a" : "div");
      container.className = isUnlocked ? "subtopic-link" : "subtopic-link is-locked";

      if (isUnlocked) {
        container.href = buildSubtopicUrl(trackId, topic.id, pageId);
      } else {
        container.setAttribute("aria-disabled", "true");
        container.title = "Conclua as atividades do subtópico anterior para liberar";
      }

      const idx = document.createElement("span");
      idx.className = "subtopic-index";
      idx.textContent = `${index + 1}.`;

      const main = document.createElement("span");
      main.className = "subtopic-main";

      const title = document.createElement("span");
      title.className = "subtopic-title";
      title.textContent = page.title || pageId;
      main.append(title);

      if (!isUnlocked) {
        const lockNote = document.createElement("span");
        lockNote.className = "subtopic-lock-note";
        lockNote.textContent = "Conclua as atividades do subtópico anterior para liberar";
        main.append(lockNote);
      } else if (page.summary) {
        const desc = document.createElement("span");
        desc.className = "subtopic-summary";
        desc.textContent = page.summary;
        main.append(desc);
      }

      container.append(idx, main);

      if (isUnlocked) {
        if (isDone) {
          const badge = document.createElement("span");
          badge.className = "subtopic-badge";
          badge.textContent = "Concluído";
          container.append(badge);
        } else if (isVisited) {
          const badge = document.createElement("span");
          badge.className = "subtopic-badge is-visited";
          badge.textContent = "Em andamento";
          container.append(badge);
        }

        const arrow = document.createElement("span");
        arrow.className = "subtopic-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "→";
        container.append(arrow);
      } else {
        const lock = document.createElement("span");
        lock.className = "subtopic-lock";
        lock.setAttribute("aria-hidden", "true");
        lock.append(makeSvg(
          "",
          '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
          14
        ));
        container.append(lock);
      }

      item.append(container);
      list.append(item);
    });

    return list;
  }

  function enhanceTopicItem({ listItem, trackId, topic, progressState, topicProgress, index }) {
    const pages = Array.isArray(topic?.pages) ? topic.pages : [];
    if (!listItem || !pages.length) return;

    const titleLink = listItem.querySelector(":scope > a");
    if (!titleLink) return;

    const safeId = String(topic.id || index || "item").replace(/[^a-zA-Z0-9_-]/g, "-");
    const listId = `subtopics-${safeId}-${index ?? 0}`;

    const head = document.createElement("span");
    head.className = "topic-head";
    titleLink.replaceWith(head);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "subtopics-toggle";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", listId);
    button.setAttribute("aria-label", `Mostrar subtópicos de ${topic.title || topic.id}`);
    button.title = "Mostrar subtópicos";
    button.append(makeSvg("subtopics-chevron", '<path d="m6 9 6 6 6-6"/>', 16));

    head.append(titleLink, button);

    const subtopicsList = createSubtopicsList({
      trackId,
      topic,
      progressState,
      topicProgress,
      listId,
    });

    button.addEventListener("click", () => {
      const nextOpen = subtopicsList.hidden;
      subtopicsList.hidden = !nextOpen;
      button.setAttribute("aria-expanded", String(nextOpen));
      button.setAttribute(
        "aria-label",
        `${nextOpen ? "Ocultar" : "Mostrar"} subtópicos de ${topic.title || topic.id}`
      );
      button.title = nextOpen ? "Ocultar subtópicos" : "Mostrar subtópicos";
    });

    listItem.append(subtopicsList);
  }

  window.decsiTrackTopics = { enhanceTopicItem };
})();
