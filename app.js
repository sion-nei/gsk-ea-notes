(() => {
  const notesContainer = document.getElementById("notesContainer");
  const chapterNav = document.getElementById("chapterNav");
  const panelContent = document.getElementById("panelContent");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTopic = document.getElementById("modalTopic");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  const memorizeToggle = document.getElementById("memorizeToggle");

  const allEntries = [];
  let activeIndex = -1;

  const isPopupViewport = () => window.matchMedia("(max-width: 959px)").matches;

  function renderNotes() {
    // Legend banner
    const legend = document.createElement("div");
    legend.className = "legend-banner";
    legend.innerHTML = `
      <span>💡 <strong>灰色框</strong> ＝ 要背重點</span>
      <span>👆 點擊任何英文句子／表格列，查看<strong>中文書面語直譯、解釋及講義頁碼</strong></span>
    `;
    notesContainer.appendChild(legend);

    window.GSK_DATA.forEach((chapter) => {
      // Top nav pill
      const pill = document.createElement("a");
      pill.className = "nav-pill";
      pill.href = `#${chapter.id}`;
      pill.textContent = chapter.shortTitle;
      chapterNav.appendChild(pill);

      const section = document.createElement("section");
      section.className = "chapter";
      section.id = chapter.id;

      const h1 = document.createElement("h1");
      h1.className = "chapter-title";
      h1.textContent = chapter.title;
      section.appendChild(h1);

      chapter.topics.forEach((topic) => {
        const card = document.createElement("article");
        card.className = "topic-card";

        const hasMemorizeBlock = topic.blocks.some(
          (b) => b.type === "callout" || b.memorize
        );
        if (!hasMemorizeBlock) {
          card.classList.add("non-memorize");
        }

        const h2 = document.createElement("h2");
        h2.className = "topic-heading";
        h2.innerHTML = `${topic.title}${
          topic.zhTitle ? ` <span class="topic-zh">(${topic.zhTitle})</span>` : ""
        }`;
        card.appendChild(h2);

        topic.blocks.forEach((block) => {
          if (block.type === "subheading") {
            const h3 = document.createElement("h3");
            h3.className = "subtopic-heading";
            h3.textContent = block.text;
            card.appendChild(h3);
          } else if (block.type === "label") {
            const lbl = document.createElement("div");
            lbl.className = "subtopic-label non-memorize";
            lbl.textContent = block.text;
            card.appendChild(lbl);
          } else if (block.type === "image") {
            const wrap = document.createElement("figure");
            wrap.className = "diagram-wrap";
            wrap.innerHTML = `
              <img src="${block.src}" alt="${block.alt}" loading="lazy" />
              ${block.caption ? `<figcaption class="diagram-caption">${block.caption}</figcaption>` : ""}
            `;
            card.appendChild(wrap);
          } else if (block.type === "callout" || block.type === "list" || block.type === "ordered") {
            const isCallout = block.type === "callout";
            const container = isCallout ? document.createElement("div") : document.createDocumentFragment();

            if (isCallout) {
              container.className = "memorize-box";
              const badge = document.createElement("div");
              badge.className = "memorize-badge";
              badge.textContent = "💡 要背重點";
              container.appendChild(badge);
            }

            const ul = document.createElement("ul");
            ul.className = `sentence-list${block.type === "ordered" ? " ordered" : ""}`;
            if (!isCallout) {
              ul.classList.add("non-memorize");
            }

            block.items.forEach((item, idx) => {
              const entryIndex = allEntries.length;
              const li = document.createElement("li");
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "sentence-btn";
              btn.dataset.index = String(entryIndex);

              const marker =
                block.type === "ordered"
                  ? `${idx + 1}.`
                  : "•";

              btn.innerHTML = `
                <span class="sentence-bullet">${marker}</span>
                <span class="sentence-text">${item.en}</span>
              `;
              btn.addEventListener("click", () => selectEntry(entryIndex, true));
              li.appendChild(btn);
              ul.appendChild(li);

              allEntries.push({
                chapter: chapter.title,
                topic: topic.title,
                memorize: isCallout,
                en: item.en,
                zh: item.zh,
                explain: item.explain,
                ref: item.ref,
                el: btn
              });
            });

            container.appendChild(ul);
            card.appendChild(container);
          } else if (block.type === "table") {
            const wrap = document.createElement("div");
            wrap.className = "table-wrap";
            if (!block.memorize) {
              wrap.classList.add("non-memorize");
            }

            if (block.memorize) {
              const badge = document.createElement("div");
              badge.className = "memorize-badge";
              badge.style.padding = "8px 12px 0";
              badge.textContent = "💡 Remember all the terms（點擊每一列查看解釋）";
              wrap.appendChild(badge);
            }

            const table = document.createElement("table");
            table.className = "notes-table";

            const thead = document.createElement("thead");
            const headRow = document.createElement("tr");
            block.headers.forEach((h) => {
              const th = document.createElement("th");
              th.textContent = h;
              headRow.appendChild(th);
            });
            thead.appendChild(headRow);
            table.appendChild(thead);

            const tbody = document.createElement("tbody");
            block.rows.forEach((row) => {
              const entryIndex = allEntries.length;
              const tr = document.createElement("tr");
              tr.dataset.index = String(entryIndex);
              tr.tabIndex = 0;
              row.cells.forEach((cell) => {
                const td = document.createElement("td");
                td.innerHTML = cell;
                tr.appendChild(td);
              });
              tr.addEventListener("click", () => selectEntry(entryIndex, true));
              tr.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectEntry(entryIndex, true);
                }
              });
              tbody.appendChild(tr);

              allEntries.push({
                chapter: chapter.title,
                topic: topic.title,
                memorize: Boolean(block.memorize),
                en: row.en,
                zh: row.zh,
                explain: row.explain,
                ref: row.ref,
                el: tr
              });
            });

            table.appendChild(tbody);
            wrap.appendChild(table);
            card.appendChild(wrap);
          }
        });

        section.appendChild(card);
      });

      notesContainer.appendChild(section);
    });
  }

  function buildDetailHTML(entry, index) {
    const visibleIndices = getVisibleIndices();
    const pos = visibleIndices.indexOf(index);
    const prevIdx = pos > 0 ? visibleIndices[pos - 1] : -1;
    const nextIdx = pos >= 0 && pos < visibleIndices.length - 1 ? visibleIndices[pos + 1] : -1;

    return `
      <div class="detail-meta">
        <span class="chip">${entry.chapter}</span>
        <span class="chip">${entry.topic}</span>
        ${entry.memorize ? `<span class="chip memorize">💡 要背重點</span>` : ""}
      </div>
      <div class="detail-en">${entry.en}</div>
      <div class="detail-block">
        <div class="detail-label">中文書面語直譯</div>
        <p class="detail-zh">${entry.zh}</p>
      </div>
      <div class="detail-block">
        <div class="detail-label">簡明解釋</div>
        <p class="detail-explain">${entry.explain}</p>
      </div>
      <div class="detail-ref">
        <span>📄</span>
        <span><strong>講義出處：</strong>${entry.ref}</span>
      </div>
      <div class="detail-nav">
        <button class="nav-step-btn" type="button" data-goto="${prevIdx}" ${prevIdx < 0 ? "disabled" : ""}>← 上一句</button>
        <button class="nav-step-btn" type="button" data-goto="${nextIdx}" ${nextIdx < 0 ? "disabled" : ""}>下一句 →</button>
      </div>
    `;
  }

  function getVisibleIndices() {
    const onlyMem = document.body.classList.contains("only-memorize");
    return allEntries
      .map((e, i) => ({ e, i }))
      .filter(({ e }) => !onlyMem || e.memorize)
      .map(({ i }) => i);
  }

  function bindNavButtons(container) {
    container.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.goto);
        if (target >= 0) {
          selectEntry(target, isPopupViewport());
          allEntries[target].el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
  }

  function selectEntry(index, openPopupIfMobile) {
    if (activeIndex >= 0 && allEntries[activeIndex]) {
      allEntries[activeIndex].el.classList.remove("is-active");
    }
    activeIndex = index;
    const entry = allEntries[index];
    if (!entry) return;
    entry.el.classList.add("is-active");

    const html = buildDetailHTML(entry, index);
    panelContent.innerHTML = html;
    bindNavButtons(panelContent);

    if (openPopupIfMobile && isPopupViewport()) {
      modalTopic.textContent = `${entry.chapter} · ${entry.topic}`;
      modalBody.innerHTML = html;
      bindNavButtons(modalBody);
      modalBackdrop.hidden = false;
      document.body.style.overflow = "hidden";
    }
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.hidden) {
      closeModal();
      return;
    }
    if (activeIndex < 0) return;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      const vis = getVisibleIndices();
      const pos = vis.indexOf(activeIndex);
      if (pos >= 0 && pos < vis.length - 1) {
        e.preventDefault();
        const next = vis[pos + 1];
        selectEntry(next, !modalBackdrop.hidden);
        allEntries[next].el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      const vis = getVisibleIndices();
      const pos = vis.indexOf(activeIndex);
      if (pos > 0) {
        e.preventDefault();
        const prev = vis[pos - 1];
        selectEntry(prev, !modalBackdrop.hidden);
        allEntries[prev].el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  });

  memorizeToggle.addEventListener("click", () => {
    const nextState = memorizeToggle.getAttribute("aria-pressed") !== "true";
    memorizeToggle.setAttribute("aria-pressed", String(nextState));
    document.body.classList.toggle("only-memorize", nextState);
  });

  window.addEventListener("resize", () => {
    if (!isPopupViewport() && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  renderNotes();
  // Pre-select first item on desktop so right panel immediately shows an example
  if (allEntries.length > 0 && !isPopupViewport()) {
    selectEntry(0, false);
  }
})();
