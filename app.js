(() => {
  const notesContainer = document.getElementById("notesContainer");
  const panelContent = document.getElementById("panelContent");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTopic = document.getElementById("modalTopic");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  const allEntries = [];
  let activeIndex = -1;

  const isPopupViewport = () => window.matchMedia("(max-width: 959px)").matches;

  function renderNotes() {
    window.GSK_DATA.forEach((chapter) => {
      const section = document.createElement("section");
      section.className = "chapter";

      const h1 = document.createElement("h1");
      h1.className = "chapter-title";
      h1.textContent = chapter.title;
      section.appendChild(h1);

      chapter.topics.forEach((topic) => {
        const blockWrap = document.createElement("article");
        blockWrap.className = "topic-block";

        const h2 = document.createElement("h2");
        h2.className = "topic-heading";
        h2.innerHTML = `${topic.title}${
          topic.zhTitle ? ` <span class="topic-zh">(${topic.zhTitle})</span>` : ""
        }`;
        blockWrap.appendChild(h2);

        topic.blocks.forEach((block) => {
          if (block.type === "subheading") {
            const h3 = document.createElement("h3");
            h3.className = "subtopic-heading";
            h3.textContent = block.text;
            blockWrap.appendChild(h3);
          } else if (block.type === "label") {
            const lbl = document.createElement("div");
            lbl.className = "subtopic-label";
            lbl.textContent = block.text;
            blockWrap.appendChild(lbl);
          } else if (block.type === "image") {
            const wrap = document.createElement("figure");
            wrap.className = "diagram-wrap";
            wrap.innerHTML = `<img src="${block.src}" alt="${block.alt}" loading="lazy" />`;
            blockWrap.appendChild(wrap);
          } else if (block.type === "callout" || block.type === "list" || block.type === "ordered") {
            const isCallout = block.type === "callout";
            const ul = document.createElement("ul");
            ul.className = "sentence-list";

            block.items.forEach((item, idx) => {
              const entryIndex = allEntries.length;
              const li = document.createElement("li");
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "sentence-btn";
              btn.dataset.index = String(entryIndex);

              const showBullet = !(isCallout && block.items.length === 1);
              const marker = block.type === "ordered" ? `${idx + 1}.` : "•";

              btn.innerHTML = showBullet
                ? `<span class="sentence-bullet">${marker}</span><span class="sentence-text">${item.en}</span>`
                : `<span class="sentence-text">${item.en}</span>`;

              btn.addEventListener("click", () => selectEntry(entryIndex, true));
              li.appendChild(btn);
              ul.appendChild(li);

              allEntries.push({
                chapter: chapter.title,
                topic: topic.title,
                en: item.en,
                zh: item.zh,
                explain: item.explain,
                ref: item.ref,
                el: btn
              });
            });

            if (isCallout) {
              const box = document.createElement("div");
              box.className = "memorize-box";
              const icon = document.createElement("span");
              icon.className = "memorize-icon";
              icon.textContent = "💡";
              const inner = document.createElement("div");
              inner.className = "memorize-content";
              inner.appendChild(ul);
              box.appendChild(icon);
              box.appendChild(inner);
              blockWrap.appendChild(box);
            } else {
              blockWrap.appendChild(ul);
            }
          } else if (block.type === "table") {
            const wrap = document.createElement("div");
            wrap.className = `table-wrap${block.memorize ? " is-memorize" : ""}`;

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
                en: row.en,
                zh: row.zh,
                explain: row.explain,
                ref: row.ref,
                el: tr
              });
            });

            table.appendChild(tbody);
            wrap.appendChild(table);
            blockWrap.appendChild(wrap);
          }
        });

        section.appendChild(blockWrap);
      });

      notesContainer.appendChild(section);
    });
  }

  function buildDetailHTML(entry, index, includePath) {
    const prevIdx = index > 0 ? index - 1 : -1;
    const nextIdx = index < allEntries.length - 1 ? index + 1 : -1;

    return `
      ${includePath ? `<div class="detail-path">${entry.chapter} · ${entry.topic}</div>` : ""}
      <div class="detail-en">${entry.en}</div>
      <div class="detail-block">
        <div class="detail-label">中文書面語直譯</div>
        <p class="detail-zh">${entry.zh}</p>
      </div>
      <div class="detail-block">
        <div class="detail-label">解釋</div>
        <p class="detail-explain">${entry.explain}</p>
      </div>
      <div class="detail-ref">出處：${entry.ref}</div>
      <div class="detail-nav">
        <button class="nav-step-btn" type="button" data-goto="${prevIdx}" ${prevIdx < 0 ? "disabled" : ""}>← 上一句</button>
        <button class="nav-step-btn" type="button" data-goto="${nextIdx}" ${nextIdx < 0 ? "disabled" : ""}>下一句 →</button>
      </div>
    `;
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

    panelContent.innerHTML = buildDetailHTML(entry, index, true);
    bindNavButtons(panelContent);

    if (openPopupIfMobile && isPopupViewport()) {
      modalTopic.textContent = `${entry.chapter} · ${entry.topic}`;
      modalBody.innerHTML = buildDetailHTML(entry, index, false);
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
    if ((e.key === "ArrowDown" || e.key === "ArrowRight") && activeIndex < allEntries.length - 1) {
      e.preventDefault();
      selectEntry(activeIndex + 1, !modalBackdrop.hidden);
      allEntries[activeIndex].el.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if ((e.key === "ArrowUp" || e.key === "ArrowLeft") && activeIndex > 0) {
      e.preventDefault();
      selectEntry(activeIndex - 1, !modalBackdrop.hidden);
      allEntries[activeIndex].el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  window.addEventListener("resize", () => {
    if (!isPopupViewport() && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  renderNotes();
  if (allEntries.length > 0 && !isPopupViewport()) {
    selectEntry(0, false);
  }
})();
