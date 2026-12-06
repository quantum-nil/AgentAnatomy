/* Vanilla JS frontend for The AI Agent Landscape */

const PROVIDER_COLORS = {
  OpenAI: "#2563eb",
  Anthropic: "#d97706",
  Google: "#059669",
  xAI: "#374151",
  DeepSeek: "#7c3aed",
  Mistral: "#db2777",
  Meta: "#0891b2",
  Cursor: "#475569",
  Replit: "#16a34a",
  Manus: "#9333ea",
  Midjourney: "#be185d",
};

let reportData = null;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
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

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/* 1. Hero & Quick Finder */
function renderHero(data) {
  document.getElementById("hero-title").textContent = data.meta.title;
  document.getElementById("hero-subtitle").textContent = data.meta.subtitle;
  document.getElementById("hero-scope").textContent = `Scope: ${data.meta.scope}`;
  document.getElementById("exec-lead").textContent = data.executive_summary.lead;
  document.getElementById("exec-summary").textContent = data.executive_summary.summary;
  document.getElementById("footer-disclaimer").textContent = data.meta.disclaimer;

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
}

/* 2. Base Principle */
function renderPrinciple(data) {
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

  const stackEl = document.getElementById("layer-stack");
  const inspectorEl = document.getElementById("layer-inspector");

  function selectLayer(idx) {
    const layer = p.layers[idx];
    stackEl.querySelectorAll(".layer-tab").forEach((t, i) => {
      t.setAttribute("aria-selected", i === idx ? "true" : "false");
    });
    inspectorEl.innerHTML = `
      <h3>${escapeHtml(layer.layer)} — ${escapeHtml(layer.role)}</h3>
      <p>${escapeHtml(layer.detail)}</p>
      <div class="inspector-meta">
        <div class="inspector-box">
          <span>What it contributes</span>
          ${escapeHtml(layer.contributes)}
        </div>
        <div class="inspector-box">
          <span>Examples from report</span>
          ${escapeHtml(layer.example)}
        </div>
      </div>
    `;
  }

  p.layers.forEach((layer, idx) => {
    const btn = el("button", "layer-tab");
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.innerHTML = `
      <div class="layer-tab-title">
        <span>${escapeHtml(layer.layer)}</span>
        <span class="layer-tab-role">${escapeHtml(layer.role)}</span>
      </div>
      <div class="layer-tab-sub">${escapeHtml(layer.contributes)}</div>
    `;
    btn.addEventListener("click", () => selectLayer(idx));
    stackEl.appendChild(btn);
  });

  selectLayer(0);
}

/* 3. Ranking & Grouped Bar Chart */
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

    // Render SVG horizontal grouped bar chart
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

    // Gridlines 0, 2, 4, 6, 8, 10
    [0, 2, 4, 6, 8, 10].forEach((tick) => {
      const x = leftMargin + (tick / 10) * plotW;
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", x);
      line.setAttribute("x2", x);
      line.setAttribute("y1", topMargin);
      line.setAttribute("y2", chartH - 28);
      line.setAttribute("stroke", tick === 0 ? "#334155" : "#dce3ec");
      line.setAttribute("stroke-width", "1");
      svg.appendChild(line);

      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", x);
      label.setAttribute("y", chartH - 10);
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("font-size", "11");
      label.setAttribute("fill", "#526071");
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
      text.setAttribute("fill", "#1c2430");
      text.textContent = `#${item.rank} ${item.agent}`;
      g.appendChild(text);

      const impBar = document.createElementNS(svgNS, "rect");
      impBar.setAttribute("x", leftMargin);
      impBar.setAttribute("y", y + 5);
      impBar.setAttribute("width", (item.importance / 10) * plotW);
      impBar.setAttribute("height", 11);
      impBar.setAttribute("rx", "2");
      impBar.setAttribute("fill", "#1f77b4");
      g.appendChild(impBar);

      const valBar = document.createElementNS(svgNS, "rect");
      valBar.setAttribute("x", leftMargin);
      valBar.setAttribute("y", y + 18);
      valBar.setAttribute("width", (item.value_for_cost / 10) * plotW);
      valBar.setAttribute("height", 11);
      valBar.setAttribute("rx", "2");
      valBar.setAttribute("fill", "#ff7f0e");
      g.appendChild(valBar);

      const tipHtml = `
        <strong>#${item.rank} ${escapeHtml(item.agent)}</strong><br>
        Importance (60%): ${item.importance.toFixed(1)} | Value/Cost (40%): ${item.value_for_cost.toFixed(1)}<br>
        Weighted Score: <strong>${item.weighted_score.toFixed(2)}</strong><br>
        <span style="opacity:0.9">${escapeHtml(item.best_use)}</span>
      `;

      g.addEventListener("mouseenter", (e) => {
        hoverBg.setAttribute("fill", "#eef4fb");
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

    // Render table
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

/* 4. Models by Provider */
function renderProviders(data) {
  const tabsEl = document.getElementById("provider-tabs");
  const panelEl = document.getElementById("provider-panel");

  function selectProvider(idx) {
    const prov = data.providers[idx];
    tabsEl.querySelectorAll(".tab-btn").forEach((b, i) => {
      b.setAttribute("aria-selected", i === idx ? "true" : "false");
    });

    const notesHtml = prov.agent_notes.map((n) => `<p>${escapeHtml(n)}</p>`).join("");
    const rowsHtml = prov.models
      .map((m) => {
        const costText =
          m.input_cost === m.output_cost
            ? escapeHtml(m.input_cost)
            : `${escapeHtml(m.input_cost)} / ${escapeHtml(m.output_cost)}`;
        return `
      <tr>
        <td><strong>${escapeHtml(m.version)}</strong><div class="muted small">${escapeHtml(m.release)}</div></td>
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
      <h3>${escapeHtml(prov.name)}</h3>
      <p>${escapeHtml(prov.summary)}</p>
      <div class="table-wrap" style="margin: 1rem 0;">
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
      <div class="callout callout-info">${notesHtml}</div>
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
}

/* 5. Platforms & Specialist Media */
function renderPlatforms(data) {
  const searchEl = document.getElementById("platform-search");
  const catEl = document.getElementById("platform-category");
  const tbody = document.getElementById("platforms-tbody");

  const categories = [...new Set(data.platforms.map((p) => p.category))];
  categories.forEach((c) => {
    const opt = el("option", null, c);
    opt.value = c;
    catEl.appendChild(opt);
  });

  function draw() {
    const q = searchEl.value.trim().toLowerCase();
    const cat = catEl.value;
    const filtered = data.platforms.filter((p) => {
      const matchCat = cat === "all" || p.category === cat;
      const hay = `${p.name} ${p.best_at} ${p.capabilities} ${p.cost} ${p.fit}`.toLowerCase();
      const matchQ = !q || hay.includes(q);
      return matchCat && matchQ;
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

  searchEl.addEventListener("input", draw);
  catEl.addEventListener("change", draw);
  draw();

  const mediaGrid = document.getElementById("media-grid");
  data.specialist_media.forEach((m) => {
    const card = el("article", "card media-card");
    card.innerHTML = `
      <h4>${escapeHtml(m.product)}</h4>
      <p><strong>Best at:</strong> ${escapeHtml(m.best_at)}</p>
      <p>${escapeHtml(m.offers)}</p>
      <p class="muted small"><strong>Cost / caveat:</strong> ${escapeHtml(m.caveat)}</p>
    `;
    mediaGrid.appendChild(card);
  });
}

/* 6. Capabilities & Combinations */
function renderCapabilities(data) {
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

  const comboGrid = document.getElementById("combo-grid");
  data.practical_combinations.forEach((c) => {
    const card = el("article", "card combo-card");
    const stepsHtml = c.steps
      .map((s, idx) => `<span class="combo-step">${escapeHtml(s)}</span>${idx < c.steps.length - 1 ? '<span class="loop-arrow">→</span>' : ""}`)
      .join("");
    card.innerHTML = `
      <h4>${escapeHtml(c.workflow)}</h4>
      <div class="combo-steps">${stepsHtml}</div>
      <p class="muted small">${escapeHtml(c.why)}</p>
    `;
    comboGrid.appendChild(card);
  });
}

/* 7. Release Timeline Chart (2024–2026) */
function renderTimeline(data) {
  const milestones = data.timeline;
  const provSelect = document.getElementById("timeline-provider");
  const legendEl = document.getElementById("timeline-legend");
  const wrap = document.getElementById("timeline-chart-wrap");
  const tooltip = document.getElementById("timeline-tooltip");

  const providers = [...new Set(milestones.map((m) => m.provider))];
  providers.forEach((p) => {
    const opt = el("option", null, p);
    opt.value = p;
    provSelect.appendChild(opt);

    const item = el("span", "legend-item");
    item.innerHTML = `<i class="legend-dot" style="background:${PROVIDER_COLORS[p] || "#475569"}"></i> ${escapeHtml(p)}`;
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
      line.setAttribute("stroke", "#dce3ec");
      line.setAttribute("stroke-dasharray", "3 3");
      svg.appendChild(line);

      if (i < 3) {
        const lbl = document.createElementNS(svgNS, "text");
        lbl.setAttribute("x", x);
        lbl.setAttribute("y", chartH - 10);
        lbl.setAttribute("text-anchor", "middle");
        lbl.setAttribute("font-size", "11");
        lbl.setAttribute("fill", "#526071");
        lbl.textContent = dStr.slice(0, 4);
        svg.appendChild(lbl);
      }
    });

    list.forEach((m, idx) => {
      const y = topMargin + idx * rowH + 11;
      const x = leftMargin + ((Date.parse(m.date) - minMs) / (maxMs - minMs)) * plotW;
      const color = PROVIDER_COLORS[m.provider] || "#475569";

      const g = document.createElementNS(svgNS, "g");
      g.style.cursor = "pointer";

      const stem = document.createElementNS(svgNS, "line");
      stem.setAttribute("x1", leftMargin);
      stem.setAttribute("x2", x);
      stem.setAttribute("y1", y);
      stem.setAttribute("y2", y);
      stem.setAttribute("stroke", color);
      stem.setAttribute("stroke-opacity", "0.28");
      stem.setAttribute("stroke-width", "1.5");
      g.appendChild(stem);

      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", leftMargin - 10);
      label.setAttribute("y", y + 4);
      label.setAttribute("text-anchor", "end");
      label.setAttribute("font-size", "11");
      label.setAttribute("fill", "#1c2430");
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
        First public release: <strong>${escapeHtml(m.date)}</strong><br>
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
}

/* 8. Pricing, Safeguards, Protocol, Conclusions & Sources */
function renderPricingAndProtocol(data) {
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
        <td><strong>${escapeHtml(item.price)}</strong></td>
        <td>${escapeHtml(item.notes)}</td>
        <td>${escapeHtml(item.source)}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  filterEl.addEventListener("change", drawPricing);
  drawPricing();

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
    concList.appendChild(el("p", null, c));
  });

  document.getElementById("research-limitations").textContent = data.meta.research_limitations;
  const srcList = document.getElementById("sources-list");
  data.sources.forEach((src) => {
    const li = el("li");
    li.innerHTML = `<strong>${escapeHtml(src.title)}</strong> — ${escapeHtml(src.supports)} — <a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(src.url)}</a>`;
    srcList.appendChild(li);
  });
}

async function init() {
  try {
    const resp = await fetch("/api/report");
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    reportData = await resp.json();

    renderHero(reportData);
    renderPrinciple(reportData);
    renderRanking(reportData);
    renderProviders(reportData);
    renderPlatforms(reportData);
    renderCapabilities(reportData);
    renderTimeline(reportData);
    renderPricingAndProtocol(reportData);
  } catch (err) {
    document.getElementById("main-content").innerHTML = `
      <div class="container section">
        <div class="card callout-warn">
          <h2>Unable to load report data</h2>
          <p>${escapeHtml(err.message)}</p>
        </div>
      </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", init);
