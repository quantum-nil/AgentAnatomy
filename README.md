# AGENATOMY

**The Agent Anatomy that builds future.**

An interactive **liquid-glass 3D dashboard** built with **Python, vanilla JavaScript, HTML, and CSS** that breaks down how modern AI agents work, how they rank on **Importance × Value-for-Cost**, and which models/platforms fit each type of work *(Research Snapshot: 6 December 2026)*.

## Quick Start

```bash
python app.py --port 8000
```

Open `http://127.0.0.1:8000` in your browser.

```bash
python -m unittest discover -s tests -v
```

### Deploy on Render

- **Build Command:** `echo "No external dependencies required"`
- **Start Command:** `python app.py --host 0.0.0.0 --port $PORT`
- **Environment Variables:** None required (Python stdlib only; `$PORT` is injected by Render)

---

## Key Factors from the Research Snapshot (06 Dec 2026)

### 1. Base Principle: What Makes an AI Agent
`Agent = Foundation Model (Reasoning) + Execution Harness + Connectors/Tools + Verification`

- **Documented Loop:** `Gather Context → Take Action → Verify`
- **4 Core Layers:**
  1. **Model** *(GPT-6.2 Sol, Claude Sonnet 5.5, Gemini 4 Neon)* — language, reasoning, code generation, tool-call decisions.
  2. **Agent Harness** *(Codex, Claude Code, Google Antigravity)* — task planning, context handling, retries, subagents, approvals.
  3. **Connectors / Tools** *(GitHub, MCP servers, shell, browser, Workspace/M365)* — interfaces to real systems.
  4. **Verification** *(CI tests, lint, PR review, cited sources, audit logs)* — deterministic proof before delivery.
- **Critical Rule:** Never compare unlike layers as the same product (e.g., *GPT-6.2 Sol* is a model, *Codex* is an agent environment; *Claude Sonnet 5.5* is a model, *Claude Code* is an agent; *Cursor 3* routes multiple models; *Perplexity Computer* orchestrates 20+ models).

---

### 2. Best Starting Choice by Work Type

| Need | Strong Starting Choice | Key Caveat / Alternative |
| --- | --- | --- |
| **Everyday mixed work** | GPT-6.2 Sol + ChatGPT Work | Claude Sonnet 5.5 is a strong writing/coding alternative. |
| **Hardest reasoning / long projects** | GPT-6.2 Astra; Claude Fable 5.2; Gemini 4 Carbon | Reserve for hard tasks where evals justify ~4× API cost. |
| **Coding in existing repos** | Codex; Claude Code; Cursor 3; GitHub Copilot agent | Devin for end-to-end delegation; always run tests & diff review. |
| **Fast app prototypes** | Replit Agent 4; Lovable; Bolt | Generated MVPs require security, auth, and production hardening. |
| **Research & synthesis** | Perplexity Computer; ChatGPT Work Deep Research; Gemini Deep Research Max | Verify citations, publication dates, and primary sources. |
| **Business automation** | Microsoft Copilot Studio; ChatGPT Workspace Agents; Manus 2.0 | Enforce least privilege, approval gates, retries, and audit logs. |
| **Media (Image / Video / Voice)** | Midjourney V8.2 / Runway Gen-4.5 / ElevenLabs v4 | Specialist tools outperform general chat models. |

---

### 3. Overall Ranking (60% Importance + 40% Value-for-Cost)

> **Composite = 0.60 × Importance + 0.40 × Value-for-Cost** (reasoned comparative judgements, not an industry benchmark).

| Rank | Agent / Stack | Imp. | Value | Score | Primary Strength |
| --- | --- | --- | --- | --- | --- |
| **1** | ChatGPT Work + Codex / GPT-6.2 Sol | 10.0 | 8.9 | **9.56** | Broadest office, research, spreadsheet & coding execution |
| **2** | GitHub Copilot agent | 9.3 | 9.1 | **9.22** | GitHub issue-to-PR workflow & IDE integration |
| **3** | Claude Code + Sonnet 5.5 | 9.5 | 8.7 | **9.18** | Deep repo-wide edits, terminal tests, git & MCP |
| **4** | DeepSeek V4.1-Flash + agent harness | 8.5 | 10.0 | **9.10** | Lowest-cost API for high-volume multimodal & tool tasks |
| **5** | Google Antigravity + Gemini 4 Neon | 9.0 | 8.8 | **8.92** | Parallel subagents, isolated worktrees & verification loops |
| **6** | Cursor 3 + chosen frontier model | 9.2 | 7.8 | **8.64** | Multi-agent IDE across local, worktree & cloud |
| **7** | Perplexity Computer | 8.7 | 8.2 | **8.50** | Multi-model research-to-deliverable orchestration |
| **8–10** | Replit Agent 4 (`8.24`), Devin (`8.16`), Manus 2.0 (`8.02`) | 8.0–8.8 | 7.2–8.6 | **8.02–8.24** | Rapid app prototypes, delegated VM engineering, general autonomous tasks |
| **11–13** | Lovable (`7.92`), Bolt (`7.88`), Copilot Studio (`7.80`) | 7.8–9.0 | 6.0–8.1 | **7.80–7.92** | UI/web scaffolding & Microsoft enterprise workflows |
| **14–16** | ElevenLabs v4 (`7.68`), Midjourney V8.2 (`7.62`), Runway Gen-4.5 (`7.30`) | 7.4–7.5 | 7.0–8.1 | **7.30–7.68** | Specialist voice, image, and short-form video production |

---

### 4. Model Tiers & Pricing Snapshot (USD / 1M Tokens)

- **Workhorse Defaults (`$2 / $10`):** `GPT-6.2 Sol` (1.05M), `Claude Sonnet 5.5` (1M), `Gemini 4 Neon` (check live pricing), `Grok 4.7` (`$2 / $6`, 256K–500K).
- **Premium Frontier (`$4–$8 / $20–$40`):** `GPT-6.2 Astra` (`$8 / $40`), `Claude Fable 5.2` (`$8 / $40`), `Claude Opus 5.5` (`$4 / $20`), `Gemini 4 Carbon`.
- **High-Volume / Fast (`$0.10–$0.75 / $0.50–$3.75`):** `GPT-6 Luna` (`$0.10 / $0.50`), `Claude Haiku 5.5` (`from $0.10 / $0.50`), `Gemini 3.8 Flash` (`$0.75 / $3.75` through 31 Dec 2026), `Gemini 4 Hydrogen`, `DeepSeek V4.1-Flash`.
- **Open-Weight / Self-Hosted:** `Mistral Devstral 2 (123B)` & `Small 2 (24B)` (256K, Vibe CLI), `Meta Llama 4 Scout` (10M) & `Maverick` (1M) — require a separate harness.
- **Cost Trap Warning:** Subscription plans (`$10–$200/mo`) and per-token API rates are not directly comparable; agent loops perform many file reads, tool calls, and retries per task.

---

### 5. Safeguards & Evaluation Protocol

- **Use a Tiered Team:** Low-cost model for routing/extraction → balanced workhorse for daily work → premium model only when fixed evals prove it's worth the cost → deterministic tools (tests, linters, Excel/Python) for verification.
- **Safeguards:** Never trust prose arithmetic or unverified code; require CI checks, security/auth review, data-retention checks, and human approval before external actions (deploy, merge, send, purchase).
- **7-Step Fair Eval:** Test candidates on a fixed task set with identical inputs, permissions, and time/cost budgets. **Measure the cost of a verified completed task—not the cost of one response.**

---

## Dashboard Features & Project Structure

- **5 Interactive Views:** `01 Anatomy & Overview` (Before/After hero slider + floating 3D isometric layers), `02 Rankings & Chart`, `03 Models & Platforms`, `04 Teams & Protocol`, `05 Timeline & Pricing` (29 milestones from 2024–2026 + 38 official sources).
- **Interactive Tools:**
  - **Before & After Hero Slider** comparing a raw foundation model vs. a full 4-layer AI agent stack.
  - **Dynamic Weight Slider** (`0%–100%` Importance vs. Value-for-Cost) with live re-ranking and `60/40` reset.
  - **Side-by-Side Stack Comparison** (select 2–3 ranked stacks to compare in a glass modal).
  - **Global Quick Search (`Ctrl + K`)** across all 16 stacks, 25 models, 14 platforms, 12 work types, and 29 milestones.
  - **Tiered Stack & Cost Estimator** recommending a 3-tier model team + execution harness with monthly API vs. subscription spend estimates.
  - **Persistent Evaluation Scorecard (`localStorage`)** for the 7-step Fair Evaluation Protocol with **CSV / JSON export**.
- **UI & Motion:** Luxury emerald-jade liquid-glass theme (`#092328`, `#12544F`, `#2A835F`, `#8BBB92`), Apple native system font stack, site-wide curtain-wipe transitions, **Venom symbiote tendril engine** on all clickable buttons with page-wide cursor reaction, and dual background MP4 video switcher (`HACKPULSE.mp4` / `HACKPULSE1.mp4`) with `localStorage`-persisted blur control.
- **Codebase:** `app.py` (Python HTTP + JSON API) · `data/report_data.py` · `static/` (`index.html`, `styles.css`, `app.js`, `fonts/`, `videos/`) · `tests/test_app.py`.
