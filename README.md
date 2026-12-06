# AGENATOMY

**The Agent Anatomy that builds future.**

Interactive liquid-glass 3D dashboard built with **Python, vanilla JavaScript, HTML, and CSS** visualizing the **6 December 2026** research snapshot on AI agents and models.

### Run Locally

```bash
python app.py --port 8000
```

Open `http://127.0.0.1:8000` in your browser.

### Run Tests

```bash
python -m unittest discover -s tests -v
```

---

# THE AI AGENT LANDSCAPE

**Models, versions, capabilities, cost-to-value ranking and release timeline**  
**Research snapshot: 6 December 2026**

> **Scope:** major general-purpose models, coding agents, research agents, app-production builders, enterprise workflow agents, and specialist media-generation tools. Covers named model versions and major product releases with source-backed capability summaries and a transparent comparative scoring method.  
> *Prepared as a comparative research guide • Verify live pricing and availability before purchase*

---

## Executive summary

There is no single best AI agent for every job. The practical winner depends on the work: codebase agents need repository access and test execution; research agents need search, source tracking and synthesis; business agents need connectors, permissions and audit trails; creative production tools need specialised image, video or voice models.

For broad professional use, the most balanced starting points in this snapshot are **GPT-6.2 Sol** with **ChatGPT Work/Codex**, **Claude Sonnet 5.5** with **Claude Code**, and **Gemini 4 Neon/Argon** with **Google Antigravity**. **GPT-6.2 Astra**, **Claude Fable 5.2** and **Gemini 4 Carbon** are premium choices for difficult long-horizon tasks. **DeepSeek V4.1 Flash** is a very low-cost API option, while the result quality of any model still depends on its agent harness, tools, context and verification.

| Need | Strong starting choice | Why / alternative |
| --- | --- | --- |
| Everyday mixed work | GPT-6.2 Sol + ChatGPT Work | Balanced cost and multi-step work; Claude Sonnet 5.5 is a strong writing/coding alternative. |
| Hardest reasoning / long projects | GPT-6.2 Astra; Claude Fable 5.2; Gemini 4 Carbon | Premium models for sustained reasoning, complex debugging and difficult analysis; pick based on task evals and tool fit. |
| Coding in an existing repository | Codex; Claude Code; Cursor 3; GitHub Copilot agent | Read/edit multiple files, run tests, work with git and create PRs; use Devin for greater delegation. |
| Fast app prototype | Replit Agent 4; Lovable; Bolt | Generate a working web app quickly; still require code review, tests, security and deployment checks. |
| Research and source synthesis | Perplexity Computer; ChatGPT Work Deep Research; Gemini Deep Research Max | Research-focused orchestration with sources and structured reports. |
| Business process automation | Microsoft Copilot Studio; ChatGPT Workspace Agents; Manus 2.0 | Connectors, scheduled/event-driven work, permissions and multi-step actions. |
| Image / video / voice | Midjourney V8.2 / Runway Gen-4.5 / ElevenLabs v4 | Specialist tools outperform general chat models for dedicated media production. |

---

## 1. What exactly is an AI agent?

A foundation model is the reasoning engine. An agent is the model plus an execution harness: tools, memory/context management, permissions, planning, retries, integrations and a way to verify or deliver results. The model writes the plan; the harness makes it possible to act on files, code, browsers or business systems.

| Layer | What it contributes | Example |
| --- | --- | --- |
| Model | Language, reasoning, code generation, vision and tool-call decisions | GPT-6.2 Sol, Claude Sonnet 5.5, Gemini 4 Neon |
| Agent harness | Task planning, tool execution, context handling, retries, subagents, state and approvals | Codex, Claude Code, Gemini Antigravity |
| Connectors / tools | Repository, shell, browser, files, spreadsheets, CRM, ticketing, APIs | GitHub, MCP servers, Google Workspace, Microsoft 365 |
| Verification | Tests, lint, references, previews, human review and audit logs | CI tests, pull-request review, cited research report |

Do not compare unlike things as if they were the same product. **GPT-6.2 Sol** is a model; **Codex** is an agent environment. **Claude Sonnet 5.5** is a model; **Claude Code** is an agent. **Cursor 3** is an IDE/agent workspace that can route to multiple vendors’ models. **Perplexity Computer** is a multi-model orchestrator, not one single foundation model.

---

## 2. Models grouped by provider — versions stacked together

### 2.1 OpenAI — GPT models and Codex

Latest named family in the snapshot: **GPT-6.2**. GPT-6.2 Astra and GPT-6.2 Sol were announced on 17 November 2026. The API catalogue describes Astra as the flagship for the hardest projects and Sol as a price-performance workhorse for everyday coding and agents. [1][2]

| Version | Release / status | Positioning | What it is best at | Practical strengths | Cost indicator (USD / 1M tokens) | Context | Access |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GPT-6.2 Astra | 2026-11-17 | Premium frontier model | Most demanding reasoning, complex coding and professional work | Long-horizon diagnosis, multi-file changes, research-to-document/slide work, structured verification | Input $8 / Output $40 | 1.05M | Standard API |
| GPT-6.2 Sol | 2026-11-17 | Balanced frontier/workhorse | Everyday coding, writing and agents at scale | Strong generalist; multi-step work, code edits, reports and tool workflows | Input $2 / Output $10 | 1.05M | Standard API |
| GPT-6.1 Sol | 2026 | Previous generation | Previous efficient complex-work model | Long projects and repeated tasks when its access/limits make sense | Input $2 / Output $10 | 500K default in Codex | API / Codex |
| GPT-6.1 Terra | 2026 | Efficient general model | Fast, efficient general-purpose agent model | Writing, visual understanding, desktop/computer use, routine workflows | Input $1 / Output $5 | Varies | API / Work |
| GPT-6 Luna | 2026 | Lightweight model | High-volume lightweight work | Summaries, extraction, classification, repetitive small coding and routing | Input $0.10 / Output $0.50 | Varies | API / Work |

Codex is the agent layer: app, CLI and IDE surfaces plus a managed Agents API/harness. It can inspect repositories, edit files, run commands and tests, use tools/MCP, resume sessions, delegate to subagents, and operate in configured sandboxes. In the 2026 product expansion, Codex also gained desktop computer interaction, parallel agents and repeatable work. Use GPT-6.2 Sol as the value-oriented default; move to Astra for the hardest codebase or professional-work tasks. [3][4]

ChatGPT Work is the broader productivity agent: research, analysis, connected apps/files, finished documents, spreadsheets, presentations, reports and Sites, with scheduled tasks on supported plans. Work and Codex are separate experiences: Work is for documents/research/apps; Codex is for repositories, commands and tests. [5]

### 2.2 Anthropic — Claude models and Claude Code

Anthropic’s current lineup uses capability tiers rather than one linear “best model” ladder. Fable and Mythos are intended for the most demanding technical and long-horizon work; Opus is the premium daily driver; Sonnet balances intelligence, speed and cost; Haiku is designed for high-volume low-latency work. [6][7]

| Version | Release / status | Positioning | Best at | Practical recommendation | API price / 1M tokens | Context | Access |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Claude Fable 5.2 | 2026-11-09 | Premium long-horizon model | Demanding reasoning and long-horizon agentic work | Use when Opus at higher effort still falls short; strong as an advisor/orchestrator | Input $8 / Output $40 | 1M | API / approved products |
| Claude Mythos 5.2 | 2026-11-09 | Restricted-access model | Same underlying capability family as Fable, with restricted access programmes | Not a general consumer choice; access is controlled for verified organisations | Input $8 / Output $40 | 1M | Verified organisations |
| Claude Opus 5.5 | 2026-09-22 | Premium daily driver | Long-running agentic coding and knowledge work | Best premium everyday Claude option for architecture, debugging and professional analysis | Input $4 / Output $20 | 1M | Claude / API |
| Claude Sonnet 5.5 | 2026-09-28 | Balanced high-performance model | Strong speed/intelligence balance | Best default for most coding, writing, editing and tool use | Input $2 / Output $10 | 1M | Claude / API |
| Claude Haiku 5.5 | 2026-10-07 | Fast low-cost model | Fast, high-volume operations | Summaries, extraction, routing, lightweight subagents and browser tasks | Input from $0.10 / Output from $0.50 | 1M | Claude / API |

Claude Code is a terminal-first coding agent. Its documented loop is `gather context → take action → verify`. It can search and read repositories, make coordinated multi-file edits, run shell commands, builds and tests, work with git, create commits/PRs, and extend its toolset using MCP, skills, hooks and subagents. Execution can be local, cloud or remote-control. It is one of the strongest options for existing codebases because it is built to understand project-wide relationships rather than only the active editor tab. [8][9]

Claude Code has continuous product releases; “Sonnet 5.5” or “Opus 5.5” describes the model, not a Claude Code software version. Claude Pro is listed at $20/month monthly (or $17/month when billed annually) and includes Claude Code; higher usage tiers cost more. API pricing is separate from subscription usage. [10]

### 2.3 Google — Gemini models and agent products

The Gemini 4 family is organised around different work profiles rather than a single speed/quality setting. Carbon is the deepest model for the most difficult work; Argon is positioned as a frontier general-work model; Neon balances frontier reasoning with fast end-to-end completion; Hydrogen is the fast execution-oriented option. Gemini 3.8 Flash remains an economical workhorse. [11][12]

| Version | Release / status | Positioning | Best at | Practical recommendation | Price notes | Access |
| --- | --- | --- | --- | --- | --- | --- |
| Gemini 4 Carbon | 2026-11-10 | Frontier reasoning model | Hardest long-horizon coding, scientific reasoning and complex knowledge work | Choose for unusually difficult, open-ended tasks and extended verification | Check live API price; premium compute profile | Gemini / API / Antigravity |
| Gemini 4 Argon | 2026-10-13 | Frontier general model | Broad complex software engineering and enterprise knowledge work | Strong general frontier option for engineering, finance/legal knowledge work and cyber defence | Check live API price | Gemini / API / Antigravity |
| Gemini 4 Neon | 2026-11-18 | Balanced frontier model | Production-grade code, analytical reasoning and high-frequency complex workflows | Best-balanced Gemini 4 choice for repository refactors and multi-step professional work | Check live API price | Gemini / Antigravity |
| Gemini 4 Hydrogen | 2026-11-12 | Fast execution model | Fast everyday execution | Useful as an executor/subagent for bounded tasks and parallel work | Check live API price | Gemini / Antigravity |
| Gemini 3.8 Flash | 2026-09-02 | Efficient workhorse | Fast coding and agentic workflows at lower cost | Good budget/latency workhorse; API price shown at $0.75 input / $3.75 output through 31 Dec 2026 | Price scheduled to change from 1 Jan 2027 | Gemini API |

Google Antigravity is the agent-first developer environment. Its published architecture includes synchronous editing/tool execution, asynchronous subagents, parallel execution, scheduled background sidecars and structured verification artefacts. Gemini CLI is the terminal option with plan mode, subagents, MCP, hooks, sandboxing and headless automation. Gemini Spark is a desktop/workspace agent that can work with local files and Google Workspace. Gemini Deep Research and Deep Research Max target cited, multi-step web and enterprise research. [13][14][15][16]

### 2.4 xAI / SpaceXAI — Grok and Grok Build

| Version | Release / status | Positioning | Best at | Practical note | API cost / 1M tokens | Context | Access |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Grok 4.7 | 2026-09-21 | Frontier coding/knowledge model | Hard, long-running coding and knowledge work | Stronger self-verification; high/xhigh effort for difficult tasks | Input $2 / Output $6 | 256K standard / 500K max | Grok Build / API |
| Grok 4.6 | 2026-08-12 | Previous long-run agent model | Longer agent runs and more ambitious interactive/visual work | Previous generation; new work should generally start with 4.7 | Check current pricing | Check live pricing | Grok Build |
| Grok 4.5 | 2026-07-16 | General-purpose model | General-purpose reasoning and coding | Still useful for lighter work where available | Check current pricing | Check live pricing | Grok |
| Composer 2.5 | Current product model | Fast coding model | Fast everyday coding | Speed/cost option within Grok Build/Cursor model routing; not the premium long-task model | Pool/plan dependent | Pool/plan dependent | Grok Build / Cursor |

Grok 4.7 is positioned for difficult multi-hour work across software engineering, data science, finance, legal and office tasks. Grok Build adds an agent window, cloud execution, model routing and automation. It distinguishes the frontier 4.7 model from Composer, which remains the quicker daily-coding choice. [17][18]

### 2.5 DeepSeek — V4 generation

| Version | Release / status | Positioning | Best at | Practical note | Cost/value | Context | Access |
| --- | --- | --- | --- | --- | --- | --- | --- |
| DeepSeek V4-Pro | 2026-04-24 | Higher-capability V4 branch | More difficult reasoning, code and complex tasks | Higher-capability V4 branch; open-weight family; use for harder workloads when supported by your harness | Very competitive API pricing; check official live rate | 1M reported | API / open-weight ecosystem |
| DeepSeek V4.1-Flash | 2026-09-10 | Low-cost multimodal workhorse | Low-cost, fast, multimodal and agent-oriented work | Smallest model in the V4 architecture family; good candidate for high-volume coding, classification and tool workflows | Among the strongest value candidates; rate varies by time/cache | Check official live price | API / agent harness |

DeepSeek’s own release notes describe V4.1-Flash as a model with native visual understanding and improved throughput. Its benchmark figures are vendor-reported, and agent results depend on the DeepSeek harness and evaluation setup. Do not treat a benchmark number from one vendor as directly comparable with another vendor’s score unless the test, harness, settings and date are identical. [19]

### 2.6 Mistral and Meta — open-weight/deployable options

Mistral **Devstral 2 (123B)** and **Devstral Small 2 (24B)** (released `2025-12-09`, `256K` context) are open-weight coding-agent models introduced with Mistral Vibe CLI. Devstral 2 targets end-to-end software engineering; Small 2 is aimed at codebase exploration, tool use and multi-file editing, with a smaller deployment footprint. They are attractive when ownership, customisation or local/self-hosted deployment matters more than turnkey consumer convenience. [20]

Meta **Llama 4 Scout** (`10M` context as specified by Meta) and **Llama 4 Maverick** (`1M` context as specified by Meta, released `2025-04-05`) are multimodal open-weight model options. Scout emphasises long context and efficient visual/text understanding; Maverick is the larger, more capable general multimodal option. Llama is not an out-of-the-box coding agent: a separate harness, runtime, security boundaries, retrieval and tools must be built or selected. [21]

---

## 3. Agent platforms — what actually executes the work?

| Agent / product | Current major version or status | Best at | What it can do | Cost / value caveat | Fit / caveat | Official source |
| --- | --- | --- | --- | --- | --- | --- |
| OpenAI Codex | Continuous product; GPT-6.2 Astra/Sol supported | Existing repositories and professional coding workflows | Inspect/edit files, run tests/commands, use MCP, delegate subagents, work in sandbox/cloud, review PRs | API token costs or plan credits; Astra costs materially more than Sol | Use for code changes that must be run and tested. | [Codex Overview](https://developers.openai.com/api/docs/guides/agents-api/overview) |
| ChatGPT Work | Launched 2026; continuously updated | Cross-app research and business documents | Research, analyse files, create docs/sheets/slides/reports/sites, connected apps, scheduled tasks | Plan/credit limits; tool actions and long jobs consume allowance | Use for multi-step office and research work; not a code IDE. | [ChatGPT Work](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex) |
| Claude Code | Continuous product; Claude 5.5/Fable 5.2 models | Deep codebase work and terminal automation | Repo-wide edits, commands, tests, git/PRs, MCP, skills/hooks, subagents | Subscription quotas or API usage; long agent loops can consume significant tokens | Excellent when the agent must understand multiple files and verify edits. | [Claude Code](https://code.claude.com/docs/en/how-claude-code-works) |
| Google Antigravity | Current agent-first workspace | Multi-agent software engineering | Parallel subagents, isolated worktrees, visual artefacts, verification loops, Gemini 4 models | Some models require paid Google AI tiers; usage limits apply | Best for multi-agent coding with Gemini 4 profiles. | [Antigravity](https://antigravity.google/docs/overview) |
| Gemini CLI | Continuous CLI agent | Terminal workflows and automation | Search/fetch, tool use, plan mode, subagents, MCP, hooks, sandbox, headless use | Low entry barrier; API/plan quotas and model routing determine cost | Good for developer automation and scripted use. | [Gemini CLI](https://github.com/google-gemini/gemini-cli) |
| GitHub Copilot agent | Continuous GitHub/IDE service | Issue-to-PR workflow in GitHub | Delegate repository research and changes to cloud agent; branch and PR; recurring/event-driven workflows | Pro $10/mo, Pro+ $39/mo, Max $100/mo list prices; usage credits/limits apply | Great when work already lives in GitHub. | [Copilot Agents](https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-github-copilot-agents) |
| Cursor 3 | Version 3 agent workspace (2026-04-02) | Multiple agents across repos and local/cloud environments | Parallel agents, worktrees, cloud agents, design mode, PR review and model selection | Premium $30/mo in the cited plan view; third-party models can be billed separately | Strong editor-centric workflow with model choice. | [Cursor 3](https://cursor.com/blog/cursor-3) |
| Devin | Continuous autonomous software engineer | Delegated engineering tasks with own execution environment | Own VM/browser, coding, running tests, QA recordings, PR-oriented work | Current self-serve: Free, Pro $20/mo, Max $200/mo; Teams usage-based/minimum spend | More autonomous; budget for task compute. | [Devin Plans](https://cognition.com/blog/new-self-serve-plans-for-devin) |
| Replit Agent 4 | Agent 4 (2026-03-11) | Build/run/deploy complete app prototypes | Design canvas, parallel agents, auth, DB, backend/front end and deployment | Core $20/mo; Pro $100/mo in listed annual-billing view; effort/credits matter | Fast for new apps; check generated app before production. | [Replit Agent 4](https://replit.com/blog/introducing-agent-4-built-for-creativity) |
| Lovable | Continuous AI software engineer | Prompt-to-web-app and UI production | Generate web apps, make incremental changes, use cloud/AI features/connectors | Free daily credits; paid credits are metered; running/AI features can add usage | Good UI/app scaffold; production security needs review. | [Lovable Pricing](https://lovable.dev/pricing) |
| Bolt | Continuous AI app builder | Fast web-app/site scaffolding | Prompt-driven web projects, hosted output, databases and custom domains | Pro $25/mo with token allowance; usage and project complexity matter | Fast prototyping; token budget depends on task size. | [Bolt Pricing](https://bolt.new/pricing) |
| Perplexity Computer | Computer orchestration product | Research-to-deliverable multi-step work | Routes tasks to 20+ models, uses subagents, connected apps, builds docs/apps/dashboards | Pro $17/mo annual equivalent; Max $167/mo annual equivalent; credit limits | Good research and multi-tool work; credits vary by plan. | [Perplexity Computer](https://www.perplexity.ai/en-GB/hub/academy/what-is-perplexity-computer) |
| Manus 2.0 | Manus 2.0 / Lite / Max | General autonomous production workflows | Websites, mobile apps, slides, videos, cloud computer, scheduled automations | Free Lite; Pro starts at $20/mo/4,000 credits; compute-heavy tasks burn credits | Credits consume LLM, virtual machine and external API resources. | [Manus Pricing](https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus) |
| Microsoft Copilot Studio | Continuous agent builder | Enterprise business workflows in Microsoft ecosystem | Build agents, flows, connectors, knowledge, publish to Microsoft 365 or external channels | India list page: ₹16,640 per 25,000 credits/month pack; enterprise economics | Best for enterprise deployment, not individual student tasks. | [Copilot Studio](https://www.microsoft.com/en-in/copilot/microsoft-copilot-studio) |

Platform version numbers are inconsistent across vendors. “Claude Code” and “GitHub Copilot agent” are continuously updated products, not model-numbered editions. Conversely, Replit Agent 4, Cursor 3 and Manus 2.0 are meaningful product releases. Always record both the agent product and the selected underlying model when evaluating a result. [3][5][8][13][22][23][24][25][26][27][28][29]

---

## 4. Specialist production agents and media models

| Product / version | Best at | What it offers | Cost / caveat |
| --- | --- | --- | --- |
| Midjourney V8.2 | Image generation and visual concepting | Current default image model; stronger aesthetic control, image quality and Edit Model replacing earlier reference/retexture tools | Subscription/GPU-time model; not a general office or coding agent |
| Runway Gen-4.5 | Short-form video generation | Text-to-video and image-to-video; detailed camera choreography and sequenced motion; 2–10 sec output at 720p | 12 credits per second in current help docs; Standard/Pro/Max plans |
| ElevenLabs v4 | High-quality speech synthesis | Expressive speech in 90+ languages; Turbo variant aims at real-time latency; Scribe for transcription | Character/usage based; dedicated voice models outperform general LLM audio for production |

These specialist tools are not interchangeable with general-purpose agents. Midjourney creates visual assets; Runway creates short video clips and can support creative workflows; ElevenLabs creates voice and audio. A complete production pipeline may use several of them plus a general agent for storyboarding, asset planning, captions, project management and editing instructions. [30][31][32]

---

## 5. Which version is best for each kind of work?

| Work type | Best starting options | Where another version can be better | Key limitation / verification | Importance |
| --- | --- | --- | --- | --- |
| Content writing | GPT-6.2 Sol; Claude Sonnet 5.5; Gemini 4 Neon | Claude Opus 5.5 for voice/style nuance and longer pieces; Fable 5.2 for very hard technical synthesis | All need fact checks, style/originality review and a human editorial pass | High |
| Editing / rewriting | Claude Sonnet 5.5; GPT-6.2 Sol | GPT-6.2 Astra for complex documents/templates; Midjourney Edit Model for images | Model may change meaning; compare diffs and preserve source intent | High |
| Programming | Codex with GPT-6.2 Sol/Astra; Claude Code with Sonnet/Opus 5.5; Antigravity with Gemini 4 Neon/Carbon | Devin for delegated tasks; Cursor 3 for parallel IDE work; GitHub Copilot for workflow integration | Code that compiles may still be insecure, incorrect or incomplete; build, test, type-check, lint, inspect dependencies and review diff | Very high |
| Calculations / quantitative analysis | Python/Excel/SQL with GPT-6.2 Astra, Claude Opus 5.5 or Gemini 4 Carbon | DeepSeek V4 family for cost-efficient model-assisted analysis; GPT-6 Luna/Haiku for straightforward classification | Use executable formulas, units, tests and independent checks; do not rely on prose arithmetic | Very high |
| Research | Perplexity Computer; ChatGPT Work Deep Research; Gemini Deep Research Max | Claude Fable/Opus for synthesis; GPT-6.2 Astra for report construction | Check citations, event dates, publication dates, methodology and source quality | High |
| App / website production | Replit Agent 4; Lovable; Bolt | Codex/Claude Code/Devin for hardening an existing repo; Cursor for iterative UI/code work | Generated MVP is not automatically production-ready; security and deployment checks required | Very high |
| Slides / reports / spreadsheets | ChatGPT Work; Manus 2.0; Claude Slides/Docs | GPT-6.2 Astra for template fidelity and complex structured content | Review formulas, chart source data, formatting, citations and output rights | High |
| Business process automation | Copilot Studio; ChatGPT Workspace Agents; Manus 2.0 | Gemini Spark for local Google Workspace workflows | Least privilege, permissions, approval gates, retries, logs, failure handling, privacy and human escalation are mandatory | High |
| Image production | Midjourney V8.2 | Specialist Firefly/other image tools may be preferable for brand-safe commercial workflows | Image text rendering, fine details, likeness/brand rights and consistency still need review | Medium |
| Video production | Runway Gen-4.5 | A general agent can coordinate scripts, shot lists and revisions but not replace a video model | Short clip limits, credits and editability constraints; review output | Medium |
| Voice / narration | ElevenLabs v4 | Turbo for low latency; Scribe for transcription | Voice rights/consent, language and pronunciation verification matter | Medium |
| Learning / tutoring | GPT-6.2 Sol; Claude Sonnet 5.5; Gemini 4 Neon | Haiku/Luna/Flash for quick recall and flashcard generation | Check solutions against trusted textbooks and runnable examples | High |

---

## 6. Overall ranking: importance of work × cost-to-value

**Scoring model:** Importance (60%) measures how broadly useful and consequential the work is for individuals and organisations. Value-for-cost (40%) estimates capability delivered per dollar/rupee, including API token price, published subscriptions, credit predictability and access to useful tools.  
**Composite = 0.60 × Importance + 0.40 × Value-for-cost.** Scores are reasoned comparative judgements, not an industry benchmark or audited return-on-investment calculation.

Cost scores are inherently approximate: API pricing per million tokens is not directly comparable with seat subscriptions or credit-based plans. Agent loops can consume far more tokens than a simple chat. The table therefore ranks practical value, not the cheapest single token.

| Rank | Agent / stack | Importance (1–10) | Value for cost (1–10) | Weighted score | Best use / why it ranks here | Better alternative / caveat |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | ChatGPT Work + Codex / GPT-6.2 Sol | 10.0 | 8.9 | 9.56 | Broad work: writing, research, reports, spreadsheets, code and multi-step execution. | Use GPT-6.2 Astra for hardest projects; Sol is better value for everyday work. |
| 2 | GitHub Copilot agent | 9.3 | 9.1 | 9.22 | Excellent integration into existing GitHub issues, branches, PRs and IDEs. | Cursor 3 or Codex may be better for multi-agent local/cloud orchestration. |
| 3 | Claude Code + Sonnet 5.5 | 9.5 | 8.7 | 9.18 | Strong repo understanding, multi-file edits, tests and terminal workflows. | Opus 5.5 for harder architectural reasoning; Haiku 5.5 for lightweight tasks. |
| 4 | DeepSeek V4.1-Flash + agent harness | 8.5 | 10.0 | 9.10 | Outstanding API value for high-volume tool-assisted tasks; harness and data controls matter. | V4-Pro for harder reasoning; use an execution harness and independent checks. |
| 5 | Google Antigravity + Gemini 4 Neon | 9.0 | 8.8 | 8.92 | Advanced agentic coding with parallel subagents, isolated worktrees and verification artefacts. | Carbon for hardest tasks; Hydrogen for fast bounded sub-tasks. |
| 6 | Cursor 3 + chosen frontier model | 9.2 | 7.8 | 8.64 | Highly productive multi-agent coding workspace across repos, worktrees, local and cloud. | Model API usage can be separate from subscription cost. |
| 7 | Perplexity Computer | 8.7 | 8.2 | 8.50 | Research and multi-tool deliverables with model routing and citations. | ChatGPT Work or Gemini Deep Research for different connected-source/tool requirements. |
| 8 | Replit Agent 4 | 8.0 | 8.6 | 8.24 | Fast complete app production with design, backend, database and deployment. | Codex/Claude Code/Devin better for deeper work in an established repo. |
| 9 | Devin | 8.8 | 7.2 | 8.16 | Useful when work can be delegated end-to-end with own execution environment and browser QA. | Codex or Claude Code may be more economical for tightly supervised coding. |
| 10 | Manus 2.0 | 8.5 | 7.3 | 8.02 | Flexible general agent for websites, slides, mobile apps and media. | Credit consumption varies with task duration and virtual machine/API use. |
| 11 | Lovable | 7.8 | 8.1 | 7.92 | Strong low-friction web app creation and iterative UI work. | Requires backend, security and production hardening review. |
| 12 | Bolt | 7.8 | 8.0 | 7.88 | Good prompt-to-app speed and website scaffolding. | Token usage increases with larger projects. |
| 13 | Microsoft Copilot Studio | 9.0 | 6.0 | 7.80 | Very important in enterprise Microsoft workflows (flows, connectors, multi-channel). | Strong for Microsoft ecosystems; expensive/overbuilt for an individual. |
| 14 | ElevenLabs v4 | 7.4 | 8.1 | 7.68 | High-quality expressive voice production and narration. | Specialist audio tool rather than general-purpose productivity agent. |
| 15 | Midjourney V8.2 | 7.5 | 7.8 | 7.62 | High value for visual concepting and image production. | Specialist image tool; not a code, research or office agent. |
| 16 | Runway Gen-4.5 | 7.5 | 7.0 | 7.30 | Powerful short-form text-to-video and image-to-video generation. | Credits and short generation durations affect cost per finished clip. |

*How to read the ranking:* the top places go to tools that solve important, frequently recurring work at reasonable total cost. A specialist media generator will naturally rank below a broad agent in this overall list even if it is best in its own field. The category winners in Section 5 are more useful when choosing a tool for one specific task.

---

## Major Public Release Milestones (2024–2026)

> The timeline is a selection of dated milestones with clear release dates, not a complete history of every model patch or every vendor product.

| Model / agent | Provider | First public release date | Category |
| --- | --- | --- | --- |
| Claude Sonnet 3.5 | Anthropic | 2024-06-21 | Model milestone |
| Midjourney V7 | Midjourney | 2025-04-03 | Image model |
| Llama 4 Scout / Maverick | Meta | 2025-04-05 | Model milestone |
| Devstral 2 + Small 2 | Mistral | 2025-12-09 | Open-weight coding model |
| Replit Agent 4 | Replit | 2026-03-11 | App-building agent |
| Cursor 3 | Cursor | 2026-04-02 | Agent workspace |
| Gemini Deep Research / Max | Google | 2026-04-21 | Research agent |
| DeepSeek V4 | DeepSeek | 2026-04-24 | Model family |
| Midjourney V8.1 | Midjourney | 2026-06-11 | Image model |
| Gemini Spark desktop update | Google | 2026-06-30 | Desktop/workspace agent |
| Claude Sonnet 5 | Anthropic | 2026-06-30 | Model milestone |
| ChatGPT Work | OpenAI | 2026-07-09 | Product launch |
| Grok 4.5 | xAI | 2026-07-16 | Model milestone |
| Midjourney V8.2 | Midjourney | 2026-07-24 | Image model |
| Grok 4.6 | xAI | 2026-08-12 | Model milestone |
| Gemini 3.7 Flash | Google | 2026-08-13 | Model milestone |
| Gemini 3.8 Flash | Google | 2026-09-02 | Model milestone |
| DeepSeek V4.1 Flash | DeepSeek | 2026-09-10 | Model milestone |
| Grok 4.7 | xAI | 2026-09-21 | Model milestone |
| Claude Opus 5.5 | Anthropic | 2026-09-22 | Model milestone |
| Claude Sonnet 5.5 | Anthropic | 2026-09-28 | Model milestone |
| Manus 2.0 | Manus | 2026-09-28 | Agent platform |
| Claude Haiku 5.5 | Anthropic | 2026-10-07 | Model milestone |
| Gemini 4 Argon | Google | 2026-10-13 | Model milestone |
| Claude Fable / Mythos 5.2 | Anthropic | 2026-11-09 | Model milestone |
| Gemini 4 Carbon | Google | 2026-11-10 | Model milestone |
| Gemini 4 Hydrogen | Google | 2026-11-12 | Model milestone |
| GPT-6.2 Astra / Sol | OpenAI | 2026-11-17 | Model milestone |
| Gemini 4 Neon | Google | 2026-11-18 | Model milestone |

---

## 7. Cost comparison and value traps (Published Price Snapshot — USD / INR, 6 Dec 2026)

| Product / model | Unit | Published price reference | What to remember / important cost notes | Source label |
| --- | --- | --- | --- | --- |
| GPT-6.2 Sol API | USD per 1M tokens | $2.00 input / $10.00 output | Strong flagship-workhorse balance; prompt caching and background windows change effective spend. | OpenAI pricing |
| GPT-6.2 Astra API | USD per 1M tokens | $8.00 input / $40.00 output | Premium reasoning costs about 4× Sol at standard listed rates; reserve for tasks where quality difference matters. | OpenAI pricing |
| GPT-6 Luna API | USD per 1M tokens | $0.10 input / $0.50 output | Low-cost lightweight tasks; not a replacement for frontier reasoning. | OpenAI pricing |
| Claude Sonnet 5.5 API | USD per 1M tokens | $2.00 input / $10.00 output | Close to GPT-6.2 Sol token pricing in listed base rates; 1M context; cache rates separate. | Anthropic pricing |
| Claude Opus 5.5 API | USD per 1M tokens | $4.00 input / $20.00 output | Premium coding/knowledge work tier; use for complex tasks. | Anthropic pricing |
| Claude Haiku 5.5 API | USD per 1M tokens | from $0.10 input / $0.50 output | Strong candidate for routing, extraction and lightweight subagents; prompt-length tiers and caching may affect rate. | Anthropic pricing |
| Gemini 3.8 Flash API | USD per 1M tokens | $0.75 input / $3.75 output | Through 31 Dec 2026; Google page lists a scheduled price change on 1 Jan 2027; recheck before starting a long contract. | Google API pricing |
| Grok 4.7 API | USD per 1M tokens | $2.00 input / $6.00 output | Frontier coding/knowledge work at a lower output price than many premium peers; higher-context tiers may vary. | Grok model page |
| Claude Pro | USD / month | $20 monthly; $17/month equivalent billed annually | Includes Claude Code; subscription allowance is not the same as unlimited API usage. | Claude plans |
| GitHub Copilot Pro / Pro+ / Max | USD / month | $10 / $39 / $100 | AI credit allowances differ by plan; current model access depends on tier. | GitHub plans |
| Cursor Premium | USD / month | $30 | Third-party model API usage may be charged separately from subscription. | Cursor pricing |
| Devin Pro / Max | USD / month | $20 / $200 | Included usage quotas; Team minimum and extra compute can change total cost. | Cognition plans |
| Replit Core / Pro | USD / month | $20 / $100 | Annual billing view; credit/effort-based model usage; cost controls are important. | Replit plans |
| Manus Pro | USD / month | Starts at $20; 4,000 credits | Credits include LLM, virtual machine and third-party API resource use. | Manus plan page |
| Perplexity Pro / Max | USD / month annual equivalent | $17 / $167 | Computer credits and research limits matter; the Max tier is for heavy use. | Perplexity plans |
| Copilot Studio (India) | INR / 25,000 credits / month | ₹16,640 | Tenant pack; GST extra; enterprise agent economics, not intended as a low-cost student subscription. | Microsoft India |
| Runway Standard / Pro / Max | USD / month | $15 / $35 / $95 | Gen-4.5 credits: 12 credits per second in help docs; plan page varies. | Runway pricing |
| Lovable Free | Credits | 5 build credits/day up to 30/month | Paid credits and cloud/AI feature usage vary. | Lovable pricing |
| Bolt Pro | USD / month | $25 | 10M token monthly starting allocation in pricing view. | Bolt pricing |

> **Price comparison warning:** these figures are public prices found in vendor pages at the research date, before any local tax, currency conversion, regional offer or usage overage. API prices are per million input/output tokens; subscription figures are seat or credit plan prices. They cannot be compared by looking only at the monthly number. A complex coding agent may perform many reads, calls, tests and retries for one task.

---

## 8. Practical combinations: use a team of agents, not one model for everything

| Workflow | Suggested combination | Why split the work this way |
| --- | --- | --- |
| Build a web app | GPT-6.2 Sol/Codex or Claude Code → Cursor/GitHub agent for changes → Playwright/CI tests | One agent plans and edits; tests provide deterministic evidence; a second reviewer catches missed cases. |
| Research and write a report | Perplexity Computer or Gemini Deep Research Max → GPT-6.2 Sol / Claude Sonnet for editing → spreadsheet for data | Search/sourcing, synthesis and final editing are distinct stages; citations remain attached to claims. |
| Create a presentation | ChatGPT Work or Manus 2.0 → verify figures in Excel/Python → human design pass | Agent creates first draft; deterministic tools verify numbers; human reviews narrative and layout. |
| Production software release | Codex/Claude Code/Devin → tests, type checks, security scans → human PR approval | Agents can change files, but merge/deploy actions should be gated by CI and human approval. |
| Media package | GPT/Claude for script and shot list → Midjourney for images → Runway for video → ElevenLabs for voice | Specialist tools make the asset; the general model orchestrates and revises the package. |
| Office automation | Copilot Studio or Workspace Agent → connectors and approvals → audit log | Use permissions, scopes, retries and escalation instead of giving an agent unrestricted access. |

---

## 9. Limitations and safeguards

- **Correctness is not guaranteed.** A model can produce plausible but wrong facts, calculations, citations or code. Verify with source documents, calculators, executable tests and independent review.
- **Agent reliability depends on the harness.** Tool permissions, context compaction, retry logic, subagent coordination, repository state and test quality can change outcomes as much as the model itself.
- **Cost grows with long context and repeated loops.** Reading a repository, browsing many pages, running tests and asking subagents to inspect the same files may use far more tokens than one prompt/answer.
- **Generated software is not automatically production-ready.** Require authentication and authorisation review, secret handling, dependency checks, database migration review, accessibility checks, performance tests, logging, rollback and deployment approval.
- **Protect private data.** Review retention, training, enterprise settings, regional processing and connector permissions before sending private documents, source code, personal data or business records.
- **Vendor benchmarks are not neutral.** Compare the same task, same repository snapshot, same allowed tools, same test suite, same time limit and same budget. Record tool calls, failed attempts, token use and verified task success.
- **Keep humans in control of external actions.** For sending messages, purchasing, deployment, account changes, publishing or modifying important records, require preview and explicit approval.

---

## 10. A fair evaluation protocol before paying

1. Create a fixed task set: one writing/editing task, one multi-file bug, one feature with tests, one spreadsheet calculation, one research report with citations, and one production artefact.
2. Run each candidate on the same input and with the same permissions and time budget. Avoid changing the prompt or repository halfway through the comparison.
3. Score task success, correctness, completeness, number of human corrections, time-to-verified-output, tool failures, citation precision and total cost.
4. For coding, use a clean branch and run unit/integration/end-to-end tests, type checks, lint, dependency review and a manual diff. A polished explanation does not count as a successful code change.
5. For research, check whether cited pages actually support the statement, compare article publish date with event date, and prefer primary/official sources.
6. For content, use a human editor to score factual accuracy, clarity, tone, originality and fit to the brief; do not reward length alone.
7. Choose a default workhorse and a premium fallback. Route only hard or high-value tasks to the premium model; use smaller models for summarisation, extraction and repetitive work.

---

## 11. Final conclusions

- For a person who needs one general agent, start with **GPT-6.2 Sol** in **ChatGPT Work/Codex** or **Claude Sonnet 5.5** in **Claude Code**, then compare with **Gemini 4 Neon** in **Antigravity**. They cover the broadest set of everyday tasks while providing useful execution tools. For especially difficult projects, step up to **GPT-6.2 Astra**, **Claude Fable 5.2** or **Gemini 4 Carbon** only when a fixed evaluation shows the extra quality is worth the cost.
- For a developer, use an agent that can access the actual repository, run the test suite and create reviewable diffs. **Codex**, **Claude Code**, **Cursor**, **Antigravity** and **GitHub Copilot** are practical choices; **Devin** is useful when greater delegation is valuable. For rapid prototypes, **Replit Agent 4**, **Lovable** and **Bolt** reduce setup friction but require careful hardening before production.
- For research and work production, compare **Perplexity Computer**, **ChatGPT Work** and **Gemini Deep Research**. For organisation-wide processes, **Copilot Studio** or shared workspace agents may be more appropriate than a consumer chatbot. For creative output, use specialist image/video/voice models rather than expecting a single general model to do everything.
- The most cost-effective architecture is usually a tiered team: a low-cost model for routine tasks, a balanced workhorse for most tasks, a premium reasoning model for difficult tasks, and a specialist agent for the actual execution environment. **Measure the cost of a verified completed task—not the cost of one response.**

---

## Sources and verification register

Primary vendor documentation and current pricing pages were prioritised. Vendor performance claims are identified as vendor claims; comparative scores are the author’s analysis. URLs below were checked for this **6 December 2026** snapshot. Pricing and model availability can change.

1. OpenAI — GPT-6.2 Astra and Sol announcement (17 Nov 2026) — https://openai.com/index/introducing-gpt-6-2-astra-sol/
2. OpenAI — API model pricing — https://developers.openai.com/api/docs/pricing
3. OpenAI — Codex for (almost) everything (16 Apr 2026) — https://openai.com/index/codex-for-almost-everything/
4. OpenAI — Agents API overview — https://developers.openai.com/api/docs/guides/agents-api/overview
5. OpenAI Help — ChatGPT Work and Codex — https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex
6. Anthropic — Models overview — https://platform.claude.com/docs/en/models/overview
7. Anthropic — Model announcements and system cards — https://www.anthropic.com/news/models
8. Claude Code — How it works — https://code.claude.com/docs/en/how-claude-code-works
9. Claude Code — Overview and workflows — https://code.claude.com/docs/en/overview
10. Claude — Pricing and plans — https://claude.com/pricing
11. Google DeepMind — Gemini model family — https://deepmind.google/models/gemini/
12. Google — Gemini 4 Neon announcement (18 Nov 2026) — https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/
13. Google Antigravity — Overview and agent capabilities — https://antigravity.google/docs/overview
14. Google Developers — Gemini CLI subagents (15 Apr 2026) — https://developers.googleblog.com/subagents-have-arrived-in-gemini-cli/
15. Google — Deep Research and Deep Research Max (21 Apr 2026) — https://blog.google/innovation-and-ai/models-and-research/gemini-models/next-Generation-gemini-deep-research/
16. Google — Gemini Spark desktop update (30 Jun 2026) — https://blog.google/innovation-and-ai/products/gemini-app/gemini-spark-updates-june-2026/
17. Grok — Grok 4.7 model and use — https://grok.com/help/models-and-usage/grok-4-7
18. Grok — Model news and release dates — https://grok.com/model
19. DeepSeek — API change log — https://api-docs.deepseek.com/updates/
20. Mistral — Devstral 2 and Vibe CLI (9 Dec 2025) — https://mistral.ai/news/devstral-2-vibe-cli/
21. Meta — Llama downloads and model family — https://ai.meta.com/resources/models-and-libraries/llama-downloads/
22. Cursor — Cursor 3 announcement (2 Apr 2026) — https://cursor.com/blog/cursor-3
23. Cursor — Models and pricing — https://cursor.com/docs/models-and-pricing
24. GitHub — Copilot agent capabilities — https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-github-copilot-agents
25. GitHub — Copilot plans, models and pricing — https://docs.github.com/en/copilot/get-started/plans
26. Cognition — Devin self-serve plans (14 Apr 2026) — https://cognition.com/blog/new-self-serve-plans-for-devin
27. Replit — Agent 4 announcement (11 Mar 2026) — https://replit.com/blog/introducing-agent-4-built-for-creativity
28. Lovable — Plans and credit mechanics — https://lovable.dev/pricing
29. Bolt — Plans and pricing — https://bolt.new/pricing
30. Midjourney — Version history — https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version
31. Runway — Gen-4.5 creation guide — https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5
32. ElevenLabs — Model overview — https://elevenlabs.io/docs/overview/models
33. Perplexity — What is Computer? — https://www.perplexity.ai/en-GB/hub/academy/what-is-perplexity-computer
34. Perplexity — Pro plans — https://www.perplexity.ai/pro
35. Manus — Manus 2.0 product announcements — https://www.manus.im/blog
36. Manus — Membership pricing and plan access — https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus
37. Manus — Credit consumption explainer — https://manus.im/help/credits
38. Microsoft — Copilot Studio India pricing — https://www.microsoft.com/en-in/copilot/microsoft-copilot-studio

> **Research limitations:** The market is changing rapidly. This report covers a curated set of major globally visible products, not every agent framework, research preview, private beta, regional offering or open-source wrapper. “Best at” is a synthesis of official product documentation and practical task-fit analysis, not a claim that the vendor has independently proven superiority in every listed category.
