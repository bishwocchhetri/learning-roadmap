(function () {
  "use strict";

  const STORAGE_KEY = "learning-roadmap-v1";
  const ROADMAP = window.ROADMAP;

  /* Flatten items for progress math */
  const allItems = [];
  ROADMAP.stages.forEach((stage) => {
    stage.groups.forEach((group) => {
      group.items.forEach((item) => {
        item.stageId = stage.id;
        allItems.push(item);
      });
    });
  });

  const defaultChecked = () => {
    const checked = {};
    allItems.forEach((item) => {
      if (item.status && item.status.includes("DONE")) checked[item.id] = true;
    });
    return checked;
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          checked: parsed.checked && typeof parsed.checked === "object" ? parsed.checked : {},
          collapsed: parsed.collapsed && typeof parsed.collapsed === "object" ? parsed.collapsed : {},
        };
      }
    } catch (err) {
      /* ignore corrupt storage */
    }
    return { checked: defaultChecked(), collapsed: {} };
  }

  let state = loadState();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      /* storage unavailable — progress still works for this session */
    }
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));
  }

  const $ = (id) => document.getElementById(id);

  /* ————— Render ————— */

  function badgeHTML(statuses) {
    if (!statuses || !statuses.length) return "";
    return statuses
      .map((s) => `<span class="badge ${s.toLowerCase()}">${esc(s)}</span>`)
      .join("");
  }

  function itemHTML(item) {
    const heading = item.heading
      ? `<div class="item-heading">${esc(item.heading)}</div>`
      : "";
    const checked = state.checked[item.id] ? "checked" : "";
    const note = item.note ? `<span class="item-note">${esc(item.note)}</span>` : "";
    const badges = badgeHTML(item.status);
    return `${heading}
      <label class="item" for="cb-${item.id}">
        <input type="checkbox" id="cb-${item.id}" data-id="${item.id}" ${checked} />
        <span class="box" aria-hidden="true">
          <svg viewBox="0 0 12 12"><path d="M2 6.2 4.8 9 10 3.2" /></svg>
        </span>
        <span class="item-text">${esc(item.text)}${note}</span>
        ${badges ? `<span class="badges">${badges}</span>` : ""}
      </label>`;
  }

  function groupHTML(group) {
    const head = group.title
      ? `<div class="group-head">
          <span class="group-title">${esc(group.title)}</span>
          ${group.focus ? '<span class="badge focus">FOCUS</span>' : ""}
          ${group.tag ? `<span class="group-tag">${esc(group.tag)}</span>` : ""}
        </div>`
      : "";
    const items = group.items.map(itemHTML).join("");
    const doneWhen = group.doneWhen
      ? `<p class="done-when"><span class="label">Done when</span>${esc(group.doneWhen)}</p>`
      : "";
    const resources = group.resources
      ? `<p class="resources"><span class="label">Resources</span>${esc(group.resources)}</p>`
      : "";
    return `<div class="group">${head}<div class="items">${items}</div>${doneWhen}${resources}</div>`;
  }

  function stageHTML(stage, index) {
    const isOpen = !state.collapsed[stage.id];
    const groups = stage.groups.map(groupHTML).join("");
    return `<section class="stage reveal ${isOpen ? "open" : ""}" data-stage="${stage.id}" style="--d:${Math.min(index * 45, 360)}ms">
      <button class="stage-head" type="button" aria-expanded="${isOpen}" aria-controls="body-${stage.id}">
        <span class="stage-num">${esc(stage.num)}</span>
        <span class="stage-title-wrap">
          <span class="stage-title">${esc(stage.title)}${stage.tag ? `<em class="tag">${esc(stage.tag)}</em>` : ""}</span>
          <span class="stage-sub" data-stage-sub="${stage.id}"></span>
        </span>
        <span class="stage-progress">
          <span class="stage-count" data-stage-count="${stage.id}"></span>
          <span class="bar"><i data-stage-bar="${stage.id}"></i></span>
        </span>
        <span class="chevron" aria-hidden="true">
          <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5.2 7 9.2l4-4" /></svg>
        </span>
      </button>
      <div class="stage-body" id="body-${stage.id}">
        <div class="stage-body-inner">
          <div class="stage-content">${groups}</div>
        </div>
      </div>
    </section>`;
  }

  function renderStatic() {
    $("stages").innerHTML = ROADMAP.stages.map(stageHTML).join("");

    /* Weekly budget */
    const b = ROADMAP.budget;
    $("budgetCard").innerHTML = `
      <div class="card-head">
        <h2 class="card-title" id="budgetTitle">${esc(b.title)}</h2>
        <span class="card-meta">${esc(b.total)}</span>
      </div>
      ${b.rows
        .map(
          (row) => `<div class="budget-row">
            <span class="budget-label">${esc(row.label)}</span>
            <span class="budget-track"><i data-budget="${row.pct}" style="--o:${row.opacity}"></i></span>
            <span class="budget-val">${row.pct}% · ${esc(row.hours)}</span>
          </div>`
        )
        .join("")}`;

    /* Rules */
    const r = ROADMAP.rules;
    const cutChips = r.cut
      .map((c) => `<span class="chip">${esc(c)}</span>`)
      .join('<span class="arrow" aria-hidden="true">→</span>');
    const neverChips = r.never
      .map((c) => `<span class="chip strong">${esc(c)}</span>`)
      .join("");
    $("rulesCard").innerHTML = `
      <div class="card-head">
        <h2 class="card-title" id="rulesTitle">If you fall behind</h2>
        <span class="card-meta">cut in this order</span>
      </div>
      <div class="rule-block">
        <span class="rule-label">Cut first</span>
        <div class="chips">${cutChips}</div>
      </div>
      <div class="rule-block">
        <span class="rule-label">Never cut</span>
        <div class="chips">${neverChips}</div>
      </div>`;

    /* Self-check */
    $("selfCheckCard").innerHTML = `
      <div class="card-head">
        <h2 class="card-title" id="selfCheckTitle">Self-check before the sweep</h2>
        <span class="card-meta">skip what you already know</span>
      </div>
      <ol class="selfcheck">
        ${ROADMAP.selfCheck.map((item) => `<li><span>${item.q}</span></li>`).join("")}
      </ol>
      <p class="card-note">If you can already answer these, skip that day of the sweep. Anything you can't answer is your actual curriculum.</p>`;
  }

  /* ————— Progress ————— */

  function updateProgress() {
    let done = 0;
    let focusLeft = 0;

    allItems.forEach((item) => {
      const isDone = !!state.checked[item.id];
      if (isDone) done += 1;
      if (!isDone && item.status && item.status.includes("FOCUS")) focusLeft += 1;
    });

    const total = allItems.length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    $("doneCount").textContent = done;
    $("totalCount").textContent = total;
    $("percentCount").textContent = pct + "%";
    $("focusLeft").textContent = focusLeft;
    $("heroBar").style.width = pct + "%";
    $("topBar").style.width = pct + "%";
    $("topLine").style.width = pct + "%";
    $("topPercent").textContent = pct + "%";
    document.title = pct + "% · Learning Roadmap";

    ROADMAP.stages.forEach((stage) => {
      const items = stage.groups.flatMap((g) => g.items);
      const sDone = items.filter((i) => state.checked[i.id]).length;
      const sPct = items.length ? Math.round((sDone / items.length) * 100) : 0;

      const sub = document.querySelector(`[data-stage-sub="${stage.id}"]`);
      const count = document.querySelector(`[data-stage-count="${stage.id}"]`);
      const bar = document.querySelector(`[data-stage-bar="${stage.id}"]`);

      if (sub) sub.textContent = `${items.length} items · ${sDone} done`;
      if (count) count.textContent = `${sDone} / ${items.length}`;
      if (bar) bar.style.width = sPct + "%";
    });
  }

  /* ————— Interactions ————— */

  function setStageOpen(stageEl, open) {
    const id = stageEl.dataset.stage;
    stageEl.classList.toggle("open", open);
    const head = stageEl.querySelector(".stage-head");
    if (head) head.setAttribute("aria-expanded", String(open));
    if (open) delete state.collapsed[id];
    else state.collapsed[id] = true;
  }

  function bindEvents() {
    document.addEventListener("change", (event) => {
      const cb = event.target.closest('input[type="checkbox"][data-id]');
      if (!cb) return;
      if (cb.checked) state.checked[cb.dataset.id] = true;
      else delete state.checked[cb.dataset.id];
      save();
      updateProgress();
    });

    $("stages").addEventListener("click", (event) => {
      const head = event.target.closest(".stage-head");
      if (!head) return;
      const stageEl = head.closest(".stage");
      setStageOpen(stageEl, !stageEl.classList.contains("open"));
      save();
    });

    $("expandAll").addEventListener("click", () => {
      document.querySelectorAll(".stage").forEach((el) => setStageOpen(el, true));
      save();
    });

    $("collapseAll").addEventListener("click", () => {
      document.querySelectorAll(".stage").forEach((el) => setStageOpen(el, false));
      save();
    });

    $("resetBtn").addEventListener("click", () => {
      const ok = window.confirm("Reset all progress? Every item will be unchecked.");
      if (!ok) return;
      state.checked = {};
      save();
      document.querySelectorAll('input[type="checkbox"][data-id]').forEach((cb) => {
        cb.checked = false;
      });
      updateProgress();
    });

    const topbar = $("topbar");
    const onScroll = () => topbar.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ————— Reveal + budget animation ————— */

  function animateIn() {
    const reveals = document.querySelectorAll(".reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("in"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.04 }
      );
      reveals.forEach((el) => observer.observe(el));
    }

    /* Animate budget bars when the card scrolls into view */
    const budgetBars = document.querySelectorAll("[data-budget]");
    const fillBudget = () => {
      budgetBars.forEach((bar) => {
        bar.style.width = bar.dataset.budget + "%";
      });
    };
    if (reduce || !("IntersectionObserver" in window)) {
      fillBudget();
    } else {
      const budgetObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              fillBudget();
              budgetObserver.disconnect();
            }
          });
        },
        { threshold: 0.25 }
      );
      const card = $("budgetCard");
      if (card) budgetObserver.observe(card);
    }
  }

  /* ————— Init ————— */

  renderStatic();
  bindEvents();
  animateIn();

  /* Next frame so bars animate from 0 on first paint */
  requestAnimationFrame(() => {
    requestAnimationFrame(updateProgress);
  });
})();
