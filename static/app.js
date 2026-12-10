/* Vanilla JS Dashboard for AGENATOMY */

const PROVIDER_COLORS = {
  OpenAI: "#38bdf8",
  Anthropic: "#f59e0b",
  Google: "#10b981",
  xAI: "#94a3b8",
  DeepSeek: "#a78bfa",
  Mistral: "#f472b6",
  Meta: "#22d3ee",
  Cursor: "#60a5fa",
  Replit: "#4ade80",
  Manus: "#c084fc",
  Midjourney: "#fb7185",
};

let reportData = null;
let switchDashboardView = () => {};
let selectProviderTab = () => {};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function triggerWipe(node) {
  if (!node) return;
  node.classList.remove("wipe-in");
  void node.offsetWidth;
  node.classList.add("wipe-in");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showTooltip(tooltipEl, html, event) {
  tooltipEl.innerHTML = html;
  tooltipEl.hidden = false;
  const pad = 14;
  const x = Math.min(window.innerWidth - 340, event.clientX + pad);
  const y = Math.min(window.innerHeight - 160, event.clientY + pad);
  tooltipEl.style.left = `${Math.max(8, x)}px`;
  tooltipEl.style.top = `${Math.max(8, y)}px`;
}

function hideTooltip(tooltipEl) {
  tooltipEl.hidden = true;
}

/* Dashboard View Switching */
function setupViewNavigation() {
  const tabs = document.querySelectorAll(".view-tab");
  const views = document.querySelectorAll(".dash-view");

  function switchView(viewId) {
    tabs.forEach((t) => {
      t.setAttribute("aria-selected", t.dataset.view === viewId ? "true" : "false");
    });
    views.forEach((v) => {
      const match = v.id === `view-${viewId}`;
      v.hidden = !match;
      v.classList.toggle("active", match);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  switchDashboardView = switchView;

  tabs.forEach((t, idx) => {
    t.addEventListener("click", () => switchView(t.dataset.view));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const nextIdx = e.key === "ArrowRight" ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
        tabs[nextIdx].focus();
        switchView(tabs[nextIdx].dataset.view);
      }
    });
  });
  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.jump));
  });
}

/* View 1: Overview & Isometric Anatomy */
function renderOverview(data) {
  document.getElementById("hero-scope").textContent = data.meta.scope;
  document.getElementById("exec-lead").textContent = data.executive_summary.lead;
  document.getElementById("exec-summary").textContent = data.executive_summary.summary;
  const footerDisc = document.getElementById("footer-disclaimer");
  if (footerDisc) footerDisc.textContent = data.meta.disclaimer;

  // Panel 1: Quick Need Finder
  const btnGroup = document.getElementById("need-buttons");
  const resultBox = document.getElementById("need-result");

  function selectNeed(idx) {
    const pick = data.executive_summary.quick_picks[idx];
    btnGroup.querySelectorAll(".need-btn").forEach((b, i) => {
      b.classList.toggle("active", i === idx);
    });
    resultBox.innerHTML = `
      <strong>${escapeHtml(pick.choice)}</strong>
      <div>${escapeHtml(pick.why)}</div>
    `;
    triggerWipe(resultBox);
  }

  data.executive_summary.quick_picks.forEach((pick, idx) => {
    const btn = el("button", "need-btn", pick.need);
    btn.type = "button";
    btn.addEventListener("click", () => selectNeed(idx));
    btnGroup.appendChild(btn);
  });
  selectNeed(0);

  // Panel 2: Top 5 Mini Bars
  const miniTop5 = document.getElementById("mini-top5");
  data.ranking.items.slice(0, 5).forEach((item) => {
    const row = el("div", "mini-bar-row");
    row.innerHTML = `
      <div class="mini-bar-head">
        <span>#${item.rank} ${escapeHtml(item.agent)}</span>
        <strong style="color:var(--cyan)">${item.weighted_score.toFixed(2)}</strong>
      </div>
      <div class="mini-bar-track">
        <div class="mini-bar-fill" style="width:${(item.weighted_score / 10) * 100}%"></div>
      </div>
    `;
    miniTop5.appendChild(row);
  });

  // Center: Isometric 4-Layer Agent Anatomy
  const p = data.agent_principle;
  document.getElementById("principle-definition").textContent = p.definition;
  document.getElementById("key-distinction").textContent = p.key_distinction;

  const loopEl = document.getElementById("agent-loop");
  p.loop.forEach((step, idx) => {
    loopEl.appendChild(el("span", "loop-pill", step));
    if (idx < p.loop.length - 1) {
      loopEl.appendChild(el("span", "loop-arrow", "→"));
    }
  });

  renderIsometricStack(p.layers);

  // Panel 3: Work-Type Fit Matrix (12 domains)
  const matrixEl = document.getElementById("fit-matrix");
  const detailEl = document.getElementById("matrix-detail");

  function selectDomain(idx) {
    const d = data.capability_map[idx];
    matrixEl.querySelectorAll(".matrix-cell").forEach((c, i) => {
      c.classList.toggle("active", i === idx);
    });
    detailEl.innerHTML = `
      <div><strong>${escapeHtml(d.work_type)}</strong> (${escapeHtml(d.importance)} importance)</div>
      <div style="margin-top:0.25rem"><b>Start with:</b> ${escapeHtml(d.best_starting)}</div>
      <div style="margin-top:0.2rem"><b>Alternative:</b> ${escapeHtml(d.alternative)}</div>
      <div style="margin-top:0.2rem; color:var(--muted)"><b>Check:</b> ${escapeHtml(d.limitation)}</div>
    `;
    triggerWipe(detailEl);
  }

  data.capability_map.forEach((d, idx) => {
    const impClass =
      d.importance === "Very high" ? "imp-vhigh" : d.importance === "Medium" ? "imp-med" : "imp-high";
    const cell = el("button", `matrix-cell ${impClass}`, d.work_type);
    cell.type = "button";
    cell.addEventListener("click", () => selectDomain(idx));
    matrixEl.appendChild(cell);
  });
  selectDomain(2); // Highlight Coding / Programming initially
}

function renderIsometricStack(layers) {
  const wrap = document.getElementById("iso-svg-wrap");
  const inspector = document.getElementById("layer-inspector");
  const svgNS = "http://www.w3.org/2000/svg";

  // Top-to-bottom visual order: Verification (3) -> Connectors (2) -> Agent Harness (1) -> Model (0)
  const visualOrder = [3, 2, 1, 0];
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 520 310");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Interactive 4-layer isometric AI agent anatomy");

  // Vertical emerald spine + animated data-flow pulse particles
  const spine = document.createElementNS(svgNS, "line");
  spine.setAttribute("x1", "260");
  spine.setAttribute("x2", "260");
  spine.setAttribute("y1", "28");
  spine.setAttribute("y2", "285");
  spine.setAttribute("stroke", "#8BBB92");
  spine.setAttribute("stroke-opacity", "0.55");
  spine.setAttribute("stroke-width", "2");
  spine.setAttribute("stroke-dasharray", "4 4");
  svg.appendChild(spine);

  [0, 1.1].forEach((beginSec) => {
    const pulse = document.createElementNS(svgNS, "circle");
    pulse.setAttribute("cx", "260");
    pulse.setAttribute("r", "4.5");
    pulse.setAttribute("fill", "#8BBB92");

    const animY = document.createElementNS(svgNS, "animate");
    animY.setAttribute("attributeName", "cy");
    animY.setAttribute("values", "275;34");
    animY.setAttribute("dur", "2.2s");
    animY.setAttribute("begin", `${beginSec}s`);
    animY.setAttribute("repeatCount", "indefinite");

    const animOp = document.createElementNS(svgNS, "animate");
    animOp.setAttribute("attributeName", "opacity");
    animOp.setAttribute("values", "0;1;1;0");
    animOp.setAttribute("dur", "2.2s");
    animOp.setAttribute("begin", `${beginSec}s`);
    animOp.setAttribute("repeatCount", "indefinite");

    pulse.appendChild(animY);
    pulse.appendChild(animOp);
    svg.appendChild(pulse);
  });

  const LAYER_PALETTE = [
    { top: "#0d3138", left: "#092328", right: "#06181c", stroke: "#2A835F", text: "#f2f8f4", sub: "#8BBB92" },
    { top: "#12544F", left: "#0d3e3a", right: "#092328", stroke: "#8BBB92", text: "#f2f8f4", sub: "#cbe7d0" },
    { top: "#2A835F", left: "#1d6347", right: "#12544F", stroke: "#8BBB92", text: "#ffffff", sub: "#e2f5e7" },
    { top: "#8BBB92", left: "#5d966a", right: "#2A835F", stroke: "#e2f5e7", text: "#092328", sub: "#12544F" },
  ];

  const slabGroups = {};

  function selectLayer(layerIdx) {
    const layer = layers[layerIdx];
    Object.entries(slabGroups).forEach(([idx, refs]) => {
      const i = Number(idx);
      const active = i === layerIdx;
      const pal = LAYER_PALETTE[i] || LAYER_PALETTE[1];
      refs.group.classList.toggle("is-active", active);
      refs.top.setAttribute("fill", pal.top);
      refs.top.setAttribute("stroke", active ? "#ffffff" : pal.stroke);
      refs.top.setAttribute("stroke-width", active ? "2.6" : "1.4");
      refs.left.setAttribute("fill", pal.left);
      refs.right.setAttribute("fill", pal.right);
      refs.label.setAttribute("fill", pal.text);
      refs.sub.setAttribute("fill", pal.sub);
    });

    inspector.innerHTML = `
      <h3>${escapeHtml(layer.layer)} — ${escapeHtml(layer.role)}</h3>
      <p>${escapeHtml(layer.detail)}</p>
      <div class="inspector-meta">
        <div class="inspector-box">
          <span>Contributes</span>
          ${escapeHtml(layer.contributes)}
        </div>
        <div class="inspector-box">
          <span>Report Examples</span>
          ${escapeHtml(layer.example)}
        </div>
      </div>
    `;
    triggerWipe(inspector);
  }

  visualOrder.forEach((layerIdx, pos) => {
    const layer = layers[layerIdx];
    const cy = 58 + pos * 62;
    const dx = 148;
    const dy = 38;
    const depth = 16;

    const g = document.createElementNS(svgNS, "g");
    g.setAttribute("class", "iso-slab");
    g.style.cursor = "pointer";
    g.setAttribute("role", "button");
    g.setAttribute("tabindex", "0");
    g.setAttribute("aria-label", `${layer.layer} — ${layer.role}`);

    // Isometric diamond top face
    const top = document.createElementNS(svgNS, "polygon");
    top.setAttribute("points", `260,${cy - dy} ${260 + dx},${cy} 260,${cy + dy} ${260 - dx},${cy}`);

    // Left extruded face
    const left = document.createElementNS(svgNS, "polygon");
    left.setAttribute(
      "points",
      `${260 - dx},${cy} 260,${cy + dy} 260,${cy + dy + depth} ${260 - dx},${cy + depth}`
    );
    left.setAttribute("stroke", "#2A835F");

    // Right extruded face
    const right = document.createElementNS(svgNS, "polygon");
    right.setAttribute(
      "points",
      `260,${cy + dy} ${260 + dx},${cy} ${260 + dx},${cy + depth} 260,${cy + dy + depth}`
    );
    right.setAttribute("stroke", "#2A835F");

    const label = document.createElementNS(svgNS, "text");
    label.setAttribute("x", "260");
    label.setAttribute("y", cy - 2);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("fill", "#f2f8f4");
    label.setAttribute("font-size", "12.5");
    label.setAttribute("font-weight", "800");
    label.textContent = layer.layer.toUpperCase();

    const sub = document.createElementNS(svgNS, "text");
    sub.setAttribute("x", "260");
    sub.setAttribute("y", cy + 14);
    sub.setAttribute("text-anchor", "middle");
    sub.setAttribute("fill", "#8BBB92");
    sub.setAttribute("font-size", "10");
    sub.textContent = layer.role;

    g.appendChild(left);
    g.appendChild(right);
    g.appendChild(top);
    g.appendChild(label);
    g.appendChild(sub);

    g.addEventListener("click", () => selectLayer(layerIdx));
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectLayer(layerIdx);
      }
    });
    svg.appendChild(g);
    slabGroups[layerIdx] = { group: g, top, left, right, label, sub };
  });

  wrap.innerHTML = "";
  wrap.appendChild(svg);
  selectLayer(0); // Default to Foundation Model
}

/* View 2: Rankings, Dynamic Weight Slider (#1) & Side-by-Side Compare (#2) */
function renderRanking(data) {
  const r = data.ranking;
  document.getElementById("scoring-model").textContent = r.scoring_model;
  document.getElementById("cost-note").textContent = r.cost_note;
  document.getElementById("how-to-read").textContent = `How to read the ranking: ${r.how_to_read}`;

  const sortSelect = document.getElementById("ranking-sort");
  const weightSlider = document.getElementById("weight-slider");
  const weightResetBtn = document.getElementById("weight-reset-btn");
  const weightLabel = document.getElementById("weight-label");
  const legendImpLabel = document.getElementById("legend-imp-label");
  const legendValLabel = document.getElementById("legend-val-label");
  const chartWrap = document.getElementById("ranking-chart-wrap");
  const tooltip = document.getElementById("ranking-tooltip");
  const tbody = document.getElementById("ranking-tbody");

  const compareTray = document.getElementById("compare-tray");
  const compareCount = document.getElementById("compare-count");
  const compareChips = document.getElementById("compare-chips");
  const openCompareBtn = document.getElementById("open-compare-btn");
  const clearCompareBtn = document.getElementById("clear-compare-btn");
  const compareModal = document.getElementById("compare-modal");
  const closeCompareBtn = document.getElementById("close-compare-btn");
  const compareGrid = document.getElementById("compare-grid");

  const selectedRanks = new Set();

  function getComputedItems() {
    const impPct = Number(weightSlider.value);
    const valPct = 100 - impPct;
    const impW = impPct / 100;
    const valW = valPct / 100;

    weightLabel.textContent = `${impPct}% Imp / ${valPct}% Value`;
    legendImpLabel.textContent = `Importance (${impPct}%)`;
    legendValLabel.textContent = `Value for cost (${valPct}%)`;

    return r.items.map((item) => ({
      ...item,
      dynamic_score: Number((impW * item.importance + valW * item.value_for_cost).toFixed(2)),
    }));
  }

  function updateCompareTray() {
    const count = selectedRanks.size;
    compareTray.hidden = count === 0;
    compareCount.textContent = `${count} / 3 selected`;
    compareChips.innerHTML = "";
    const itemsByRank = new Map(getComputedItems().map((i) => [i.rank, i]));
    selectedRanks.forEach((rank) => {
      const item = itemsByRank.get(rank);
      if (item) {
        compareChips.appendChild(el("span", "compare-chip", `#${item.rank} ${item.agent}`));
      }
    });
    openCompareBtn.disabled = count < 2;
    openCompareBtn.textContent = count < 2 ? "Select 2–3 to compare" : `Compare (${count})`;
  }

  openCompareBtn.addEventListener("click", () => {
    if (selectedRanks.size < 2) return;
    const itemsByRank = new Map(getComputedItems().map((i) => [i.rank, i]));
    compareGrid.innerHTML = "";
    selectedRanks.forEach((rank) => {
      const item = itemsByRank.get(rank);
      if (!item) return;
      const card = el("article", "compare-card");
      card.innerHTML = `
        <h3>#${item.rank} ${escapeHtml(item.agent)}</h3>
        <div><strong>Composite Score:</strong> <span class="score-pill">${item.dynamic_score.toFixed(2)}</span></div>
        <div><strong>Importance:</strong> ${item.importance.toFixed(1)} / 10</div>
        <div><strong>Value for cost:</strong> ${item.value_for_cost.toFixed(1)} / 10</div>
        <div><strong>Best use:</strong> ${escapeHtml(item.best_use)}</div>
        <div><strong>Caveat / alternative:</strong> ${escapeHtml(item.caveat)}</div>
      `;
      compareGrid.appendChild(card);
    });
    compareModal.showModal();
  });

  closeCompareBtn.addEventListener("click", () => compareModal.close());
  compareModal.addEventListener("click", (e) => {
    if (e.target === compareModal) compareModal.close();
  });

  clearCompareBtn.addEventListener("click", () => {
    selectedRanks.clear();
    updateCompareTray();
    drawRanking();
  });

  function drawRanking() {
    const sortBy = sortSelect.value;
    const impPct = Number(weightSlider.value);
    const valPct = 100 - impPct;

    const items = getComputedItems().sort((a, b) => {
      if (sortBy === "rank") return a.rank - b.rank;
      if (sortBy === "composite") return b.dynamic_score - a.dynamic_score;
      return b[sortBy] - a[sortBy];
    });

    const leftMargin = 250;
    const rightMargin = 28;
    const topMargin = 16;
    const rowH = 34;
    const chartW = 920;
    const plotW = chartW - leftMargin - rightMargin;
    const chartH = topMargin + items.length * rowH + 34;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", `0 0 ${chartW} ${chartH}`);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "AI agent stacks: importance vs value for money");

    [0, 2, 4, 6, 8, 10].forEach((tick) => {
      const x = leftMargin + (tick / 10) * plotW;
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", x);
      line.setAttribute("x2", x);
      line.setAttribute("y1", topMargin);
      line.setAttribute("y2", chartH - 28);
      line.setAttribute("stroke", tick === 0 ? "#8BBB92" : "rgba(139, 187, 146, 0.25)");
      line.setAttribute("stroke-width", "1");
      svg.appendChild(line);

      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", x);
      label.setAttribute("y", chartH - 10);
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("font-size", "11");
      label.setAttribute("fill", "#a8cbb0");
      label.textContent = String(tick);
      svg.appendChild(label);
    });

    items.forEach((item, idx) => {
      const y = topMargin + idx * rowH;
      const g = document.createElementNS(svgNS, "g");
      g.style.cursor = "pointer";

      const hoverBg = document.createElementNS(svgNS, "rect");
      hoverBg.setAttribute("x", 0);
      hoverBg.setAttribute("y", y);
      hoverBg.setAttribute("width", chartW);
      hoverBg.setAttribute("height", rowH);
      hoverBg.setAttribute("fill", "transparent");
      g.appendChild(hoverBg);

      const text = document.createElementNS(svgNS, "text");
      text.setAttribute("x", leftMargin - 10);
      text.setAttribute("y", y + 21);
      text.setAttribute("text-anchor", "end");
      text.setAttribute("font-size", "11.5");
      text.setAttribute("font-weight", "600");
      text.setAttribute("fill", "#f2f8f4");
      text.textContent = `#${item.rank} ${item.agent}`;
      g.appendChild(text);

      const impBar = document.createElementNS(svgNS, "rect");
      impBar.setAttribute("class", "svg-bar-anim");
      impBar.setAttribute("x", leftMargin);
      impBar.setAttribute("y", y + 5);
      impBar.setAttribute("width", (item.importance / 10) * plotW);
      impBar.setAttribute("height", 11);
      impBar.setAttribute("rx", "2");
      impBar.setAttribute("fill", "#2A835F");
      impBar.style.animationDelay = `${idx * 20}ms`;
      g.appendChild(impBar);

      const valBar = document.createElementNS(svgNS, "rect");
      valBar.setAttribute("class", "svg-bar-anim");
      valBar.setAttribute("x", leftMargin);
      valBar.setAttribute("y", y + 18);
      valBar.setAttribute("width", (item.value_for_cost / 10) * plotW);
      valBar.setAttribute("height", 11);
      valBar.setAttribute("rx", "2");
      valBar.setAttribute("fill", "#8BBB92");
      valBar.style.animationDelay = `${idx * 20 + 45}ms`;
      g.appendChild(valBar);

      const tipHtml = `
        <strong>#${item.rank} ${escapeHtml(item.agent)}</strong><br>
        Importance (${impPct}%): ${item.importance.toFixed(1)} | Value/Cost (${valPct}%): ${item.value_for_cost.toFixed(1)}<br>
        Weighted Score: <strong style="color:#8BBB92">${item.dynamic_score.toFixed(2)}</strong><br>
        <span style="opacity:0.9">${escapeHtml(item.best_use)}</span>
      `;

      g.addEventListener("mouseenter", (e) => {
        hoverBg.setAttribute("fill", "rgba(139, 187, 146, 0.14)");
        showTooltip(tooltip, tipHtml, e);
      });
      g.addEventListener("mousemove", (e) => showTooltip(tooltip, tipHtml, e));
      g.addEventListener("mouseleave", () => {
        hoverBg.setAttribute("fill", "transparent");
        hideTooltip(tooltip);
      });

      svg.appendChild(g);
    });

    chartWrap.innerHTML = "";
    chartWrap.appendChild(svg);

    tbody.innerHTML = "";
    items.forEach((item) => {
      const tr = el("tr");
      const checked = selectedRanks.has(item.rank) ? "checked" : "";
      tr.innerHTML = `
        <td><input type="checkbox" class="compare-check" data-rank="${item.rank}" aria-label="Compare ${escapeHtml(item.agent)}" ${checked}></td>
        <td><strong>#${item.rank}</strong></td>
        <td><strong>${escapeHtml(item.agent)}</strong></td>
        <td>${item.importance.toFixed(1)}</td>
        <td>${item.value_for_cost.toFixed(1)}</td>
        <td><span class="score-pill">${item.dynamic_score.toFixed(2)}</span></td>
        <td>${escapeHtml(item.best_use)}</td>
        <td>${escapeHtml(item.caveat)}</td>
      `;
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll(".compare-check").forEach((cb) => {
      cb.addEventListener("change", () => {
        const rank = Number(cb.dataset.rank);
        if (cb.checked) {
          if (selectedRanks.size >= 3) {
            cb.checked = false;
            return;
          }
          selectedRanks.add(rank);
        } else {
          selectedRanks.delete(rank);
        }
        updateCompareTray();
      });
    });

    if (!compareTray.hidden) updateCompareTray();
  }

  sortSelect.addEventListener("change", drawRanking);
  weightSlider.addEventListener("input", drawRanking);
  weightResetBtn.addEventListener("click", () => {
    weightSlider.value = "60";
    sortSelect.value = "composite";
    drawRanking();
  });
  drawRanking();
}

/* View 3: Models & Platforms */
function renderModelsAndPlatforms(data) {
  const tabsEl = document.getElementById("provider-tabs");
  const panelEl = document.getElementById("provider-panel");

  function selectProvider(idx) {
    const prov = data.providers[idx];
    tabsEl.querySelectorAll(".tab-btn").forEach((b, i) => {
      b.setAttribute("aria-selected", i === idx ? "true" : "false");
    });

    const notesHtml = prov.agent_notes.map((n) => `<p style="margin:0.35rem 0">${escapeHtml(n)}</p>`).join("");
    const rowsHtml = prov.models
      .map((m) => {
        const costText =
          m.input_cost === m.output_cost
            ? escapeHtml(m.input_cost)
            : `${escapeHtml(m.input_cost)} / ${escapeHtml(m.output_cost)}`;
        return `
      <tr>
        <td><strong>${escapeHtml(m.version)}</strong><div class="panel-sub">${escapeHtml(m.release)}</div></td>
        <td>${escapeHtml(m.positioning)}</td>
        <td>${escapeHtml(m.best_at)}</td>
        <td>${escapeHtml(m.strengths)}</td>
        <td>${costText}</td>
        <td>${escapeHtml(m.context)}</td>
        <td>${escapeHtml(m.notes)}</td>
      </tr>
    `;
      })
      .join("");

    panelEl.innerHTML = `
      <h3 style="margin:0.5rem 0 0.25rem; color:var(--cyan)">${escapeHtml(prov.name)}</h3>
      <p class="panel-sub" style="margin-bottom:0.85rem">${escapeHtml(prov.summary)}</p>
      <div class="table-wrap" style="margin-bottom:0.85rem;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Model / version</th>
              <th>Positioning</th>
              <th>Best at</th>
              <th>Practical strengths / notes</th>
              <th>Input / Output (1M tok)</th>
              <th>Context</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      <div class="callout-dark" style="border-left-color:var(--cyan)">${notesHtml}</div>
    `;
    triggerWipe(panelEl);
  }

  data.providers.forEach((prov, idx) => {
    const btn = el("button", "tab-btn", prov.short_name);
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.addEventListener("click", () => selectProvider(idx));
    tabsEl.appendChild(btn);
  });
  selectProviderTab = selectProvider;
  selectProvider(0);

  // Platforms
  const searchEl = document.getElementById("platform-search");
  const catEl = document.getElementById("platform-category");
  const tbody = document.getElementById("platforms-tbody");

  [...new Set(data.platforms.map((p) => p.category))].forEach((c) => {
    const opt = el("option", null, c);
    opt.value = c;
    catEl.appendChild(opt);
  });

  function drawPlatforms() {
    const q = searchEl.value.trim().toLowerCase();
    const cat = catEl.value;
    const filtered = data.platforms.filter((p) => {
      const matchCat = cat === "all" || p.category === cat;
      const hay = `${p.name} ${p.best_at} ${p.capabilities} ${p.cost} ${p.fit}`.toLowerCase();
      return matchCat && (!q || hay.includes(q));
    });

    tbody.innerHTML = "";
    filtered.forEach((p) => {
      const tr = el("tr");
      tr.innerHTML = `
        <td><strong>${escapeHtml(p.name)}</strong><div><span class="badge">${escapeHtml(p.category)}</span></div></td>
        <td>${escapeHtml(p.version_status)}</td>
        <td>${escapeHtml(p.best_at)}</td>
        <td>${escapeHtml(p.capabilities)}</td>
        <td>${escapeHtml(p.cost)}</td>
        <td>${escapeHtml(p.fit)}<br><a class="ext-link" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">Official docs</a></td>
      `;
      tbody.appendChild(tr);
    });
  }

  searchEl.addEventListener("input", drawPlatforms);
  catEl.addEventListener("change", drawPlatforms);
  drawPlatforms();

  const mediaGrid = document.getElementById("media-grid");
  data.specialist_media.forEach((m) => {
    const card = el("article", "sub-card");
    card.innerHTML = `
      <h4>${escapeHtml(m.product)}</h4>
      <p style="margin:0 0 0.4rem"><strong>Best at:</strong> ${escapeHtml(m.best_at)}</p>
      <p style="margin:0 0 0.4rem; font-size:0.84rem; color:var(--muted)">${escapeHtml(m.offers)}</p>
      <p style="margin:0; font-size:0.8rem"><strong>Cost / caveat:</strong> ${escapeHtml(m.caveat)}</p>
    `;
    mediaGrid.appendChild(card);
  });
}

/* View 4: Tiered Stack Estimator (#3), Teams, Capabilities, Safeguards & Protocol */
function setupTieredEstimator() {
  const workEl = document.getElementById("est-work");
  const volEl = document.getElementById("est-volume");
  const billEl = document.getElementById("est-billing");
  const outEl = document.getElementById("estimator-output");
  if (!workEl || !volEl || !billEl || !outEl) return;

  const STACKS = {
    coding: {
      tier1: { name: "Claude Haiku 5.5 / GPT-6 Luna", rateIn: 0.1, rateOut: 0.5, note: "Routing, summaries, small edits" },
      tier2: { name: "Claude Sonnet 5.5 / GPT-6.2 Sol", rateIn: 2.0, rateOut: 10.0, note: "Daily repo edits & test loops" },
      tier3: { name: "Claude Opus 5.5 / GPT-6.2 Astra", rateIn: 4.0, rateOut: 20.0, note: "Hard architectural debugging" },
      harness: "Claude Code, OpenAI Codex, Antigravity (Gemini 4 Neon), or Cursor 3",
      subRef: "Claude Pro $20/mo ($17 annual), GitHub Copilot Pro $10–$100/mo, or Cursor Premium $30/mo",
      verify: "Clean branch, unit/E2E tests, type checks, lint, and manual diff.",
    },
    research: {
      tier1: { name: "GPT-6 Luna / Claude Haiku 5.5", rateIn: 0.1, rateOut: 0.5, note: "Source extraction & triage" },
      tier2: { name: "GPT-6.2 Sol / Claude Sonnet 5.5", rateIn: 2.0, rateOut: 10.0, note: "Synthesis & structured drafting" },
      tier3: { name: "GPT-6.2 Astra / Claude Fable 5.2", rateIn: 8.0, rateOut: 40.0, note: "Deep multi-source reports" },
      harness: "Perplexity Computer, ChatGPT Work Deep Research, or Gemini Deep Research Max",
      subRef: "Perplexity Pro $17/mo / Max $167/mo (annual eq.) or ChatGPT Work paid plans",
      verify: "Check whether cited pages support claims, publish dates vs. event dates, and primary sources.",
    },
    office: {
      tier1: { name: "GPT-6 Luna / Gemini 3.8 Flash", rateIn: 0.1, rateOut: 0.5, note: "Classification & quick drafts" },
      tier2: { name: "GPT-6.2 Sol / Gemini 4 Neon", rateIn: 2.0, rateOut: 10.0, note: "Docs, slides, sheets & email" },
      tier3: { name: "GPT-6.2 Astra / Claude Opus 5.5", rateIn: 8.0, rateOut: 40.0, note: "Complex template fidelity" },
      harness: "ChatGPT Work, Manus 2.0, or Microsoft Copilot Studio (enterprise)",
      subRef: "Manus Pro from $20/mo (4,000 credits) or Copilot Studio India ₹16,640 / 25,000 credits",
      verify: "Verify spreadsheet formulas in Excel/Python and human editorial pass.",
    },
    prototype: {
      tier1: { name: "Gemini 3.8 Flash / GPT-6 Luna", rateIn: 0.75, rateOut: 3.75, note: "UI copy & quick scaffolding" },
      tier2: { name: "GPT-6.2 Sol / Claude Sonnet 5.5", rateIn: 2.0, rateOut: 10.0, note: "Feature iteration & API routes" },
      tier3: { name: "GPT-6.2 Astra / Claude Opus 5.5", rateIn: 4.0, rateOut: 20.0, note: "Hardening auth, DB & security" },
      harness: "Replit Agent 4, Lovable, or Bolt → harden with Codex / Claude Code",
      subRef: "Replit Core $20 / Pro $100/mo, Bolt Pro $25/mo (10M tokens), Lovable Free/metered credits",
      verify: "Generated MVP is not production-ready: run auth, secret, migration, and CI checks.",
    },
    highvol: {
      tier1: { name: "GPT-6 Luna / Claude Haiku 5.5", rateIn: 0.1, rateOut: 0.5, note: "High-volume extraction & routing" },
      tier2: { name: "DeepSeek V4.1-Flash / Gemini 3.8 Flash", rateIn: 0.75, rateOut: 3.75, note: "Low-cost multimodal tool loops" },
      tier3: { name: "Grok 4.7 / DeepSeek V4-Pro", rateIn: 2.0, rateOut: 6.0, note: "Self-verified complex fallback" },
      harness: "OpenAI Agents API, Gemini CLI (headless), or custom DeepSeek V4.1-Flash harness",
      subRef: "API token billing (DeepSeek V4.1-Flash is 10.0 Value-for-cost; Gemini 3.8 Flash $0.75/$3.75 through 31 Dec 2026)",
      verify: "Use an execution harness, independent checks, and track tool failures & token loops.",
    },
    media: {
      tier1: { name: "GPT-6 Luna / Claude Haiku 5.5", rateIn: 0.1, rateOut: 0.5, note: "Captions, tags & shot lists" },
      tier2: { name: "GPT-6.2 Sol / Claude Sonnet 5.5", rateIn: 2.0, rateOut: 10.0, note: "Script & storyboard orchestration" },
      tier3: { name: "Claude Opus 5.5 / GPT-6.2 Astra", rateIn: 4.0, rateOut: 20.0, note: "Complex creative direction" },
      harness: "Midjourney V8.2 (images) + Runway Gen-4.5 (video) + ElevenLabs v4 (voice)",
      subRef: "Runway Standard $15 / Pro $35 / Max $95/mo (12 credits/sec) + Midjourney & ElevenLabs usage",
      verify: "Review image text/consistency, clip duration limits, and voice rights/pronunciation.",
    },
  };

  const VOLUMES = {
    light: { label: "Light", inM: 2, outM: 0.5 },
    standard: { label: "Standard", inM: 10, outM: 2.5 },
    heavy: { label: "Heavy", inM: 40, outM: 10 },
  };

  function renderEstimator() {
    const s = STACKS[workEl.value];
    const v = VOLUMES[volEl.value];
    const bill = billEl.value;

    // 20% Tier 1, 65% Tier 2, 15% Tier 3
    const tieredCost =
      0.2 * (v.inM * s.tier1.rateIn + v.outM * s.tier1.rateOut) +
      0.65 * (v.inM * s.tier2.rateIn + v.outM * s.tier2.rateOut) +
      0.15 * (v.inM * s.tier3.rateIn + v.outM * s.tier3.rateOut);

    const allPremiumCost = v.inM * s.tier3.rateIn + v.outM * s.tier3.rateOut;
    const savingsPct = allPremiumCost > 0 ? Math.round(((allPremiumCost - tieredCost) / allPremiumCost) * 100) : 0;

    const showApi = bill === "both" || bill === "api";
    const showSub = bill === "both" || bill === "sub";

    outEl.innerHTML = `
      <div class="est-tiers">
        <div class="est-tier-card">
          <span>Tier 1 • Routine (20%)</span>
          <strong>${escapeHtml(s.tier1.name)}</strong>
          <div>${escapeHtml(s.tier1.note)}</div>
        </div>
        <div class="est-tier-card">
          <span>Tier 2 • Workhorse (65%)</span>
          <strong>${escapeHtml(s.tier2.name)}</strong>
          <div>${escapeHtml(s.tier2.note)}</div>
        </div>
        <div class="est-tier-card">
          <span>Tier 3 • Hard Fallback (15%)</span>
          <strong>${escapeHtml(s.tier3.name)}</strong>
          <div>${escapeHtml(s.tier3.note)}</div>
        </div>
        <div class="est-tier-card">
          <span>Execution Harness</span>
          <strong>${escapeHtml(s.harness)}</strong>
          <div><b>Verify:</b> ${escapeHtml(s.verify)}</div>
        </div>
      </div>

      <div class="est-cost-row">
        ${
          showApi
            ? `<div class="est-cost-box">
                <strong>Estimated Tiered API Spend (${escapeHtml(v.label)}: ${v.inM}M in / ${v.outM}M out)</strong>
                <div class="est-cost-val">$${tieredCost.toFixed(2)} / month</div>
                <div class="panel-sub">Saves ~${savingsPct}% vs. running 100% on Tier 3 ($${allPremiumCost.toFixed(2)}/mo).</div>
              </div>`
            : ""
        }
        ${
          showSub
            ? `<div class="est-cost-box">
                <strong>Published Seat / Credit Plans</strong>
                <div class="est-cost-val" style="font-size:1.05rem">${escapeHtml(s.subRef)}</div>
                <div class="panel-sub">Measure the cost of a verified completed task—agent loops consume far more tokens than a single chat.</div>
              </div>`
            : ""
        }
      </div>
    `;
  }

  workEl.addEventListener("change", renderEstimator);
  volEl.addEventListener("change", renderEstimator);
  billEl.addEventListener("change", renderEstimator);
  renderEstimator();
}

function renderTeamsAndProtocol(data) {
  setupTieredEstimator();
  const comboGrid = document.getElementById("combo-grid");
  data.practical_combinations.forEach((c) => {
    const card = el("article", "sub-card");
    const stepsHtml = c.steps
      .map((s, idx) => `<span class="combo-step">${escapeHtml(s)}</span>${idx < c.steps.length - 1 ? '<span class="loop-arrow">→</span>' : ""}`)
      .join("");
    card.innerHTML = `
      <h4>${escapeHtml(c.workflow)}</h4>
      <div class="combo-steps">${stepsHtml}</div>
      <p style="margin:0; font-size:0.82rem; color:var(--muted)">${escapeHtml(c.why)}</p>
    `;
    comboGrid.appendChild(card);
  });

  const tbody = document.getElementById("capabilities-tbody");
  data.capability_map.forEach((row) => {
    const badgeClass =
      row.importance === "Very high" ? "badge badge-high" : row.importance === "Medium" ? "badge badge-med" : "badge";
    const tr = el("tr");
    tr.innerHTML = `
      <td><strong>${escapeHtml(row.work_type)}</strong></td>
      <td>${escapeHtml(row.best_starting)}</td>
      <td>${escapeHtml(row.alternative)}</td>
      <td>${escapeHtml(row.limitation)}</td>
      <td><span class="${badgeClass}">${escapeHtml(row.importance)}</span></td>
    `;
    tbody.appendChild(tr);
  });

  const sgList = document.getElementById("safeguard-list");
  data.safeguards.forEach((s) => {
    const li = el("li");
    li.innerHTML = `<strong>${escapeHtml(s.title)}.</strong> ${escapeHtml(s.detail)}`;
    sgList.appendChild(li);
  });

  const protoList = document.getElementById("protocol-list");
  const evalProgress = document.getElementById("eval-progress");
  let checkedSteps = [];
  try {
    checkedSteps = JSON.parse(localStorage.getItem("agenatomy_eval_checks") || "[]");
    if (!Array.isArray(checkedSteps)) checkedSteps = [];
  } catch {
    checkedSteps = [];
  }

  function updateEvalProgress() {
    const done = checkedSteps.filter(Boolean).length;
    if (evalProgress) evalProgress.textContent = `${done} / ${data.evaluation_protocol.length} completed`;
  }

  data.evaluation_protocol.forEach((step, idx) => {
    const li = el("li", "protocol-item");
    const isChecked = Boolean(checkedSteps[idx]);
    li.innerHTML = `
      <label>
        <input type="checkbox" data-step="${idx}" ${isChecked ? "checked" : ""}>
        <span><strong>${idx + 1}.</strong> ${escapeHtml(step)}</span>
      </label>
    `;
    const cb = li.querySelector("input");
    cb.addEventListener("change", () => {
      checkedSteps[idx] = cb.checked;
      try {
        localStorage.setItem("agenatomy_eval_checks", JSON.stringify(checkedSteps));
      } catch {}
      updateEvalProgress();
    });
    protoList.appendChild(li);
  });
  updateEvalProgress();

  // Candidate Evaluation Scorecard (#5)
  const candSelect = document.getElementById("sc-candidate");
  const scForm = document.getElementById("scorecard-form");
  const scTbody = document.getElementById("scorecard-tbody");
  const exportCsvBtn = document.getElementById("export-csv-btn");
  const exportJsonBtn = document.getElementById("export-json-btn");
  const clearEvalBtn = document.getElementById("clear-eval-btn");

  if (candSelect && scForm && scTbody) {
    data.ranking.items.forEach((item) => {
      const opt = el("option", null, item.agent);
      opt.value = item.agent;
      candSelect.appendChild(opt);
    });

    let scores = [];
    try {
      scores = JSON.parse(localStorage.getItem("agenatomy_eval_scores") || "[]");
      if (!Array.isArray(scores)) scores = [];
    } catch {
      scores = [];
    }

    function saveScores() {
      try {
        localStorage.setItem("agenatomy_eval_scores", JSON.stringify(scores));
      } catch {}
    }

    function renderScores() {
      scTbody.innerHTML = "";
      if (scores.length === 0) {
        const tr = el("tr");
        tr.innerHTML = `<td colspan="6" class="panel-sub">No candidates scored yet. Add a candidate above to track and export results.</td>`;
        scTbody.appendChild(tr);
        return;
      }
      scores.forEach((row, idx) => {
        const tr = el("tr");
        tr.innerHTML = `
          <td><strong>${escapeHtml(row.candidate)}</strong></td>
          <td>${Number(row.success).toFixed(1)}</td>
          <td>${Number(row.completeness).toFixed(1)}</td>
          <td>${row.fixes}</td>
          <td>$${Number(row.cost).toFixed(2)}</td>
          <td><button type="button" class="ctrl-btn ctrl-btn-sm" data-del="${idx}" aria-label="Remove score">×</button></td>
        `;
        tr.querySelector("[data-del]").addEventListener("click", () => {
          scores.splice(idx, 1);
          saveScores();
          renderScores();
        });
        scTbody.appendChild(tr);
      });
    }

    scForm.addEventListener("submit", (e) => {
      e.preventDefault();
      scores.push({
        candidate: candSelect.value,
        success: Number(document.getElementById("sc-success").value),
        completeness: Number(document.getElementById("sc-complete").value),
        fixes: parseInt(document.getElementById("sc-fixes").value, 10) || 0,
        cost: Number(document.getElementById("sc-cost").value) || 0,
      });
      saveScores();
      renderScores();
    });

    function downloadFile(filename, content, mime) {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }

    exportJsonBtn.addEventListener("click", () => {
      const payload = {
        exported_at: new Date().toISOString(),
        protocol_steps_completed: data.evaluation_protocol.map((s, i) => ({
          step: i + 1,
          completed: Boolean(checkedSteps[i]),
          description: s,
        })),
        candidate_scores: scores,
      };
      downloadFile("agenatomy-evaluation-scorecard.json", JSON.stringify(payload, null, 2), "application/json");
    });

    exportCsvBtn.addEventListener("click", () => {
      const header = "Candidate,Task Success (1-10),Completeness (1-10),Human Corrections,Total Cost (USD)\n";
      const rows = scores
        .map((r) => `"${String(r.candidate).replaceAll('"', '""')}",${r.success},${r.completeness},${r.fixes},${r.cost}`)
        .join("\n");
      downloadFile("agenatomy-evaluation-scorecard.csv", header + rows, "text/csv;charset=utf-8");
    });

    clearEvalBtn.addEventListener("click", () => {
      scores = [];
      checkedSteps = [];
      try {
        localStorage.removeItem("agenatomy_eval_scores");
        localStorage.removeItem("agenatomy_eval_checks");
      } catch {}
      protoList.querySelectorAll("input[type='checkbox']").forEach((c) => {
        c.checked = false;
      });
      updateEvalProgress();
      renderScores();
    });

    renderScores();
  }

  const concList = document.getElementById("conclusions-list");
  data.final_conclusions.forEach((c) => {
    const card = el("div", "sub-card");
    card.style.fontSize = "0.85rem";
    card.style.color = "var(--muted)";
    card.textContent = c;
    concList.appendChild(card);
  });
}

/* View 5: Timeline, Pricing & Sources */
function renderTimelineAndPricing(data) {
  const milestones = data.timeline;
  const provSelect = document.getElementById("timeline-provider");
  const legendEl = document.getElementById("timeline-legend");
  const wrap = document.getElementById("timeline-chart-wrap");
  const tooltip = document.getElementById("timeline-tooltip");

  [...new Set(milestones.map((m) => m.provider))].forEach((p) => {
    const opt = el("option", null, p);
    opt.value = p;
    provSelect.appendChild(opt);

    const item = el("span", "legend-item");
    item.innerHTML = `<i class="legend-dot" style="background:${PROVIDER_COLORS[p] || "#94a3b8"}"></i> ${escapeHtml(p)}`;
    legendEl.appendChild(item);
  });

  const minMs = Date.parse("2024-01-01");
  const maxMs = Date.parse("2027-01-01");

  function drawTimeline(filterProv) {
    const list = filterProv === "all" ? milestones : milestones.filter((m) => m.provider === filterProv);
    const leftMargin = 220;
    const rightMargin = 28;
    const topMargin = 18;
    const rowH = 22;
    const chartW = 920;
    const plotW = chartW - leftMargin - rightMargin;
    const chartH = topMargin + list.length * rowH + 34;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", `0 0 ${chartW} ${chartH}`);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Major AI model and agent release milestones (2024-2026)");

    ["2024-01-01", "2025-01-01", "2026-01-01", "2027-01-01"].forEach((dStr, i) => {
      const x = leftMargin + ((Date.parse(dStr) - minMs) / (maxMs - minMs)) * plotW;
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", x);
      line.setAttribute("x2", x);
      line.setAttribute("y1", topMargin);
      line.setAttribute("y2", chartH - 28);
      line.setAttribute("stroke", "rgba(139, 187, 146, 0.25)");
      line.setAttribute("stroke-dasharray", "3 3");
      svg.appendChild(line);

      if (i < 3) {
        const lbl = document.createElementNS(svgNS, "text");
        lbl.setAttribute("x", x);
        lbl.setAttribute("y", chartH - 10);
        lbl.setAttribute("text-anchor", "middle");
        lbl.setAttribute("font-size", "11");
        lbl.setAttribute("fill", "#a8cbb0");
        lbl.textContent = dStr.slice(0, 4);
        svg.appendChild(lbl);
      }
    });

    list.forEach((m, idx) => {
      const y = topMargin + idx * rowH + 11;
      const x = leftMargin + ((Date.parse(m.date) - minMs) / (maxMs - minMs)) * plotW;
      const color = PROVIDER_COLORS[m.provider] || "#94a3b8";

      const g = document.createElementNS(svgNS, "g");
      g.style.cursor = "pointer";

      const stem = document.createElementNS(svgNS, "line");
      stem.setAttribute("x1", leftMargin);
      stem.setAttribute("x2", x);
      stem.setAttribute("y1", y);
      stem.setAttribute("y2", y);
      stem.setAttribute("stroke", color);
      stem.setAttribute("stroke-opacity", "0.45");
      stem.setAttribute("stroke-width", "1.5");
      g.appendChild(stem);

      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", leftMargin - 10);
      label.setAttribute("y", y + 4);
      label.setAttribute("text-anchor", "end");
      label.setAttribute("font-size", "11");
      label.setAttribute("fill", "#f2f8f4");
      label.textContent = m.name;
      g.appendChild(label);

      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", x);
      dot.setAttribute("cy", y);
      dot.setAttribute("r", "5");
      dot.setAttribute("fill", color);
      g.appendChild(dot);

      const tipHtml = `
        <strong>${escapeHtml(m.name)}</strong><br>
        Provider: ${escapeHtml(m.provider)}<br>
        First public release: <strong style="color:#8BBB92">${escapeHtml(m.date)}</strong><br>
        Category: ${escapeHtml(m.category)}
      `;

      g.addEventListener("mouseenter", (e) => {
        dot.setAttribute("r", "7");
        showTooltip(tooltip, tipHtml, e);
      });
      g.addEventListener("mousemove", (e) => showTooltip(tooltip, tipHtml, e));
      g.addEventListener("mouseleave", () => {
        dot.setAttribute("r", "5");
        hideTooltip(tooltip);
      });

      svg.appendChild(g);
    });

    wrap.innerHTML = "";
    wrap.appendChild(svg);
  }

  provSelect.addEventListener("change", () => drawTimeline(provSelect.value));
  drawTimeline("all");

  // Pricing
  document.getElementById("price-warning").textContent = `Price comparison warning: ${data.price_snapshot.warning}`;
  const filterEl = document.getElementById("price-type-filter");
  const tbody = document.getElementById("pricing-tbody");

  function drawPricing() {
    const t = filterEl.value;
    const rows = t === "all" ? data.price_snapshot.items : data.price_snapshot.items.filter((i) => i.type === t);
    tbody.innerHTML = "";
    rows.forEach((item) => {
      const tr = el("tr");
      tr.innerHTML = `
        <td><strong>${escapeHtml(item.product)}</strong></td>
        <td>${escapeHtml(item.unit)}</td>
        <td><strong style="color:var(--cyan)">${escapeHtml(item.price)}</strong></td>
        <td>${escapeHtml(item.notes)}</td>
        <td>${escapeHtml(item.source)}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  filterEl.addEventListener("change", drawPricing);
  drawPricing();

  document.getElementById("research-limitations").textContent = data.meta.research_limitations;
  const srcList = document.getElementById("sources-list");
  data.sources.forEach((src) => {
    const li = el("li");
    li.innerHTML = `<strong>${escapeHtml(src.title)}</strong> — ${escapeHtml(src.supports)} — <a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(src.url)}</a>`;
    srcList.appendChild(li);
  });
}

/* Background Video & Blur Controls with localStorage persistence (#6) */
function setupBackgroundControls() {
  const videoEl = document.getElementById("bg-video");
  const videoBtn = document.getElementById("toggle-video-btn");
  const blurBtn = document.getElementById("toggle-blur-btn");
  if (!videoEl || !videoBtn || !blurBtn) return;

  const videos = ["/videos/HACKPULSE.mp4", "/videos/HACKPULSE1.mp4"];
  const blurSteps = [6, 14, 24, 0];

  let videoIdx = 0;
  let blurIdx = 0;

  try {
    const savedVideo = parseInt(localStorage.getItem("agenatomy_video_idx") ?? "0", 10);
    const savedBlur = parseInt(localStorage.getItem("agenatomy_blur_idx") ?? "0", 10);
    if (savedVideo >= 0 && savedVideo < videos.length) videoIdx = savedVideo;
    if (savedBlur >= 0 && savedBlur < blurSteps.length) blurIdx = savedBlur;
  } catch {}

  function applyVideo(autoPlay) {
    if (videoEl.getAttribute("src") !== videos[videoIdx]) {
      videoEl.src = videos[videoIdx];
      videoEl.load();
    }
    if (autoPlay) videoEl.play().catch(() => {});
    videoBtn.textContent = `Video: ${videoIdx + 1} / ${videos.length}`;
  }

  function applyBlur() {
    const px = blurSteps[blurIdx];
    document.documentElement.style.setProperty("--video-blur", `${px}px`);
    blurBtn.textContent = px === 0 ? "Blur: Off" : `Blur: ${px}px`;
  }

  videoBtn.addEventListener("click", () => {
    videoIdx = (videoIdx + 1) % videos.length;
    try {
      localStorage.setItem("agenatomy_video_idx", String(videoIdx));
    } catch {}
    applyVideo(true);
  });

  blurBtn.addEventListener("click", () => {
    blurIdx = (blurIdx + 1) % blurSteps.length;
    try {
      localStorage.setItem("agenatomy_blur_idx", String(blurIdx));
    } catch {}
    applyBlur();
  });

  applyVideo(false);
  applyBlur();
}

/* Global Quick Search (#4) */
function setupGlobalSearch(data) {
  const modal = document.getElementById("search-modal");
  const openBtn = document.getElementById("open-search-btn");
  const closeBtn = document.getElementById("close-search-btn");
  const input = document.getElementById("global-search-input");
  const resultsEl = document.getElementById("global-search-results");
  if (!modal || !openBtn || !input || !resultsEl) return;

  const index = [];
  data.ranking.items.forEach((item) => {
    index.push({
      title: `#${item.rank} ${item.agent}`,
      sub: item.best_use,
      tag: "Ranking",
      view: "rankings",
    });
  });
  data.providers.forEach((prov, pIdx) => {
    prov.models.forEach((m) => {
      index.push({
        title: m.version,
        sub: `${prov.short_name} • ${m.best_at} • ${m.context}`,
        tag: "Model",
        view: "models",
        onJump: () => selectProviderTab(pIdx),
      });
    });
  });
  data.platforms.forEach((p) => {
    index.push({
      title: p.name,
      sub: `${p.category} • ${p.best_at} • ${p.capabilities}`,
      tag: "Platform",
      view: "models",
    });
  });
  data.capability_map.forEach((c) => {
    index.push({
      title: c.work_type,
      sub: `Start: ${c.best_starting}`,
      tag: "Work Fit",
      view: "teams",
    });
  });
  data.timeline.forEach((t) => {
    index.push({
      title: `${t.name} (${t.date})`,
      sub: `${t.provider} • ${t.category}`,
      tag: "Timeline",
      view: "timeline",
    });
  });

  function renderResults(query) {
    const q = query.trim().toLowerCase();
    const matches = (q ? index.filter((i) => `${i.title} ${i.sub} ${i.tag}`.toLowerCase().includes(q)) : index).slice(0, 20);
    resultsEl.innerHTML = "";
    if (matches.length === 0) {
      resultsEl.appendChild(el("p", "panel-sub", "No matching models, platforms, or milestones found."));
      return;
    }
    matches.forEach((m) => {
      const btn = el("button", "search-item");
      btn.type = "button";
      btn.innerHTML = `
        <div>
          <strong>${escapeHtml(m.title)}</strong>
          <small>${escapeHtml(m.sub)}</small>
        </div>
        <span class="badge">${escapeHtml(m.tag)}</span>
      `;
      btn.addEventListener("click", () => {
        modal.close();
        switchDashboardView(m.view);
        if (m.onJump) m.onJump();
      });
      resultsEl.appendChild(btn);
    });
  }

  function openSearch() {
    modal.showModal();
    input.value = "";
    renderResults("");
    input.focus();
  }

  openBtn.addEventListener("click", openSearch);
  closeBtn.addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
  input.addEventListener("input", () => renderResults(input.value));

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.open) modal.close();
      else openSearch();
    }
  });
}

/* 3D Motion, Scroll-Driven Effects & Interactive Polish */
function setupMotionAnd3D() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  // 1. KPI Count-Up Animation
  document.querySelectorAll(".kpi-num").forEach((elNum) => {
    const target = parseInt(elNum.textContent, 10);
    if (Number.isNaN(target)) return;
    const start = performance.now();
    const dur = 750;
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      elNum.textContent = String(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });

  // 2. Liquid Glass Cursor Specular Glare + Page-Wide Reactive Field + Venom Tendril Engine
  setupVenomSymbioteEngine();

  document.querySelectorAll(".panel-card, .kpi-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", `${x.toFixed(1)}%`);
      card.style.setProperty("--my", `${y.toFixed(1)}%`);
    });
  });

  const isoCard = document.querySelector(".center-anatomy");
  const isoWrap = document.getElementById("iso-svg-wrap");
  if (isoCard && isoWrap) {
    isoCard.addEventListener("pointermove", (e) => {
      const rect = isoCard.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      isoWrap.style.transform = `rotateY(${(nx * 16).toFixed(2)}deg) rotateX(${(-ny * 14).toFixed(2)}deg)`;
    });
    isoCard.addEventListener("pointerleave", () => {
      isoWrap.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  // 3. Scroll-Driven 3D Reveal via IntersectionObserver
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
  );

  document.querySelectorAll(".panel-card").forEach((card) => {
    card.classList.add("scroll-3d");
    observer.observe(card);
  });

  // 4. Scroll-Linked Subtle 3D Depth Parallax on Background Video
  const bgVideo = document.getElementById("bg-video");
  if (bgVideo) {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const sy = Math.min(window.scrollY, 900);
          const scale = 1.06 + sy * 0.00008;
          const ty = -sy * 0.03;
          bgVideo.style.transform = `scale(${scale.toFixed(4)}) translateY(${ty.toFixed(1)}px)`;
          ticking = false;
        });
      },
      { passive: true }
    );
  }
}

/* Interactive Before & After Hero */
function setupBeforeAfterHero() {
  const stage = document.getElementById("ba-stage");
  const divider = document.getElementById("ba-divider");
  if (!stage || !divider) return;

  let pos = 50;
  let dragging = false;

  function setPos(pct) {
    pos = Math.max(5, Math.min(95, pct));
    stage.style.setProperty("--ba-pos", `${pos}%`);
    divider.setAttribute("aria-valuenow", String(Math.round(pos)));
  }

  function updateFromClientX(clientX) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return;
    setPos(((clientX - rect.left) / rect.width) * 100);
  }

  divider.addEventListener("pointerdown", (e) => {
    dragging = true;
    divider.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });

  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    dragging = true;
    updateFromClientX(e.clientX);
  });

  window.addEventListener("pointermove", (e) => {
    if (dragging) updateFromClientX(e.clientX);
  });

  window.addEventListener("pointerup", () => {
    dragging = false;
  });

  divider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPos(pos - 5);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPos(pos + 5);
    }
  });

  document.querySelectorAll("[data-ba]").forEach((btn) => {
    btn.addEventListener("click", () => setPos(Number(btn.dataset.ba)));
  });

  setPos(50);
}

/* Venom Symbiote Tendril Engine + Page-Wide Cursor Reaction */
function setupVenomSymbioteEngine() {
  const canvas = document.getElementById("venom-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0;
  let h = 0;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  const pointer = { x: -9999, y: -9999, active: false, vx: 0, vy: 0 };
  let activeMagnetBtn = null;
  let tickTime = 0;

  const bgVideo = document.getElementById("bg-video");

  window.addEventListener("pointermove", (e) => {
    pointer.vx = e.clientX - pointer.x;
    pointer.vy = e.clientY - pointer.y;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;

    const btn = e.target.closest("button");
    if (btn) {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty("--vx", `${(e.clientX - r.left).toFixed(1)}px`);
      btn.style.setProperty("--vy", `${(e.clientY - r.top).toFixed(1)}px`);
    }

    // Rest of the page reacts to cursor movement (global parallax + card glare)
    const nx = pointer.x / Math.max(1, w) - 0.5;
    const ny = pointer.y / Math.max(1, h) - 0.5;
    if (bgVideo) {
      const sy = Math.min(window.scrollY, 900);
      const scale = 1.07 + sy * 0.00008;
      bgVideo.style.transform = `scale(${scale.toFixed(4)}) translate3d(${(-nx * 18).toFixed(1)}px, ${(-ny * 14 - sy * 0.03).toFixed(1)}px, 0)`;
    }
  });

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
    if (activeMagnetBtn) {
      activeMagnetBtn.style.transform = "";
      activeMagnetBtn = null;
    }
  });

  function drawTendril(x1, y1, x2, y2, seed, reach) {
    const mx = (x1 + x2) * 0.5;
    const my = (y1 + y2) * 0.5;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy) || 1;
    const nx = -dy / dist;
    const ny = dx / dist;

    const wave1 = Math.sin(tickTime * 0.08 + seed) * (14 + dist * 0.12);
    const wave2 = Math.cos(tickTime * 0.06 + seed * 1.7) * (10 + dist * 0.08);

    const cx1 = x1 + dx * 0.33 + nx * wave1;
    const cy1 = y1 + dy * 0.33 + ny * wave1;
    const cx2 = x1 + dx * 0.68 + nx * wave2;
    const cy2 = y1 + dy * 0.68 + ny * wave2;

    const tx = x1 + (x2 - x1) * reach;
    const ty = y1 + (y2 - y1) * reach;

    // Outer dark symbiote body
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.bezierCurveTo(cx1, cy1, cx2, cy2, tx, ty);
    ctx.strokeStyle = "rgba(9, 35, 40, 0.85)";
    ctx.lineWidth = 4.5 * reach;
    ctx.lineCap = "round";
    ctx.stroke();

    // Inner glowing emerald-mint vein
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.bezierCurveTo(cx1, cy1, cx2, cy2, tx, ty);
    ctx.strokeStyle = "rgba(139, 187, 146, 0.88)";
    ctx.lineWidth = 1.6 * reach;
    ctx.stroke();

    // Grab tip node on cursor
    if (reach > 0.6) {
      ctx.beginPath();
      ctx.arc(tx, ty, 3.2 * reach, 0, Math.PI * 2);
      ctx.fillStyle = "#8BBB92";
      ctx.fill();
    }
  }

  function frame() {
    tickTime += 1;
    ctx.clearRect(0, 0, w, h);

    if (pointer.active) {
      // Subtle symbiote cursor aura
      const aura = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 44);
      aura.addColorStop(0, "rgba(139, 187, 146, 0.22)");
      aura.addColorStop(0.5, "rgba(42, 131, 95, 0.12)");
      aura.addColorStop(1, "rgba(9, 35, 40, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 44, 0, Math.PI * 2);
      ctx.fill();

      // Find visible clickable buttons near the cursor (within 165px)
      const buttons = document.querySelectorAll("button");
      let closestBtn = null;
      let closestDist = 165;

      buttons.forEach((btn) => {
        if (btn.offsetParent === null) return;
        const r = btn.getBoundingClientRect();
        const cx = Math.max(r.left, Math.min(pointer.x, r.right));
        const cy = Math.max(r.top, Math.min(pointer.y, r.bottom));
        const d = Math.hypot(pointer.x - cx, pointer.y - cy);

        if (d < 155) {
          const reach = Math.min(1, (155 - d) / 100);
          // Grow 3 organic tendrils from the button perimeter toward the cursor
          for (let t = 0; t < 3; t++) {
            const angle = (t - 1) * 0.45 + Math.atan2(pointer.y - (r.top + r.height / 2), pointer.x - (r.left + r.width / 2));
            const anchorX = Math.max(r.left, Math.min(r.right, r.left + r.width / 2 + Math.cos(angle) * (r.width * 0.45)));
            const anchorY = Math.max(r.top, Math.min(r.bottom, r.top + r.height / 2 + Math.sin(angle) * (r.height * 0.45)));
            drawTendril(anchorX, anchorY, pointer.x, pointer.y, t * 2.1 + r.left * 0.01, reach);
          }
        }

        if (d < closestDist) {
          closestDist = d;
          closestBtn = btn;
        }
      });

      // Magnetic pull on the closest button
      if (activeMagnetBtn && activeMagnetBtn !== closestBtn) {
        activeMagnetBtn.style.transform = "";
      }
      if (closestBtn && closestDist < 95) {
        const r = closestBtn.getBoundingClientRect();
        const pullX = Math.max(-7, Math.min(7, (pointer.x - (r.left + r.width / 2)) * 0.08));
        const pullY = Math.max(-5, Math.min(5, (pointer.y - (r.top + r.height / 2)) * 0.08));
        closestBtn.style.transform = `translate3d(${pullX.toFixed(1)}px, ${pullY.toFixed(1)}px, 0) scale(1.03)`;
        activeMagnetBtn = closestBtn;
      } else if (activeMagnetBtn) {
        activeMagnetBtn.style.transform = "";
        activeMagnetBtn = null;
      }
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

async function init() {
  setupBeforeAfterHero();
  setupBackgroundControls();
  setupViewNavigation();
  try {
    const resp = await fetch("/api/report");
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    reportData = await resp.json();

    renderOverview(reportData);
    renderRanking(reportData);
    renderModelsAndPlatforms(reportData);
    renderTeamsAndProtocol(reportData);
    renderTimelineAndPricing(reportData);
    setupGlobalSearch(reportData);
    setupMotionAnd3D();
  } catch (err) {
    document.getElementById("dashboard-main").innerHTML = `
      <div class="panel-card">
        <h2>Unable to load dashboard data</h2>
        <p>${escapeHtml(err.message)}</p>
      </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", init);
