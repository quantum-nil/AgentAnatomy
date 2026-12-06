"""Exact structured dataset from 'The AI Agent Landscape' (Research snapshot: 6 December 2026)."""

REPORT_META = {
    "title": "AGENATOMY",
    "subtitle": "The Agent Anatomy that builds future.",
    "snapshot_date": "6 December 2026",
    "short_date": "06 DEC 2026",
    "scope": (
        "Major general-purpose models, coding agents, research agents, app-production builders, "
        "enterprise workflow agents, and specialist media-generation tools. Covers named model "
        "versions and major product releases with source-backed capability summaries and a "
        "transparent comparative scoring method."
    ),
    "disclaimer": "Prepared as a comparative research guide • Verify live pricing and availability before purchase",
    "research_limitations": (
        "The market is changing rapidly. This report covers a curated set of major globally visible "
        "products, not every agent framework, research preview, private beta, regional offering or "
        "open-source wrapper. 'Best at' is a synthesis of official product documentation and practical "
        "task-fit analysis, not a claim that the vendor has independently proven superiority in every "
        "listed category."
    ),
}

EXECUTIVE_SUMMARY = {
    "lead": (
        "There is no single best AI agent for every job. The practical winner depends on the work: "
        "codebase agents need repository access and test execution; research agents need search, "
        "source tracking and synthesis; business agents need connectors, permissions and audit trails; "
        "creative production tools need specialised image, video or voice models."
    ),
    "summary": (
        "For broad professional use, the most balanced starting points in this snapshot are GPT-6.2 Sol "
        "with ChatGPT Work/Codex, Claude Sonnet 5.5 with Claude Code, and Gemini 4 Neon/Argon with "
        "Google Antigravity. GPT-6.2 Astra, Claude Fable 5.2 and Gemini 4 Carbon are premium choices for "
        "difficult long-horizon tasks. DeepSeek V4.1 Flash is a very low-cost API option, while the "
        "result quality of any model still depends on its agent harness, tools, context and verification."
    ),
    "quick_picks": [
        {
            "need": "Everyday mixed work",
            "choice": "GPT-6.2 Sol + ChatGPT Work",
            "why": "Balanced cost and multi-step work; Claude Sonnet 5.5 is a strong writing/coding alternative.",
        },
        {
            "need": "Hardest reasoning / long projects",
            "choice": "GPT-6.2 Astra; Claude Fable 5.2; Gemini 4 Carbon",
            "why": "Premium models for sustained reasoning, complex debugging and difficult analysis; pick based on task evals and tool fit.",
        },
        {
            "need": "Coding in an existing repository",
            "choice": "Codex; Claude Code; Cursor 3; GitHub Copilot agent",
            "why": "Read/edit multiple files, run tests, work with git and create PRs; use Devin for greater delegation.",
        },
        {
            "need": "Fast app prototype",
            "choice": "Replit Agent 4; Lovable; Bolt",
            "why": "Generate a working web app quickly; still require code review, tests, security and deployment checks.",
        },
        {
            "need": "Research and source synthesis",
            "choice": "Perplexity Computer; ChatGPT Work Deep Research; Gemini Deep Research Max",
            "why": "Research-focused orchestration with sources and structured reports.",
        },
        {
            "need": "Business process automation",
            "choice": "Microsoft Copilot Studio; ChatGPT Workspace Agents; Manus 2.0",
            "why": "Connectors, scheduled/event-driven work, permissions and multi-step actions.",
        },
        {
            "need": "Image / video / voice",
            "choice": "Midjourney V8.2 / Runway Gen-4.5 / ElevenLabs v4",
            "why": "Specialist tools outperform general chat models for dedicated media production.",
        },
    ],
}

AGENT_PRINCIPLE = {
    "title": "1. What exactly is an AI agent?",
    "definition": (
        "A foundation model is the reasoning engine. An agent is the model plus an execution harness: "
        "tools, memory/context management, permissions, planning, retries, integrations and a way to "
        "verify or deliver results. The model writes the plan; the harness makes it possible to act on "
        "files, code, browsers or business systems."
    ),
    "loop": ["Gather Context", "Take Action", "Verify"],
    "layers": [
        {
            "layer": "Model",
            "role": "Reasoning Engine",
            "contributes": "Language, reasoning, code generation, vision and tool-call decisions",
            "example": "GPT-6.2 Sol, Claude Sonnet 5.5, Gemini 4 Neon",
            "detail": (
                "Provides intelligence, planning, code synthesis, and tool-call decisions. "
                "Alone, a model only outputs text or tool requests—it cannot execute them."
            ),
        },
        {
            "layer": "Agent harness",
            "role": "Execution & Orchestration",
            "contributes": "Task planning, tool execution, context handling, retries, subagents, state and approvals",
            "example": "Codex, Claude Code, Gemini Antigravity",
            "detail": (
                "Turns model decisions into real actions. Manages context compaction, retry logic, "
                "subagent coordination, sandboxes, and approval gates."
            ),
        },
        {
            "layer": "Connectors / tools",
            "role": "Interfaces to Systems",
            "contributes": "Repository, shell, browser, files, spreadsheets, CRM, ticketing, APIs",
            "example": "GitHub, MCP servers, Google Workspace, Microsoft 365",
            "detail": (
                "Gives the harness reach into actual workspaces—reading files, running terminal commands, "
                "browsing web pages, or querying enterprise APIs."
            ),
        },
        {
            "layer": "Verification",
            "role": "Deterministic Proof & Review",
            "contributes": "Tests, lint, references, previews, human review and audit logs",
            "example": "CI tests, pull-request review, cited research report",
            "detail": (
                "Prevents plausible-looking errors from shipping. Uses executable tests, type checks, "
                "citation checks, and human-in-the-loop approvals."
            ),
        },
    ],
    "key_distinction": (
        "Do not compare unlike things as if they were the same product. GPT-6.2 Sol is a model; Codex is an "
        "agent environment. Claude Sonnet 5.5 is a model; Claude Code is an agent. Cursor 3 is an IDE/agent "
        "workspace that can route to multiple vendors’ models. Perplexity Computer is a multi-model "
        "orchestrator, not one single foundation model."
    ),
}

RANKING = {
    "scoring_model": (
        "Importance (60%) measures how broadly useful and consequential the work is for individuals and "
        "organisations. Value-for-cost (40%) estimates capability delivered per dollar/rupee, including API "
        "token price, published subscriptions, credit predictability and access to useful tools. "
        "Composite = 0.60 × Importance + 0.40 × Value-for-cost. Scores are reasoned comparative judgements, "
        "not an industry benchmark or audited return-on-investment calculation."
    ),
    "cost_note": (
        "Cost scores are inherently approximate: API pricing per million tokens is not directly comparable "
        "with seat subscriptions or credit-based plans. Agent loops can consume far more tokens than a "
        "simple chat. The table therefore ranks practical value, not the cheapest single token."
    ),
    "how_to_read": (
        "The top places go to tools that solve important, frequently recurring work at reasonable total cost. "
        "A specialist media generator will naturally rank below a broad agent in this overall list even if "
        "it is best in its own field. The category winners in Section 5 are more useful when choosing a tool "
        "for one specific task."
    ),
    "items": [
        {
            "rank": 1,
            "agent": "ChatGPT Work + Codex / GPT-6.2 Sol",
            "importance": 10.0,
            "value_for_cost": 8.9,
            "weighted_score": 9.56,
            "best_use": "Broad work: research, writing, reports, spreadsheets, code and multi-step execution.",
            "caveat": "Use GPT-6.2 Astra for hardest projects; Sol is better value for everyday work.",
        },
        {
            "rank": 2,
            "agent": "GitHub Copilot agent",
            "importance": 9.3,
            "value_for_cost": 9.1,
            "weighted_score": 9.22,
            "best_use": "GitHub issue-to-PR workflow and IDE integration.",
            "caveat": "Cursor 3 or Codex may be better for multi-agent local/cloud orchestration.",
        },
        {
            "rank": 3,
            "agent": "Claude Code + Sonnet 5.5",
            "importance": 9.5,
            "value_for_cost": 8.7,
            "weighted_score": 9.18,
            "best_use": "Repo-wide edits, terminal workflows, tests, git and MCP integrations.",
            "caveat": "Opus 5.5 for harder architectural reasoning; Haiku 5.5 for lightweight tasks.",
        },
        {
            "rank": 4,
            "agent": "DeepSeek V4.1-Flash + agent harness",
            "importance": 8.5,
            "value_for_cost": 10.0,
            "weighted_score": 9.10,
            "best_use": "Very low-cost API option for high-volume multimodal and tool-oriented workflows.",
            "caveat": "V4-Pro for harder reasoning; use an execution harness and independent checks.",
        },
        {
            "rank": 5,
            "agent": "Google Antigravity + Gemini 4 Neon",
            "importance": 9.0,
            "value_for_cost": 8.8,
            "weighted_score": 8.92,
            "best_use": "Agentic coding with parallel subagents, isolated worktrees and verification artefacts.",
            "caveat": "Carbon for hardest tasks; Hydrogen for fast bounded sub-tasks.",
        },
        {
            "rank": 6,
            "agent": "Cursor 3 + chosen frontier model",
            "importance": 9.2,
            "value_for_cost": 7.8,
            "weighted_score": 8.64,
            "best_use": "Multi-agent coding workspace across repos, worktrees, local and cloud.",
            "caveat": "Model API usage can be separate from subscription cost.",
        },
        {
            "rank": 7,
            "agent": "Perplexity Computer",
            "importance": 8.7,
            "value_for_cost": 8.2,
            "weighted_score": 8.50,
            "best_use": "Multi-model orchestration for research and end-to-end deliverables.",
            "caveat": "ChatGPT Work or Gemini Deep Research for different connected-source/tool requirements.",
        },
        {
            "rank": 8,
            "agent": "Replit Agent 4",
            "importance": 8.0,
            "value_for_cost": 8.6,
            "weighted_score": 8.24,
            "best_use": "Rapid app production with design, backend, auth, database and deployment.",
            "caveat": "Codex/Claude Code/Devin better for deeper work in an established repo.",
        },
        {
            "rank": 9,
            "agent": "Devin",
            "importance": 8.8,
            "value_for_cost": 7.2,
            "weighted_score": 8.16,
            "best_use": "Delegated engineering tasks with own execution environment and browser QA.",
            "caveat": "Codex or Claude Code may be more economical for tightly supervised coding.",
        },
        {
            "rank": 10,
            "agent": "Manus 2.0",
            "importance": 8.5,
            "value_for_cost": 7.3,
            "weighted_score": 8.02,
            "best_use": "General autonomous production: websites, mobile apps, slides and video.",
            "caveat": "Credit consumption varies with task duration and virtual machine/API use.",
        },
        {
            "rank": 11,
            "agent": "Lovable",
            "importance": 7.8,
            "value_for_cost": 8.1,
            "weighted_score": 7.92,
            "best_use": "Low-friction web app creation and iterative UI work.",
            "caveat": "Requires backend, security and production review.",
        },
        {
            "rank": 12,
            "agent": "Bolt",
            "importance": 7.8,
            "value_for_cost": 8.0,
            "weighted_score": 7.88,
            "best_use": "Fast prompt-to-web-app and website scaffolding.",
            "caveat": "Token usage increases with larger projects.",
        },
        {
            "rank": 13,
            "agent": "Microsoft Copilot Studio",
            "importance": 9.0,
            "value_for_cost": 6.0,
            "weighted_score": 7.80,
            "best_use": "Enterprise agents, flows, connectors and multi-channel publishing.",
            "caveat": "Strong for Microsoft ecosystems; expensive/overbuilt for an individual.",
        },
        {
            "rank": 14,
            "agent": "ElevenLabs v4",
            "importance": 7.4,
            "value_for_cost": 8.1,
            "weighted_score": 7.68,
            "best_use": "Expressive speech and narration.",
            "caveat": "Specialist audio tool rather than general-purpose productivity agent.",
        },
        {
            "rank": 15,
            "agent": "Midjourney V8.2",
            "importance": 7.5,
            "value_for_cost": 7.8,
            "weighted_score": 7.62,
            "best_use": "Image generation and visual concepting.",
            "caveat": "Specialist image tool; not a code, research or office agent.",
        },
        {
            "rank": 16,
            "agent": "Runway Gen-4.5",
            "importance": 7.5,
            "value_for_cost": 7.0,
            "weighted_score": 7.30,
            "best_use": "Short-form text-to-video and image-to-video.",
            "caveat": "Credits and short generation durations affect cost per finished clip.",
        },
    ],
}

PROVIDERS = [
    {
        "id": "openai",
        "name": "OpenAI — GPT models and Codex",
        "short_name": "OpenAI",
        "summary": (
            "Latest named family in the snapshot: GPT-6.2. GPT-6.2 Astra and GPT-6.2 Sol were announced on "
            "17 November 2026. The API catalogue describes Astra as the flagship for the hardest projects and "
            "Sol as a price-performance workhorse for everyday coding and agents. [1][2]"
        ),
        "agent_notes": [
            "Codex is the agent layer: app, CLI and IDE surfaces plus a managed Agents API/harness. It can inspect repositories, edit files, run commands and tests, use tools/MCP, resume sessions, delegate to subagents, and operate in configured sandboxes. In the 2026 product expansion, Codex also gained desktop computer interaction, parallel agents and repeatable work. Use GPT-6.2 Sol as the value-oriented default; move to Astra for the hardest codebase or professional-work tasks. [3][4]",
            "ChatGPT Work is the broader productivity agent: research, analysis, connected apps/files, finished documents, spreadsheets, presentations, reports and Sites, with scheduled tasks on supported plans. Work and Codex are separate experiences: Work is for documents/research/apps; Codex is for repositories, commands and tests. [5]",
        ],
        "models": [
            {
                "version": "GPT-6.2 Astra",
                "release": "2026-11-17",
                "positioning": "Premium frontier model",
                "best_at": "Most demanding reasoning, complex coding and professional work",
                "strengths": "Long-horizon diagnosis, multi-file changes, research-to-document/slide work, structured verification",
                "input_cost": "$8",
                "output_cost": "$40",
                "context": "1.05M",
                "access": "Standard API",
                "notes": "Premium: reserve for hard tasks.",
            },
            {
                "version": "GPT-6.2 Sol",
                "release": "2026-11-17",
                "positioning": "Balanced frontier/workhorse",
                "best_at": "Everyday coding, writing and agents at scale",
                "strengths": "Strong generalist; multi-step work, code edits, reports and tool workflows",
                "input_cost": "$2",
                "output_cost": "$10",
                "context": "1.05M",
                "access": "Standard API",
                "notes": "Strong general default.",
            },
            {
                "version": "GPT-6.1 Sol",
                "release": "2026",
                "positioning": "Previous generation",
                "best_at": "Previous efficient complex-work model",
                "strengths": "Long projects and repeated tasks when its access/limits make sense",
                "input_cost": "$2",
                "output_cost": "$10",
                "context": "500K default in Codex",
                "access": "API / Codex",
                "notes": "Use if available and evaluation favors it.",
            },
            {
                "version": "GPT-6.1 Terra",
                "release": "2026",
                "positioning": "Efficient general model",
                "best_at": "Fast, efficient general-purpose agent model",
                "strengths": "Writing, visual understanding, desktop/computer use, routine workflows",
                "input_cost": "$1",
                "output_cost": "$5",
                "context": "Varies",
                "access": "API / Work",
                "notes": "Faster/lower-cost task option.",
            },
            {
                "version": "GPT-6 Luna",
                "release": "2026",
                "positioning": "Lightweight model",
                "best_at": "High-volume lightweight work",
                "strengths": "Summaries, extraction, classification, repetitive small coding and routing",
                "input_cost": "$0.10",
                "output_cost": "$0.50",
                "context": "Varies",
                "access": "API / Work",
                "notes": "Low-cost; not premium reasoning.",
            },
        ],
    },
    {
        "id": "anthropic",
        "name": "Anthropic — Claude models and Claude Code",
        "short_name": "Anthropic",
        "summary": (
            "Anthropic’s current lineup uses capability tiers rather than one linear 'best model' ladder. "
            "Fable and Mythos are intended for the most demanding technical and long-horizon work; Opus is "
            "the premium daily driver; Sonnet balances intelligence, speed and cost; Haiku is designed for "
            "high-volume low-latency work. [6][7]"
        ),
        "agent_notes": [
            "Claude Code is a terminal-first coding agent. Its documented loop is gather context → take action → verify. It can search and read repositories, make coordinated multi-file edits, run shell commands, builds and tests, work with git, create commits/PRs, and extend its toolset using MCP, skills, hooks and subagents. Execution can be local, cloud or remote-control. It is one of the strongest options for existing codebases because it is built to understand project-wide relationships rather than only the active editor tab. [8][9]",
            "Claude Code has continuous product releases; 'Sonnet 5.5' or 'Opus 5.5' describes the model, not a Claude Code software version. Claude Pro is listed at $20/month monthly (or $17/month when billed annually) and includes Claude Code; higher usage tiers cost more. API pricing is separate from subscription usage. [10]",
        ],
        "models": [
            {
                "version": "Claude Fable 5.2",
                "release": "2026-11-09",
                "positioning": "Premium long-horizon model",
                "best_at": "Demanding reasoning and long-horizon agentic work",
                "strengths": "Use when Opus at higher effort still falls short; strong as an advisor/orchestrator",
                "input_cost": "$8",
                "output_cost": "$40",
                "context": "1M",
                "access": "API / approved products",
                "notes": "Use when Opus at higher effort is insufficient.",
            },
            {
                "version": "Claude Mythos 5.2",
                "release": "2026-11-09",
                "positioning": "Restricted-access model",
                "best_at": "Same underlying capability family as Fable, with restricted access programmes",
                "strengths": "Not a general consumer choice; access is controlled for verified organisations",
                "input_cost": "$8",
                "output_cost": "$40",
                "context": "1M",
                "access": "Verified organisations",
                "notes": "Not a general consumer option.",
            },
            {
                "version": "Claude Opus 5.5",
                "release": "2026-09-22",
                "positioning": "Premium daily driver",
                "best_at": "Long-running agentic coding and knowledge work",
                "strengths": "Best premium everyday Claude option for architecture, debugging and professional analysis",
                "input_cost": "$4",
                "output_cost": "$20",
                "context": "1M",
                "access": "Claude / API",
                "notes": "Strong premium option.",
            },
            {
                "version": "Claude Sonnet 5.5",
                "release": "2026-09-28",
                "positioning": "Balanced high-performance model",
                "best_at": "Strong speed/intelligence balance",
                "strengths": "Best default for most coding, writing, editing and tool use",
                "input_cost": "$2",
                "output_cost": "$10",
                "context": "1M",
                "access": "Claude / API",
                "notes": "Default Claude coding/work model.",
            },
            {
                "version": "Claude Haiku 5.5",
                "release": "2026-10-07",
                "positioning": "Fast low-cost model",
                "best_at": "Fast, high-volume operations",
                "strengths": "Summaries, extraction, routing, lightweight subagents and browser tasks",
                "input_cost": "from $0.10",
                "output_cost": "from $0.50",
                "context": "1M",
                "access": "Claude / API",
                "notes": "Best for small repeatable tasks.",
            },
        ],
    },
    {
        "id": "google",
        "name": "Google — Gemini models and agent products",
        "short_name": "Google",
        "summary": (
            "The Gemini 4 family is organised around different work profiles rather than a single speed/quality "
            "setting. Carbon is the deepest model for the most difficult work; Argon is positioned as a frontier "
            "general-work model; Neon balances frontier reasoning with fast end-to-end completion; Hydrogen is "
            "the fast execution-oriented option. Gemini 3.8 Flash remains an economical workhorse. [11][12]"
        ),
        "agent_notes": [
            "Google Antigravity is the agent-first developer environment. Its published architecture includes synchronous editing/tool execution, asynchronous subagents, parallel execution, scheduled background sidecars and structured verification artefacts.",
            "Gemini CLI is the terminal option with plan mode, subagents, MCP, hooks, sandboxing and headless automation. Gemini Spark is a desktop/workspace agent that can work with local files and Google Workspace. Gemini Deep Research and Deep Research Max target cited, multi-step web and enterprise research. [13][14][15][16]",
        ],
        "models": [
            {
                "version": "Gemini 4 Carbon",
                "release": "2026-11-10",
                "positioning": "Frontier reasoning model",
                "best_at": "Hardest long-horizon coding, scientific reasoning and complex knowledge work",
                "strengths": "Choose for unusually difficult, open-ended tasks and extended verification",
                "input_cost": "Check live pricing",
                "output_cost": "Check live pricing",
                "context": "Check live pricing",
                "access": "Gemini / API / Antigravity",
                "notes": "Premium deep-work tier.",
            },
            {
                "version": "Gemini 4 Argon",
                "release": "2026-10-13",
                "positioning": "Frontier general model",
                "best_at": "Broad complex software engineering and enterprise knowledge work",
                "strengths": "Strong general frontier option for engineering, finance/legal knowledge work and cyber defence",
                "input_cost": "Check live pricing",
                "output_cost": "Check live pricing",
                "context": "Check live pricing",
                "access": "Gemini / API / Antigravity",
                "notes": "Good general frontier choice.",
            },
            {
                "version": "Gemini 4 Neon",
                "release": "2026-11-18",
                "positioning": "Balanced frontier model",
                "best_at": "Production-grade code, analytical reasoning and high-frequency complex workflows",
                "strengths": "Best-balanced Gemini 4 choice for repository refactors and multi-step professional work",
                "input_cost": "Check live pricing",
                "output_cost": "Check live pricing",
                "context": "Check live pricing",
                "access": "Gemini / Antigravity",
                "notes": "High judgement orchestrator.",
            },
            {
                "version": "Gemini 4 Hydrogen",
                "release": "2026-11-12",
                "positioning": "Fast execution model",
                "best_at": "Fast everyday execution",
                "strengths": "Useful as an executor/subagent for bounded tasks and parallel work",
                "input_cost": "Check live pricing",
                "output_cost": "Check live pricing",
                "context": "Check live pricing",
                "access": "Gemini / Antigravity",
                "notes": "Executor/subagent profile.",
            },
            {
                "version": "Gemini 3.8 Flash",
                "release": "2026-09-02",
                "positioning": "Efficient workhorse",
                "best_at": "Fast coding and agentic workflows at lower cost",
                "strengths": "Good budget/latency workhorse; API price shown at $0.75 input / $3.75 output through 31 Dec 2026",
                "input_cost": "$0.75",
                "output_cost": "$3.75",
                "context": "Check live pricing",
                "access": "Gemini API",
                "notes": "Listed price through 2026-12-31; scheduled change 2027-01-01.",
            },
        ],
    },
    {
        "id": "xai",
        "name": "xAI / SpaceXAI — Grok and Grok Build",
        "short_name": "xAI",
        "summary": (
            "Grok 4.7 is positioned for difficult multi-hour work across software engineering, data science, "
            "finance, legal and office tasks. Grok Build adds an agent window, cloud execution, model routing "
            "and automation. It distinguishes the frontier 4.7 model from Composer, which remains the quicker "
            "daily-coding choice. [17][18]"
        ),
        "agent_notes": [
            "Grok Build adds an agent window, cloud execution, model routing and automation, distinguishing frontier Grok 4.7 from Composer 2.5 for everyday speed.",
        ],
        "models": [
            {
                "version": "Grok 4.7",
                "release": "2026-09-21",
                "positioning": "Frontier coding/knowledge model",
                "best_at": "Hard, long-running coding and knowledge work",
                "strengths": "256K standard context / 500K max; stronger self-verification; high/xhigh effort for difficult tasks",
                "input_cost": "$2",
                "output_cost": "$6",
                "context": "256K standard / 500K max",
                "access": "Grok Build / API",
                "notes": "Stronger self-verification; higher reasoning effort.",
            },
            {
                "version": "Grok 4.6",
                "release": "2026-08-12",
                "positioning": "Previous long-run agent model",
                "best_at": "Longer agent runs and more ambitious interactive/visual work",
                "strengths": "Previous generation; new work should generally start with 4.7",
                "input_cost": "Check current pricing",
                "output_cost": "Check current pricing",
                "context": "Check current pricing",
                "access": "Grok Build",
                "notes": "4.7 generally preferred for new difficult work.",
            },
            {
                "version": "Grok 4.5",
                "release": "2026-07-16",
                "positioning": "General-purpose model",
                "best_at": "General-purpose reasoning and coding",
                "strengths": "Still useful for lighter work where available",
                "input_cost": "Check current pricing",
                "output_cost": "Check current pricing",
                "context": "Check current pricing",
                "access": "Grok",
                "notes": "Previous version.",
            },
            {
                "version": "Composer 2.5",
                "release": "Current product model",
                "positioning": "Fast coding model",
                "best_at": "Fast everyday coding",
                "strengths": "Speed/cost option within Grok Build/Cursor model routing; not the premium long-task model",
                "input_cost": "Pool/plan dependent",
                "output_cost": "Pool/plan dependent",
                "context": "Pool/plan dependent",
                "access": "Grok Build / Cursor",
                "notes": "Not a substitute for 4.7 on very hard tasks.",
            },
        ],
    },
    {
        "id": "deepseek",
        "name": "DeepSeek — V4 generation",
        "short_name": "DeepSeek",
        "summary": (
            "DeepSeek’s own release notes describe V4.1-Flash as a model with native visual understanding and "
            "improved throughput. Its benchmark figures are vendor-reported, and agent results depend on the "
            "DeepSeek harness and evaluation setup. Do not treat a benchmark number from one vendor as directly "
            "comparable with another vendor’s score unless the test, harness, settings and date are identical. [19]"
        ),
        "agent_notes": [
            "Requires pairing with an execution harness and independent verification checks for production workflows.",
        ],
        "models": [
            {
                "version": "DeepSeek V4-Pro",
                "release": "2026-04-24",
                "positioning": "Higher-capability V4 branch",
                "best_at": "More difficult reasoning, code and complex tasks",
                "strengths": "Higher-capability V4 branch; open-weight family; use for harder workloads when supported by your harness",
                "input_cost": "Very competitive API pricing",
                "output_cost": "Check official live rate",
                "context": "1M reported",
                "access": "API / open-weight ecosystem",
                "notes": "More demanding branch; check live pricing.",
            },
            {
                "version": "DeepSeek V4.1-Flash",
                "release": "2026-09-10",
                "positioning": "Low-cost multimodal workhorse",
                "best_at": "Low-cost, fast, multimodal and agent-oriented work",
                "strengths": "Smallest model in the V4 architecture family; good candidate for high-volume coding, classification and tool workflows",
                "input_cost": "Among strongest value candidates",
                "output_cost": "Rate varies by time/cache",
                "context": "Check official live price",
                "access": "API / agent harness",
                "notes": "Outstanding cost candidate; independent price guides vary.",
            },
        ],
    },
    {
        "id": "openweight",
        "name": "Mistral and Meta — open-weight / deployable options",
        "short_name": "Mistral & Meta",
        "summary": (
            "Mistral Devstral 2 (123B) and Devstral Small 2 (24B) are open-weight coding-agent models introduced "
            "with Mistral Vibe CLI. Meta Llama 4 Scout and Maverick are multimodal open-weight model options. [20][21]"
        ),
        "agent_notes": [
            "Devstral 2 targets end-to-end software engineering; Small 2 is aimed at codebase exploration, tool use and multi-file editing, with a smaller deployment footprint. Attractive when ownership, customisation or local/self-hosted deployment matters more than turnkey consumer convenience. [20]",
            "Meta Llama 4 Scout emphasises long context and efficient visual/text understanding; Maverick is the larger, more capable general multimodal option. Llama is not an out-of-the-box coding agent: a separate harness, runtime, security boundaries, retrieval and tools must be built or selected. [21]",
        ],
        "models": [
            {
                "version": "Devstral 2 (123B)",
                "release": "2025-12-09",
                "positioning": "Open-weight coding model",
                "best_at": "Autonomous software engineering and end-to-end coding workflows",
                "strengths": "Full end-to-end coding agent model with Mistral Vibe CLI",
                "input_cost": "Self-host / Vibe CLI",
                "output_cost": "Self-host / Vibe CLI",
                "context": "256K",
                "access": "Vibe CLI / self-host",
                "notes": "Useful when self-hosting/customisation matters.",
            },
            {
                "version": "Devstral Small 2 (24B)",
                "release": "2025-12-09",
                "positioning": "Lightweight open coding model",
                "best_at": "Codebase exploration, tool use, multi-file editing",
                "strengths": "Smaller deployment footprint for local/self-hosted workflows",
                "input_cost": "Local / Vibe CLI",
                "output_cost": "Local / Vibe CLI",
                "context": "256K",
                "access": "Vibe CLI / local",
                "notes": "Smaller deployment footprint.",
            },
            {
                "version": "Llama 4 Scout",
                "release": "2025-04-05",
                "positioning": "Open-weight multimodal model",
                "best_at": "Efficient long-context text/visual understanding",
                "strengths": "10M context as specified by Meta",
                "input_cost": "Self-host / third party",
                "output_cost": "Self-host / third party",
                "context": "10M as specified by Meta",
                "access": "Self-host / third party",
                "notes": "Requires separate agent harness.",
            },
            {
                "version": "Llama 4 Maverick",
                "release": "2025-04-05",
                "positioning": "Open-weight multimodal model",
                "best_at": "More capable general multimodal deployment and customisation",
                "strengths": "Larger general multimodal deployment option",
                "input_cost": "Self-host / third party",
                "output_cost": "Self-host / third party",
                "context": "1M as specified by Meta",
                "access": "Self-host / third party",
                "notes": "Infrastructure and model hosting costs matter.",
            },
        ],
    },
]

PLATFORMS = [
    {
        "name": "OpenAI Codex",
        "version_status": "Continuous; GPT-6.2 Astra/Sol",
        "category": "Coding Agent",
        "best_at": "Existing repositories and professional coding workflows",
        "capabilities": "File operations, terminal, tests, sandbox, MCP, subagents, cloud/desktop workflows, review PRs",
        "cost": "Model API rates or plan credits; Astra costs materially more than Sol",
        "fit": "Use for code changes that must be run and tested.",
        "url": "https://developers.openai.com/api/docs/guides/agents-api/overview",
    },
    {
        "name": "ChatGPT Work",
        "version_status": "Launched 2026; continuous updates",
        "category": "Productivity & Research",
        "best_at": "Research, documents, spreadsheets, presentations and connected apps",
        "capabilities": "Research, analysis, files, connected apps, documents, sheets, slides, reports, sites, scheduled tasks",
        "cost": "Paid-plan/credit allowance; tool actions and long jobs consume allowance",
        "fit": "Use for multi-step office and research work; not a code IDE.",
        "url": "https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex",
    },
    {
        "name": "Claude Code",
        "version_status": "Continuous product; Claude 5.5/Fable 5.2 models",
        "category": "Coding Agent",
        "best_at": "Deep codebase and terminal work",
        "capabilities": "Read/edit repository, run commands/tests, git, PRs, MCP, hooks, skills, subagents",
        "cost": "Pro subscription or API tokens; long agent loops can consume significant tokens",
        "fit": "Excellent when the agent must understand multiple files and verify edits.",
        "url": "https://code.claude.com/docs/en/how-claude-code-works",
    },
    {
        "name": "Google Antigravity",
        "version_status": "Agent-first developer workspace",
        "category": "Coding Agent",
        "best_at": "Parallel coding agents / multi-agent software engineering",
        "capabilities": "Subagents, isolated worktrees, visual artefacts, scheduled sidecars, verification loops, Gemini 4 models",
        "cost": "Google AI plan / usage limits; some models require paid Google AI tiers",
        "fit": "Best for multi-agent coding with Gemini 4 profiles.",
        "url": "https://antigravity.google/docs/overview",
    },
    {
        "name": "Gemini CLI",
        "version_status": "Continuous CLI agent",
        "category": "Coding Agent",
        "best_at": "Terminal workflows and automation",
        "capabilities": "Search/fetch, plan mode, subagents, MCP, hooks, sandbox, headless automation",
        "cost": "Free tier/API quotas/model tier dependent; low entry barrier",
        "fit": "Good for developer automation and scripted use.",
        "url": "https://github.com/google-gemini/gemini-cli",
    },
    {
        "name": "GitHub Copilot agent",
        "version_status": "Continuous GitHub service",
        "category": "Coding Agent",
        "best_at": "Issue-to-PR workflow in GitHub",
        "capabilities": "Cloud research, plans, branch changes, pull request, recurring/event-driven agent workflows",
        "cost": "Pro $10 / Pro+ $39 / Max $100 monthly; usage credits/limits apply",
        "fit": "Great when work already lives in GitHub.",
        "url": "https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-github-copilot-agents",
    },
    {
        "name": "Cursor 3",
        "version_status": "Version 3 (2026-04-02)",
        "category": "Coding Agent",
        "best_at": "Multi-agent IDE/workspace across repos and local/cloud",
        "capabilities": "Parallel agents across repos and local, worktree, cloud, remote SSH; design mode, PR review",
        "cost": "Premium $30/month; third-party models may add usage costs",
        "fit": "Strong editor-centric workflow with model choice.",
        "url": "https://cursor.com/blog/cursor-3",
    },
    {
        "name": "Devin",
        "version_status": "Continuous autonomous engineer",
        "category": "Coding Agent",
        "best_at": "Delegated end-to-end software tasks",
        "capabilities": "Own VM/browser, code, tests, QA recordings and pull request workflow",
        "cost": "Free, Pro $20 / Max $200 monthly; Teams usage-based/minimum spend",
        "fit": "More autonomous; budget for task compute.",
        "url": "https://cognition.com/blog/new-self-serve-plans-for-devin",
    },
    {
        "name": "Replit Agent 4",
        "version_status": "Version 4 (2026-03-11)",
        "category": "App Builder",
        "best_at": "Build, run and deploy complete app prototypes",
        "capabilities": "Design variants/canvas, parallel agents, authentication, database, backend/frontend, hosting",
        "cost": "Core $20 / Pro $100 monthly annual view; effort/credits matter",
        "fit": "Fast for new apps; check generated app before production.",
        "url": "https://replit.com/blog/introducing-agent-4-built-for-creativity",
    },
    {
        "name": "Lovable",
        "version_status": "Continuous AI software engineer",
        "category": "App Builder",
        "best_at": "Web app generation and UI production",
        "capabilities": "Prompt-driven websites/web apps, incremental modifications, cloud/AI features/connectors",
        "cost": "Free daily build credits; paid credit balances metered",
        "fit": "Good UI/app scaffold; production security needs review.",
        "url": "https://lovable.dev/pricing",
    },
    {
        "name": "Bolt",
        "version_status": "Continuous AI app builder",
        "category": "App Builder",
        "best_at": "Fast web app/site scaffolding",
        "capabilities": "Prompt-to-app, hosting, databases and custom domains",
        "cost": "Pro $25/month with token allowance; usage depends on task size",
        "fit": "Fast prototyping; token budget depends on task size.",
        "url": "https://bolt.new/pricing",
    },
    {
        "name": "Perplexity Computer",
        "version_status": "Computer multi-model orchestrator",
        "category": "Productivity & Research",
        "best_at": "Research-to-deliverable workflows",
        "capabilities": "Routes to 20+ models, subagents, connected apps, reports/apps/dashboards",
        "cost": "Pro $17 / Max $167 monthly annual-equivalent; credit limits apply",
        "fit": "Good research and multi-tool work; credits vary by plan.",
        "url": "https://www.perplexity.ai/en-GB/hub/academy/what-is-perplexity-computer",
    },
    {
        "name": "Manus 2.0",
        "version_status": "Manus 2.0 / Lite / Max",
        "category": "General Autonomous",
        "best_at": "General autonomous production workflows",
        "capabilities": "Websites, mobile apps, slides, videos, cloud computer, scheduled automations",
        "cost": "Free Lite; Pro starts $20/month with 4,000 credits",
        "fit": "Credits consume LLM, virtual machine and external API resources.",
        "url": "https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus",
    },
    {
        "name": "Microsoft Copilot Studio",
        "version_status": "Continuous enterprise agent builder",
        "category": "Enterprise Automation",
        "best_at": "Business workflows in Microsoft ecosystem",
        "capabilities": "Custom agents, flows, knowledge, connectors, external channels, analytics",
        "cost": "India: ₹16,640 per 25,000-credit pack/month",
        "fit": "Best for enterprise deployment, not individual student tasks.",
        "url": "https://www.microsoft.com/en-in/copilot/microsoft-copilot-studio",
    },
]

SPECIALIST_MEDIA = [
    {
        "product": "Midjourney V8.2",
        "best_at": "Image generation and visual concepting",
        "offers": "Current default image model; stronger aesthetic control, image quality and Edit Model replacing earlier reference/retexture tools",
        "caveat": "Subscription/GPU-time model; not a general office or coding agent",
    },
    {
        "product": "Runway Gen-4.5",
        "best_at": "Short-form video generation",
        "offers": "Text-to-video and image-to-video; detailed camera choreography and sequenced motion; 2–10 sec output at 720p",
        "caveat": "12 credits per second in current help docs; Standard/Pro/Max plans",
    },
    {
        "product": "ElevenLabs v4",
        "best_at": "High-quality speech synthesis",
        "offers": "Expressive speech in 90+ languages; Turbo variant aims at real-time latency; Scribe for transcription",
        "caveat": "Character/usage based; dedicated voice models outperform general LLM audio for production",
    },
]

CAPABILITY_MAP = [
    {
        "work_type": "Content writing",
        "best_starting": "GPT-6.2 Sol; Claude Sonnet 5.5; Gemini 4 Neon",
        "alternative": "Claude Opus 5.5 for nuanced long-form; Fable 5.2 for difficult technical synthesis",
        "limitation": "Fact-check, style and originality review; all need a human editorial pass.",
        "importance": "High",
    },
    {
        "work_type": "Editing / rewriting",
        "best_starting": "Claude Sonnet 5.5; GPT-6.2 Sol",
        "alternative": "GPT-6.2 Astra for complex docs/templates; Midjourney Edit Model for images",
        "limitation": "Model may change meaning; compare diffs and preserve source intent.",
        "importance": "High",
    },
    {
        "work_type": "Coding / Programming",
        "best_starting": "Codex + GPT-6.2 Sol/Astra; Claude Code + Sonnet/Opus 5.5; Antigravity + Gemini 4 Neon/Carbon",
        "alternative": "Devin for delegated tasks; Cursor 3 for parallel IDE work; GitHub Copilot for workflow integration",
        "limitation": "Code that compiles may still be insecure, incorrect or incomplete; build, test, type-check, lint, inspect dependencies and review diff.",
        "importance": "Very high",
    },
    {
        "work_type": "Calculations / quantitative analysis",
        "best_starting": "Python/Excel/SQL plus GPT-6.2 Astra, Claude Opus 5.5 or Gemini 4 Carbon",
        "alternative": "DeepSeek V4 family for cost-efficient analysis; GPT-6 Luna/Haiku for straightforward classification",
        "limitation": "Use executable formulas, units, tests and independent checks; do not rely on prose arithmetic.",
        "importance": "Very high",
    },
    {
        "work_type": "Research",
        "best_starting": "Perplexity Computer; ChatGPT Work Deep Research; Gemini Deep Research Max",
        "alternative": "Claude Fable/Opus for synthesis; GPT-6.2 Astra for report construction",
        "limitation": "Validate citations, event dates, publication dates, methodology and source quality.",
        "importance": "High",
    },
    {
        "work_type": "App / website production",
        "best_starting": "Replit Agent 4; Lovable; Bolt",
        "alternative": "Codex/Claude Code/Devin for hardening an existing repo; Cursor for iterative UI/code work",
        "limitation": "Generated MVP is not automatically production-ready; security and deployment checks required.",
        "importance": "Very high",
    },
    {
        "work_type": "Documents / slides / spreadsheets",
        "best_starting": "ChatGPT Work; Manus 2.0; Claude Docs/Slides",
        "alternative": "GPT-6.2 Astra for template fidelity and complex structured content",
        "limitation": "Review formulas, chart source data, formatting, source citations and output rights.",
        "importance": "High",
    },
    {
        "work_type": "Business process automation",
        "best_starting": "Copilot Studio; ChatGPT Workspace Agents; Manus 2.0",
        "alternative": "Gemini Spark for local Google Workspace workflows",
        "limitation": "Least privilege, approval gates, retries, logs, failure handling, privacy and human escalation are mandatory.",
        "importance": "High",
    },
    {
        "work_type": "Image production",
        "best_starting": "Midjourney V8.2",
        "alternative": "Specialist Firefly/other brand-safe image products for commercial workflows",
        "limitation": "Review image text rendering, fine details, likeness/brand rights and asset consistency.",
        "importance": "Medium",
    },
    {
        "work_type": "Video production",
        "best_starting": "Runway Gen-4.5",
        "alternative": "General agent for storyboard/script/shot planning, but cannot replace a video model",
        "limitation": "Short clip limits, credits and editability constraints; review output.",
        "importance": "Medium",
    },
    {
        "work_type": "Voice / narration",
        "best_starting": "ElevenLabs v4",
        "alternative": "Turbo for low-latency real-time; Scribe for transcription",
        "limitation": "Confirm pronunciation, language, consent and voice rights.",
        "importance": "Medium",
    },
    {
        "work_type": "Learning / tutoring",
        "best_starting": "GPT-6.2 Sol; Claude Sonnet 5.5; Gemini 4 Neon",
        "alternative": "Haiku/Luna/Flash for quick recall and flashcard generation",
        "limitation": "Cross-check solutions against trusted textbooks and runnable examples.",
        "importance": "High",
    },
]

PRACTICAL_COMBINATIONS = [
    {
        "workflow": "Build a web app",
        "steps": [
            "GPT-6.2 Sol/Codex or Claude Code",
            "Cursor/GitHub agent for changes",
            "Playwright/CI tests",
        ],
        "why": "One agent plans and edits; tests provide deterministic evidence; a second reviewer catches missed cases.",
    },
    {
        "workflow": "Research and write a report",
        "steps": [
            "Perplexity Computer or Gemini Deep Research Max",
            "GPT-6.2 Sol / Claude Sonnet for editing",
            "Spreadsheet for data",
        ],
        "why": "Search/sourcing, synthesis and final editing are distinct stages; citations remain attached to claims.",
    },
    {
        "workflow": "Create a presentation",
        "steps": [
            "ChatGPT Work or Manus 2.0",
            "Verify figures in Excel/Python",
            "Human design pass",
        ],
        "why": "Agent creates first draft; deterministic tools verify numbers; human reviews narrative and layout.",
    },
    {
        "workflow": "Production software release",
        "steps": [
            "Codex/Claude Code/Devin",
            "Tests, type checks, security scans",
            "Human PR approval",
        ],
        "why": "Agents can change files, but merge/deploy actions should be gated by CI and human approval.",
    },
    {
        "workflow": "Media package",
        "steps": [
            "GPT/Claude for script and shot list",
            "Midjourney for images",
            "Runway for video",
            "ElevenLabs for voice",
        ],
        "why": "Specialist tools make the asset; the general model orchestrates and revises the package.",
    },
    {
        "workflow": "Office automation",
        "steps": [
            "Copilot Studio or Workspace Agent",
            "Connectors and approvals",
            "Audit log",
        ],
        "why": "Use permissions, scopes, retries and escalation instead of giving an agent unrestricted access.",
    },
]

TIMELINE_MILESTONES = [
    {"name": "Claude Sonnet 3.5", "provider": "Anthropic", "date": "2024-06-21", "category": "Model milestone"},
    {"name": "Midjourney V7", "provider": "Midjourney", "date": "2025-04-03", "category": "Image model"},
    {"name": "Llama 4 Scout / Maverick", "provider": "Meta", "date": "2025-04-05", "category": "Model milestone"},
    {"name": "Devstral 2 + Small 2", "provider": "Mistral", "date": "2025-12-09", "category": "Open-weight coding model"},
    {"name": "Replit Agent 4", "provider": "Replit", "date": "2026-03-11", "category": "App-building agent"},
    {"name": "Cursor 3", "provider": "Cursor", "date": "2026-04-02", "category": "Agent workspace"},
    {"name": "Gemini Deep Research / Max", "provider": "Google", "date": "2026-04-21", "category": "Research agent"},
    {"name": "DeepSeek V4", "provider": "DeepSeek", "date": "2026-04-24", "category": "Model family"},
    {"name": "Midjourney V8.1", "provider": "Midjourney", "date": "2026-06-11", "category": "Image model"},
    {"name": "Gemini Spark desktop update", "provider": "Google", "date": "2026-06-30", "category": "Desktop/workspace agent"},
    {"name": "Claude Sonnet 5", "provider": "Anthropic", "date": "2026-06-30", "category": "Model milestone"},
    {"name": "ChatGPT Work", "provider": "OpenAI", "date": "2026-07-09", "category": "Product launch"},
    {"name": "Grok 4.5", "provider": "xAI", "date": "2026-07-16", "category": "Model milestone"},
    {"name": "Midjourney V8.2", "provider": "Midjourney", "date": "2026-07-24", "category": "Image model"},
    {"name": "Grok 4.6", "provider": "xAI", "date": "2026-08-12", "category": "Model milestone"},
    {"name": "Gemini 3.7 Flash", "provider": "Google", "date": "2026-08-13", "category": "Model milestone"},
    {"name": "Gemini 3.8 Flash", "provider": "Google", "date": "2026-09-02", "category": "Model milestone"},
    {"name": "DeepSeek V4.1 Flash", "provider": "DeepSeek", "date": "2026-09-10", "category": "Model milestone"},
    {"name": "Grok 4.7", "provider": "xAI", "date": "2026-09-21", "category": "Model milestone"},
    {"name": "Claude Opus 5.5", "provider": "Anthropic", "date": "2026-09-22", "category": "Model milestone"},
    {"name": "Claude Sonnet 5.5", "provider": "Anthropic", "date": "2026-09-28", "category": "Model milestone"},
    {"name": "Manus 2.0", "provider": "Manus", "date": "2026-09-28", "category": "Agent platform"},
    {"name": "Claude Haiku 5.5", "provider": "Anthropic", "date": "2026-10-07", "category": "Model milestone"},
    {"name": "Gemini 4 Argon", "provider": "Google", "date": "2026-10-13", "category": "Model milestone"},
    {"name": "Claude Fable / Mythos 5.2", "provider": "Anthropic", "date": "2026-11-09", "category": "Model milestone"},
    {"name": "Gemini 4 Carbon", "provider": "Google", "date": "2026-11-10", "category": "Model milestone"},
    {"name": "Gemini 4 Hydrogen", "provider": "Google", "date": "2026-11-12", "category": "Model milestone"},
    {"name": "GPT-6.2 Astra / Sol", "provider": "OpenAI", "date": "2026-11-17", "category": "Model milestone"},
    {"name": "Gemini 4 Neon", "provider": "Google", "date": "2026-11-18", "category": "Model milestone"},
]

PRICE_SNAPSHOT = [
    {"product": "GPT-6.2 Sol API", "unit": "USD per 1M tokens", "type": "API", "price": "2.00 input / 10.00 output", "notes": "Strong flagship-workhorse balance; prompt caching and background windows change effective spend.", "source": "OpenAI pricing"},
    {"product": "GPT-6.2 Astra API", "unit": "USD per 1M tokens", "type": "API", "price": "8.00 input / 40.00 output", "notes": "Premium reasoning costs about 4× Sol at standard listed rates; reserve for tasks where quality difference matters.", "source": "OpenAI pricing"},
    {"product": "GPT-6 Luna API", "unit": "USD per 1M tokens", "type": "API", "price": "0.10 input / 0.50 output", "notes": "Low-cost lightweight tasks; not a replacement for frontier reasoning.", "source": "OpenAI pricing"},
    {"product": "Claude Sonnet 5.5 API", "unit": "USD per 1M tokens", "type": "API", "price": "2.00 input / 10.00 output", "notes": "Close to GPT-6.2 Sol token pricing in listed base rates; 1M context; cache rates separate.", "source": "Anthropic pricing"},
    {"product": "Claude Opus 5.5 API", "unit": "USD per 1M tokens", "type": "API", "price": "4.00 input / 20.00 output", "notes": "Premium coding/knowledge work tier; use for complex tasks.", "source": "Anthropic pricing"},
    {"product": "Claude Haiku 5.5 API", "unit": "USD per 1M tokens", "type": "API", "price": "from 0.10 input / 0.50 output", "notes": "Strong candidate for routing, extraction and lightweight subagents; prompt-length tiers and caching may affect rate.", "source": "Anthropic pricing"},
    {"product": "Gemini 3.8 Flash API", "unit": "USD per 1M tokens", "type": "API", "price": "0.75 input / 3.75 output", "notes": "Through 31 Dec 2026; Google page lists a scheduled price change on 1 Jan 2027; recheck before starting a long contract.", "source": "Google API pricing"},
    {"product": "Grok 4.7 API", "unit": "USD per 1M tokens", "type": "API", "price": "2.00 input / 6.00 output", "notes": "Frontier coding/knowledge work at a lower output price than many premium peers; higher-context tiers may vary.", "source": "Grok model page"},
    {"product": "Claude Pro", "unit": "USD / month", "type": "Subscription", "price": "20 monthly; 17 annual equivalent", "notes": "Includes Claude Code; subscription allowance is not the same as unlimited API usage.", "source": "Claude plans"},
    {"product": "GitHub Copilot Pro / Pro+ / Max", "unit": "USD / month", "type": "Subscription", "price": "10 / 39 / 100", "notes": "AI credit allowances differ by plan; current model access depends on tier.", "source": "GitHub plans"},
    {"product": "Cursor Premium", "unit": "USD / month", "type": "Subscription", "price": "30", "notes": "Third-party model API usage may be charged separately from subscription.", "source": "Cursor pricing"},
    {"product": "Devin Pro / Max", "unit": "USD / month", "type": "Subscription", "price": "20 / 200", "notes": "Included usage quotas; Team minimum and extra compute can change total cost.", "source": "Cognition plans"},
    {"product": "Replit Core / Pro", "unit": "USD / month", "type": "Subscription", "price": "20 / 100", "notes": "Annual billing view; credit/effort-based model usage; cost controls are important.", "source": "Replit plans"},
    {"product": "Manus Pro", "unit": "USD / month", "type": "Subscription", "price": "Starts at 20; 4,000 credits", "notes": "Credits include LLM, virtual machine and third-party API resource use.", "source": "Manus plan page"},
    {"product": "Perplexity Pro / Max", "unit": "USD / month annual equivalent", "type": "Subscription", "price": "17 / 167", "notes": "Computer credits and research limits matter; the Max tier is for heavy use.", "source": "Perplexity plans"},
    {"product": "Copilot Studio (India)", "unit": "INR / 25,000 credits / month", "type": "Enterprise", "price": "₹16,640", "notes": "Tenant pack; GST extra; enterprise agent economics, not intended as a low-cost student subscription.", "source": "Microsoft India"},
    {"product": "Runway Standard / Pro / Max", "unit": "USD / month", "type": "Subscription", "price": "15 / 35 / 95", "notes": "Gen-4.5 credits: 12 credits per second in help docs; plan page varies.", "source": "Runway pricing"},
    {"product": "Lovable Free", "unit": "Credits", "type": "Credits", "price": "5 build credits/day up to 30/month", "notes": "Paid credits and cloud/AI feature usage vary.", "source": "Lovable pricing"},
    {"product": "Bolt Pro", "unit": "USD / month", "type": "Subscription", "price": "25", "notes": "10M token monthly starting allocation in pricing view.", "source": "Bolt pricing"},
]

PRICE_WARNING = (
    "These figures are public prices found in vendor pages at the research date, before any local tax, "
    "currency conversion, regional offer or usage overage. API prices are per million input/output tokens; "
    "subscription figures are seat or credit plan prices. They cannot be compared by looking only at the "
    "monthly number. A complex coding agent may perform many reads, calls, tests and retries for one task."
)

SAFEGUARDS = [
    {
        "title": "Correctness is not guaranteed",
        "detail": "A model can produce plausible but wrong facts, calculations, citations or code. Verify with source documents, calculators, executable tests and independent review.",
    },
    {
        "title": "Agent reliability depends on the harness",
        "detail": "Tool permissions, context compaction, retry logic, subagent coordination, repository state and test quality can change outcomes as much as the model itself.",
    },
    {
        "title": "Cost grows with long context and repeated loops",
        "detail": "Reading a repository, browsing many pages, running tests and asking subagents to inspect the same files may use far more tokens than one prompt/answer.",
    },
    {
        "title": "Generated software is not automatically production-ready",
        "detail": "Require authentication and authorisation review, secret handling, dependency checks, database migration review, accessibility checks, performance tests, logging, rollback and deployment approval.",
    },
    {
        "title": "Protect private data",
        "detail": "Review retention, training, enterprise settings, regional processing and connector permissions before sending private documents, source code, personal data or business records.",
    },
    {
        "title": "Vendor benchmarks are not neutral",
        "detail": "Compare the same task, same repository snapshot, same allowed tools, same test suite, same time limit and same budget. Record tool calls, failed attempts, token use and verified task success.",
    },
    {
        "title": "Keep humans in control of external actions",
        "detail": "For sending messages, purchasing, deployment, account changes, publishing or modifying important records, require preview and explicit approval.",
    },
]

EVALUATION_PROTOCOL = [
    "Create a fixed task set: one writing/editing task, one multi-file bug, one feature with tests, one spreadsheet calculation, one research report with citations, and one production artefact.",
    "Run each candidate on the same input and with the same permissions and time budget. Avoid changing the prompt or repository halfway through the comparison.",
    "Score task success, correctness, completeness, number of human corrections, time-to-verified-output, tool failures, citation precision and total cost.",
    "For coding, use a clean branch and run unit/integration/end-to-end tests, type checks, lint, dependency review and a manual diff. A polished explanation does not count as a successful code change.",
    "For research, check whether cited pages actually support the statement, compare article publish date with event date, and prefer primary/official sources.",
    "For content, use a human editor to score factual accuracy, clarity, tone, originality and fit to the brief; do not reward length alone.",
    "Choose a default workhorse and a premium fallback. Route only hard or high-value tasks to the premium model; use smaller models for summarisation, extraction and repetitive work.",
]

FINAL_CONCLUSIONS = [
    "For a person who needs one general agent, start with GPT-6.2 Sol in ChatGPT Work/Codex or Claude Sonnet 5.5 in Claude Code, then compare with Gemini 4 Neon in Antigravity. They cover the broadest set of everyday tasks while providing useful execution tools. For especially difficult projects, step up to GPT-6.2 Astra, Claude Fable 5.2 or Gemini 4 Carbon only when a fixed evaluation shows the extra quality is worth the cost.",
    "For a developer, use an agent that can access the actual repository, run the test suite and create reviewable diffs. Codex, Claude Code, Cursor, Antigravity and GitHub Copilot are practical choices; Devin is useful when greater delegation is valuable. For rapid prototypes, Replit Agent 4, Lovable and Bolt reduce setup friction but require careful hardening before production.",
    "For research and work production, compare Perplexity Computer, ChatGPT Work and Gemini Deep Research. For organisation-wide processes, Copilot Studio or shared workspace agents may be more appropriate than a consumer chatbot. For creative output, use specialist image/video/voice models rather than expecting a single general model to do everything.",
    "The most cost-effective architecture is usually a tiered team: a low-cost model for routine tasks, a balanced workhorse for most tasks, a premium reasoning model for difficult tasks, and a specialist agent for the actual execution environment. Measure the cost of a verified completed task—not the cost of one response.",
]

SOURCES = [
    {"id": 1, "title": "OpenAI — GPT-6.2 Astra and Sol announcement (17 Nov 2026)", "supports": "Model release and positioning", "url": "https://openai.com/index/introducing-gpt-6-2-astra-sol/"},
    {"id": 2, "title": "OpenAI — API model pricing", "supports": "Per-token model prices", "url": "https://developers.openai.com/api/docs/pricing"},
    {"id": 3, "title": "OpenAI — Codex for (almost) everything (16 Apr 2026)", "supports": "Codex expansion and capabilities", "url": "https://openai.com/index/codex-for-almost-everything/"},
    {"id": 4, "title": "OpenAI — Agents API overview", "supports": "Harness, tools, subagents, sandbox", "url": "https://developers.openai.com/api/docs/guides/agents-api/overview"},
    {"id": 5, "title": "OpenAI Help — ChatGPT Work and Codex", "supports": "Work vs coding agent use cases", "url": "https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex"},
    {"id": 6, "title": "Anthropic — Models overview", "supports": "Current Claude model line-up, pricing and context", "url": "https://platform.claude.com/docs/en/models/overview"},
    {"id": 7, "title": "Anthropic — Model announcements and system cards", "supports": "Release history / descriptions", "url": "https://www.anthropic.com/news/models"},
    {"id": 8, "title": "Claude Code — How it works", "supports": "Agent loop and capabilities", "url": "https://code.claude.com/docs/en/how-claude-code-works"},
    {"id": 9, "title": "Claude Code — Overview and workflows", "supports": "Workflows and repository integration", "url": "https://code.claude.com/docs/en/overview"},
    {"id": 10, "title": "Claude — Pricing and plans", "supports": "Subscription plan details", "url": "https://claude.com/pricing"},
    {"id": 11, "title": "Google DeepMind — Gemini model family", "supports": "Gemini family overview", "url": "https://deepmind.google/models/gemini/"},
    {"id": 12, "title": "Google — Gemini 4 Neon announcement (18 Nov 2026)", "supports": "Gemini 4 capabilities", "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/"},
    {"id": 13, "title": "Google Antigravity — Overview and agent capabilities", "supports": "Agent harness, models, subagents, verification", "url": "https://antigravity.google/docs/overview"},
    {"id": 14, "title": "Google Developers — Gemini CLI subagents (15 Apr 2026)", "supports": "Subagent capabilities", "url": "https://developers.googleblog.com/subagents-have-arrived-in-gemini-cli/"},
    {"id": 15, "title": "Google — Deep Research and Deep Research Max (21 Apr 2026)", "supports": "Research and Deep Research Max", "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/next-Generation-gemini-deep-research/"},
    {"id": 16, "title": "Google — Gemini Spark desktop update (30 Jun 2026)", "supports": "Desktop/workspace agent", "url": "https://blog.google/innovation-and-ai/products/gemini-app/gemini-spark-updates-june-2026/"},
    {"id": 17, "title": "Grok — Grok 4.7 model and use", "supports": "Model description and use", "url": "https://grok.com/help/models-and-usage/grok-4-7"},
    {"id": 18, "title": "Grok — Model news and release dates", "supports": "Release dates", "url": "https://grok.com/model"},
    {"id": 19, "title": "DeepSeek — API change log", "supports": "V4/V4.1 release facts", "url": "https://api-docs.deepseek.com/updates/"},
    {"id": 20, "title": "Mistral — Devstral 2 and Vibe CLI (9 Dec 2025)", "supports": "Open-weight coding model and Vibe CLI", "url": "https://mistral.ai/news/devstral-2-vibe-cli/"},
    {"id": 21, "title": "Meta — Llama downloads and model family", "supports": "Llama 4 family", "url": "https://ai.meta.com/resources/models-and-libraries/llama-downloads/"},
    {"id": 22, "title": "Cursor — Cursor 3 announcement (2 Apr 2026)", "supports": "Agent workspace release", "url": "https://cursor.com/blog/cursor-3"},
    {"id": 23, "title": "Cursor — Models and pricing", "supports": "Model and subscription costs", "url": "https://cursor.com/docs/models-and-pricing"},
    {"id": 24, "title": "GitHub — Copilot agent capabilities", "supports": "Cloud agent and workflow features", "url": "https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-github-copilot-agents"},
    {"id": 25, "title": "GitHub — Copilot plans, models and pricing", "supports": "Plans and model access", "url": "https://docs.github.com/en/copilot/get-started/plans"},
    {"id": 26, "title": "Cognition — Devin self-serve plans (14 Apr 2026)", "supports": "Current self-serve plans", "url": "https://cognition.com/blog/new-self-serve-plans-for-devin"},
    {"id": 27, "title": "Replit — Agent 4 announcement (11 Mar 2026)", "supports": "Agent release and capabilities", "url": "https://replit.com/blog/introducing-agent-4-built-for-creativity"},
    {"id": 28, "title": "Lovable — Plans and credit mechanics", "supports": "Credit model and pricing", "url": "https://lovable.dev/pricing"},
    {"id": 29, "title": "Bolt — Plans and pricing", "supports": "Credit/token plan pricing", "url": "https://bolt.new/pricing"},
    {"id": 30, "title": "Midjourney — Version history", "supports": "V7, V8.1, V8.2 dates/features", "url": "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version"},
    {"id": 31, "title": "Runway — Gen-4.5 creation guide", "supports": "Video model specs and credits", "url": "https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5"},
    {"id": 32, "title": "ElevenLabs — Model overview", "supports": "Voice model versions and uses", "url": "https://elevenlabs.io/docs/overview/models"},
    {"id": 33, "title": "Perplexity — What is Computer?", "supports": "Multi-model agent description", "url": "https://www.perplexity.ai/en-GB/hub/academy/what-is-perplexity-computer"},
    {"id": 34, "title": "Perplexity — Pro plans", "supports": "Pro/Max plans", "url": "https://www.perplexity.ai/pro"},
    {"id": 35, "title": "Manus — Manus 2.0 product announcements", "supports": "Product release history", "url": "https://www.manus.im/blog"},
    {"id": 36, "title": "Manus — Membership pricing and plan access", "supports": "Plan and credits", "url": "https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus"},
    {"id": 37, "title": "Manus — Credit consumption explainer", "supports": "Credit consumption mechanics", "url": "https://manus.im/help/credits"},
    {"id": 38, "title": "Microsoft — Copilot Studio India pricing", "supports": "India plans, credits, connectors", "url": "https://www.microsoft.com/en-in/copilot/microsoft-copilot-studio"},
]


def get_full_report():
    """Return the complete structured report dictionary."""
    return {
        "meta": REPORT_META,
        "executive_summary": EXECUTIVE_SUMMARY,
        "agent_principle": AGENT_PRINCIPLE,
        "ranking": RANKING,
        "providers": PROVIDERS,
        "platforms": PLATFORMS,
        "specialist_media": SPECIALIST_MEDIA,
        "capability_map": CAPABILITY_MAP,
        "practical_combinations": PRACTICAL_COMBINATIONS,
        "timeline": TIMELINE_MILESTONES,
        "price_snapshot": {
            "warning": PRICE_WARNING,
            "items": PRICE_SNAPSHOT,
        },
        "safeguards": SAFEGUARDS,
        "evaluation_protocol": EVALUATION_PROTOCOL,
        "final_conclusions": FINAL_CONCLUSIONS,
        "sources": SOURCES,
    }
