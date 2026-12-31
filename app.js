(() => {
  const notesContainer = document.getElementById("notesContainer");
  const detailPanel = document.getElementById("detailPanel");
  const panelContent = document.getElementById("panelContent");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTopic = document.getElementById("modalTopic");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  let lockedScrollY = 0;
  const isPopupViewport = () => window.matchMedia("(max-width: 959px)").matches;

  function makeClickable(el, group) {
    el.classList.add("clickable-group");
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.addEventListener("click", () => openGroup(group));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openGroup(group);
      }
    });
  }

  function renderBlock(block, chapter, topic, subtopicName, currentLabel) {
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

    const titleParts = [topic.title];
    if (subtopicName) titleParts.push(subtopicName);
    if (currentLabel) titleParts.push(currentLabel);
    const fullTopic = titleParts.join(" › ");
    const shortTitle = subtopicName || topic.title;

    if (block.type === "callout" || block.type === "list" || block.type === "ordered") {
      const isCallout = block.type === "callout";
      const ul = document.createElement("ul");
      ul.className = "sentence-list";

      block.items.forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = "sentence-item";

        const showBullet = !(isCallout && block.items.length === 1);
        const marker = block.type === "ordered" ? `${idx + 1}.` : "•";

        li.innerHTML = showBullet
          ? `<span class="sentence-bullet">${marker}</span><span class="sentence-text">${item.en}</span>`
          : `<span class="sentence-text">${item.en}</span>`;

        ul.appendChild(li);
      });

      const group = {
        chapter: chapter.title,
        topic: fullTopic,
        shortTitle,
        ordered: block.type === "ordered",
        items: block.items
      };

      if (isCallout) {
        const box = document.createElement("div");
        box.className = "memorize-box";
        box.appendChild(ul);
        makeClickable(box, group);
        return box;
      }

      const listBox = document.createElement("div");
      listBox.className = "list-group";
      listBox.appendChild(ul);
      makeClickable(listBox, group);
      return listBox;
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
        const tr = document.createElement("tr");
        row.cells.forEach((cell) => {
          const td = document.createElement("td");
          td.innerHTML = cell;
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });

      table.appendChild(tbody);
      wrap.appendChild(table);

      makeClickable(wrap, {
        chapter: chapter.title,
        topic: fullTopic,
        shortTitle,
        ordered: false,
        items: block.rows
      });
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

        let currentSubgroup = null;
        let currentSubName = null;
        let currentLabel = null;

        topic.blocks.forEach((block) => {
          if (block.type === "subheading") {
            currentSubgroup = document.createElement("div");
            currentSubgroup.className = "subtopic-group";
            currentSubName = block.text;
            currentLabel = null;
            const h3 = document.createElement("h3");
            h3.className = "subtopic-heading";
            h3.textContent = block.text;
            currentSubgroup.appendChild(h3);
            topicEl.appendChild(currentSubgroup);
            return;
          }

          if (block.type === "label") {
            currentLabel = block.text;
          }

          const node = renderBlock(block, chapter, topic, currentSubName, currentLabel);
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

  function buildDetailHTML(group, includePath) {
    const uniqueRefs = [...new Set(group.items.map((item) => item.ref).filter(Boolean))];
    const isSingle = group.items.length === 1;

    const itemsHTML = group.items
      .map((item, idx) => {
        const prefix = !isSingle ? (group.ordered ? `${idx + 1}. ` : "• ") : "";
        return `
          <div class="detail-item">
            <div class="detail-en">${prefix}${item.en}</div>
            <div class="detail-block">
              <div class="detail-label">中文書面語直譯</div>
              <p class="detail-zh">${item.zh}</p>
            </div>
            <div class="detail-block">
              <div class="detail-label">解釋</div>
              <p class="detail-explain">${item.explain}</p>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      ${includePath ? `<div class="detail-path">${group.chapter} · ${group.topic}</div>` : ""}
      <div class="detail-items">${itemsHTML}</div>
      <div class="detail-ref">出處：${uniqueRefs.join(" ｜ ")}</div>
    `;
  }

  function openGroup(group) {
    panelContent.innerHTML = buildDetailHTML(group, true);
    detailPanel.scrollTop = 0;

    if (isPopupViewport()) {
      modalTopic.textContent = group.shortTitle;
      modalBody.innerHTML = buildDetailHTML(group, false);
      if (modalBackdrop.hidden) {
        lockedScrollY = window.scrollY;
        document.documentElement.classList.add("modal-open");
        document.body.classList.add("modal-open");
        document.body.style.top = `-${lockedScrollY}px`;
      }
      modalBackdrop.hidden = false;
      modalBody.scrollTop = 0;
      requestAnimationFrame(() => {
        modalBody.scrollTop = 0;
      });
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

  modalClose.addEventListener("click", (e) => {
    e.stopPropagation();
    closeModal();
  });
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  modalBackdrop.addEventListener(
    "touchmove",
    (e) => {
      if (e.target === modalBackdrop) {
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
