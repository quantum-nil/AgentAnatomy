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

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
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
  document.getElementById("footer-disclaimer").textContent = data.meta.disclaimer;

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

  // Vertical rose spine + animated data-flow pulse particles
  const spine = document.createElementNS(svgNS, "line");
  spine.setAttribute("x1", "260");
  spine.setAttribute("x2", "260");
  spine.setAttribute("y1", "28");
  spine.setAttribute("y2", "285");
  spine.setAttribute("stroke", "#CB7087");
  spine.setAttribute("stroke-opacity", "0.45");
  spine.setAttribute("stroke-width", "2");
  spine.setAttribute("stroke-dasharray", "4 4");
  svg.appendChild(spine);

  [0, 1.1].forEach((beginSec) => {
    const pulse = document.createElementNS(svgNS, "circle");
    pulse.setAttribute("cx", "260");
    pulse.setAttribute("r", "4");
    pulse.setAttribute("fill", "#CB7087");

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

  const slabGroups = {};

  function selectLayer(layerIdx) {
    const layer = layers[layerIdx];
    Object.entries(slabGroups).forEach(([idx, refs]) => {
      const active = Number(idx) === layerIdx;
      refs.group.classList.toggle("is-active", active);
      refs.top.setAttribute("fill", active ? "#CB7087" : "#FFD6DC");
      refs.top.setAttribute("stroke", active ? "#9e445c" : "#CB7087");
      refs.top.setAttribute("stroke-width", active ? "2.2" : "1.3");
      refs.left.setAttribute("fill", active ? "#b55a71" : "#EDBECA");
      refs.right.setAttribute("fill", active ? "#9e445c" : "#dfa3b3");
      refs.label.setAttribute("fill", active ? "#ffffff" : "#2c111a");
      refs.sub.setAttribute("fill", active ? "#FFF1E4" : "#6e4452");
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
    left.setAttribute("stroke", "#CB7087");

    // Right extruded face
    const right = document.createElementNS(svgNS, "polygon");
    right.setAttribute(
      "points",
      `260,${cy + dy} ${260 + dx},${cy} ${260 + dx},${cy + depth} 260,${cy + dy + depth}`
    );
    right.setAttribute("stroke", "#CB7087");

    const label = document.createElementNS(svgNS, "text");
    label.setAttribute("x", "260");
    label.setAttribute("y", cy - 2);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("fill", "#2c111a");
    label.setAttribute("font-size", "12.5");
    label.setAttribute("font-weight", "800");
    label.textContent = layer.layer.toUpperCase();

    const sub = document.createElementNS(svgNS, "text");
    sub.setAttribute("x", "260");
    sub.setAttribute("y", cy + 14);
    sub.setAttribute("text-anchor", "middle");
    sub.setAttribute("fill", "#6e4452");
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

/* View 2: Rankings & Grouped Horizontal Bar Chart */
function renderRanking(data) {
  const r = data.ranking;
  document.getElementById("scoring-model").textContent = r.scoring_model;
  document.getElementById("cost-note").textContent = r.cost_note;
  document.getElementById("how-to-read").textContent = `How to read the ranking: ${r.how_to_read}`;

  const sortSelect = document.getElementById("ranking-sort");
  const chartWrap = document.getElementById("ranking-chart-wrap");
  const tooltip = document.getElementById("ranking-tooltip");
  const tbody = document.getElementById("ranking-tbody");

  function drawRanking(sortBy) {
    const items = [...r.items].sort((a, b) => {
      if (sortBy === "rank") return a.rank - b.rank;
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
      line.setAttribute("stroke", tick === 0 ? "#CB7087" : "#EDBECA");
      line.setAttribute("stroke-width", "1");
      svg.appendChild(line);

      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", x);
      label.setAttribute("y", chartH - 10);
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("font-size", "11");
      label.setAttribute("fill", "#6e4452");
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
      text.setAttribute("fill", "#2c111a");
      text.textContent = `#${item.rank} ${item.agent}`;
      g.appendChild(text);

      const impBar = document.createElementNS(svgNS, "rect");
      impBar.setAttribute("class", "svg-bar-anim");
      impBar.setAttribute("x", leftMargin);
      impBar.setAttribute("y", y + 5);
      impBar.setAttribute("width", (item.importance / 10) * plotW);
      impBar.setAttribute("height", 11);
      impBar.setAttribute("rx", "2");
      impBar.setAttribute("fill", "#CB7087");
      impBar.style.animationDelay = `${idx * 25}ms`;
      g.appendChild(impBar);

      const valBar = document.createElementNS(svgNS, "rect");
      valBar.setAttribute("class", "svg-bar-anim");
      valBar.setAttribute("x", leftMargin);
      valBar.setAttribute("y", y + 18);
      valBar.setAttribute("width", (item.value_for_cost / 10) * plotW);
      valBar.setAttribute("height", 11);
      valBar.setAttribute("rx", "2");
      valBar.setAttribute("fill", "#d97724");
      valBar.style.animationDelay = `${idx * 25 + 60}ms`;
      g.appendChild(valBar);

      const tipHtml = `
        <strong>#${item.rank} ${escapeHtml(item.agent)}</strong><br>
        Importance (60%): ${item.importance.toFixed(1)} | Value/Cost (40%): ${item.value_for_cost.toFixed(1)}<br>
        Weighted Score: <strong style="color:#FFD6DC">${item.weighted_score.toFixed(2)}</strong><br>
        <span style="opacity:0.9">${escapeHtml(item.best_use)}</span>
      `;

      g.addEventListener("mouseenter", (e) => {
        hoverBg.setAttribute("fill", "rgba(255, 214, 220, 0.45)");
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
      tr.innerHTML = `
        <td><strong>#${item.rank}</strong></td>
        <td><strong>${escapeHtml(item.agent)}</strong></td>
        <td>${item.importance.toFixed(1)}</td>
        <td>${item.value_for_cost.toFixed(1)}</td>
        <td><span class="score-pill">${item.weighted_score.toFixed(2)}</span></td>
        <td>${escapeHtml(item.best_use)}</td>
        <td>${escapeHtml(item.caveat)}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  sortSelect.addEventListener("change", () => drawRanking(sortSelect.value));
  drawRanking("rank");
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
  }

  data.providers.forEach((prov, idx) => {
    const btn = el("button", "tab-btn", prov.short_name);
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.addEventListener("click", () => selectProvider(idx));
    tabsEl.appendChild(btn);
  });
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

/* View 4: Teams, Capabilities, Safeguards & Protocol */
function renderTeamsAndProtocol(data) {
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
  data.evaluation_protocol.forEach((step, idx) => {
    const li = el("li", "protocol-item");
    li.innerHTML = `
      <label>
        <input type="checkbox">
        <span><strong>${idx + 1}.</strong> ${escapeHtml(step)}</span>
      </label>
    `;
    protoList.appendChild(li);
  });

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
      line.setAttribute("stroke", "#EDBECA");
      line.setAttribute("stroke-dasharray", "3 3");
      svg.appendChild(line);

      if (i < 3) {
        const lbl = document.createElementNS(svgNS, "text");
        lbl.setAttribute("x", x);
        lbl.setAttribute("y", chartH - 10);
        lbl.setAttribute("text-anchor", "middle");
        lbl.setAttribute("font-size", "11");
        lbl.setAttribute("fill", "#6e4452");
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
      label.setAttribute("fill", "#2c111a");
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
        First public release: <strong style="color:#FFD6DC">${escapeHtml(m.date)}</strong><br>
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

/* Background Video & Blur Controls */
function setupBackgroundControls() {
  const videoEl = document.getElementById("bg-video");
  const videoBtn = document.getElementById("toggle-video-btn");
  const blurBtn = document.getElementById("toggle-blur-btn");
  if (!videoEl || !videoBtn || !blurBtn) return;

  const videos = ["/videos/HACKPULSE.mp4", "/videos/HACKPULSE1.mp4"];
  let videoIdx = 0;

  const blurSteps = [6, 14, 24, 0];
  let blurIdx = 0;

  function applyBlur() {
    const px = blurSteps[blurIdx];
    document.documentElement.style.setProperty("--video-blur", `${px}px`);
    blurBtn.textContent = px === 0 ? "Blur: Off" : `Blur: ${px}px`;
  }

  videoBtn.addEventListener("click", () => {
    videoIdx = (videoIdx + 1) % videos.length;
    videoEl.src = videos[videoIdx];
    videoEl.load();
    videoEl.play().catch(() => {});
    videoBtn.textContent = `Video: ${videoIdx + 1} / ${videos.length}`;
  });

  blurBtn.addEventListener("click", () => {
    blurIdx = (blurIdx + 1) % blurSteps.length;
    applyBlur();
  });

  applyBlur();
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

  // 2. Liquid Glass Cursor Specular Glare + Subtle 3D Tilt on Isometric Stage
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

async function init() {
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
