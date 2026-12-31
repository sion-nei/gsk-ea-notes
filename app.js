(() => {
  const notesContainer = document.getElementById("notesContainer");
  const panelContent = document.getElementById("panelContent");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTopic = document.getElementById("modalTopic");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  const allEntries = [];
  let lockedScrollY = 0;

  const isPopupViewport = () => window.matchMedia("(max-width: 959px)").matches;

  function renderBlock(block, chapter, topic, subtopicName) {
    if (block.type === "label") {
      const lbl = document.createElement("div");
      lbl.className = "subtopic-label";
      lbl.textContent = block.text;
      return lbl;
    }

    if (block.type === "image") {
      const wrap = document.createElement("figure");
      wrap.className = "diagram-wrap";
      wrap.innerHTML = `<img src="${block.src}" alt="${block.alt}" />`;
      return wrap;
    }

    if (block.type === "callout" || block.type === "list" || block.type === "ordered") {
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
          topic: subtopicName ? `${topic.title} › ${subtopicName}` : topic.title,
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
        return box;
      }
      return ul;
    }

    if (block.type === "table") {
      const wrap = document.createElement("div");
      wrap.className = "table-wrap";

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
          topic: subtopicName ? `${topic.title} › ${subtopicName}` : topic.title,
          en: row.en,
          zh: row.zh,
          explain: row.explain,
          ref: row.ref,
          el: tr
        });
      });

      table.appendChild(tbody);
      wrap.appendChild(table);
      return wrap;
    }

    return null;
  }

  function renderNotes() {
    window.GSK_DATA.forEach((chapter) => {
      const section = document.createElement("section");
      section.className = "chapter";

      const h1 = document.createElement("h1");
      h1.className = "chapter-title";
      h1.textContent = chapter.title;
      section.appendChild(h1);

      chapter.topics.forEach((topic) => {
        const topicEl = document.createElement("article");
        topicEl.className = "topic-block";

        const h2 = document.createElement("h2");
        h2.className = "topic-heading";
        h2.innerHTML = `${topic.title}${
          topic.zhTitle ? `<span class="topic-zh">(${topic.zhTitle})</span>` : ""
        }`;
        topicEl.appendChild(h2);

        // Group blocks cleanly under subheadings when present (e.g. Tonnage Measurements)
        let currentSubgroup = null;
        let currentSubName = null;

        topic.blocks.forEach((block) => {
          if (block.type === "subheading") {
            currentSubgroup = document.createElement("div");
            currentSubgroup.className = "subtopic-group";
            currentSubName = block.text;
            const h3 = document.createElement("h3");
            h3.className = "subtopic-heading";
            h3.textContent = block.text;
            currentSubgroup.appendChild(h3);
            topicEl.appendChild(currentSubgroup);
            return;
          }

          const node = renderBlock(block, chapter, topic, currentSubName);
          if (!node) return;
          if (currentSubgroup) {
            currentSubgroup.appendChild(node);
          } else {
            topicEl.appendChild(node);
          }
        });

        section.appendChild(topicEl);
      });

      notesContainer.appendChild(section);
    });
  }

  function buildDetailHTML(entry, includePath) {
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
    `;
  }

  function selectEntry(index, openPopupIfMobile) {
    const entry = allEntries[index];
    if (!entry) return;

    panelContent.innerHTML = buildDetailHTML(entry, true);

    if (openPopupIfMobile && isPopupViewport()) {
      modalTopic.textContent = `${entry.chapter} · ${entry.topic}`;
      modalBody.innerHTML = buildDetailHTML(entry, false);
      if (modalBackdrop.hidden) {
        lockedScrollY = window.scrollY;
        document.documentElement.classList.add("modal-open");
        document.body.classList.add("modal-open");
        document.body.style.top = `-${lockedScrollY}px`;
      }
      modalBackdrop.hidden = false;
    }
  }

  function closeModal() {
    if (modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.documentElement.classList.remove("modal-open");
    document.body.classList.remove("modal-open");
    document.body.style.top = "";
    window.scrollTo(0, lockedScrollY);
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  modalBackdrop.addEventListener(
    "touchmove",
    (e) => {
      if (!modalBody.contains(e.target)) {
        e.preventDefault();
      }
    },
    { passive: false }
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  window.addEventListener("resize", () => {
    if (!isPopupViewport() && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  renderNotes();
})();
