# Mi-One Brands AI Learning Tool

A company-wide education platform for training the team on using AI in day-to-day workflows.

**Structure** (modeled on Microsoft Learn): each **Course** is a collection of **Modules**. A module covers one theme through a few short **Lessons**.

**Learning design**: modules are designed and scored against the six dimensions of Microsoft's [21st Century Learning Design (21CLD)](https://learn.microsoft.com/en-us/training/paths/21st-century-learning-design/) framework, adapted for workplace AI training — see [.docs/learning-design.md](.docs/learning-design.md). Every module follows the **Hook → Lessons → Practice → Apply → Share → Knowledge check** format, anchored on real Mi-One workflows.

**Content layout**: authored modules live in `courses/<NN-course>/<NN-module>/` as markdown with YAML frontmatter — an `index.md` manifest, one file per lesson, and a `wrap-up.md` (Practice / Apply / Share / Knowledge check). Copy the starters in [.docs/templates/](.docs/templates/) to begin a new module.

See [.docs/index.md](.docs/index.md) for the full planning table.

---

## Course 01 — Intro to AI

*Audience: everyone. No prior experience assumed.*

### Module 1: What is AI?
- 1.1 — AI, machine learning, and LLMs: what the words actually mean
- 1.2 — How an LLM works: tokens, training data, and prediction (no math required)
- 1.3 — What AI is good at — and what it isn't (hallucinations, knowledge cutoffs, confidence vs. correctness)

### Module 2: The AI Landscape
- 2.1 — The major tools: ChatGPT, Claude, Gemini, Copilot — and how they differ
- 2.2 — Beyond chat: image, video, voice, and code generation
- 2.3 — Where AI is being used today: industry examples and how we use it at Mi-One

### Module 3: Your First Conversations
- 3.1 — Anatomy of a good prompt: context, task, and format
- 3.2 — It's a conversation, not a search box: iterating and following up
- 3.3 — Spotting AI moments in your own workday

---

## Course 02 — Security & Privacy

*Audience: everyone. Required before using AI with company data.*

### Module 1: Data Privacy Fundamentals
- 1.1 — Where your prompt goes: how AI providers handle your data
- 1.2 — PII and customer data: what must never go into a prompt
- 1.3 — Sanitizing inputs: redaction habits and safe substitutes

### Module 2: Company Policy & Compliance
- 2.1 — Approved tools and accounts: personal vs. company AI access
- 2.2 — Confidentiality and IP: protecting internal data, pricing, and vendor info
- 2.3 — Compliance in a regulated industry: marketing claims and age-restricted products

### Module 3: Risks & Verification
- 3.1 — Hallucinations: why AI states falsehoods confidently and how to verify
- 3.2 — Prompt injection, AI-powered phishing, and social engineering
- 3.3 — Deepfakes and misinformation: a healthy skepticism toolkit

---

## Course 03 — Techniques & Applications

*Audience: everyone, after Courses 01–02. The core "how to prompt well" course.*

### Module 1: Prompting Fundamentals
- 1.1 — The four ingredients: role, context, task, format
- 1.2 — Show, don't tell: using examples (few-shot prompting)
- 1.3 — Constraints and output formats: tables, bullet lists, tone, length

### Module 2: Advanced Techniques
- 2.1 — Step-by-step reasoning: breaking big asks into stages
- 2.2 — Iterative refinement: critique, revise, repeat
- 2.3 — Reusable prompts: building a personal prompt library

### Module 3: Everyday Applications
- 3.1 — Writing and editing: emails, docs, announcements
- 3.2 — Summarization and research: long documents, meetings, threads
- 3.3 — Brainstorming and decision support: pros/cons, alternatives, devil's advocate

### Module 4: Working Efficiently
- 4.1 — Tokens and cost: why long sloppy prompts waste time and money
- 4.2 — When AI is the wrong tool: tasks better done by hand or by a script
- 4.3 — Knowing when to stop: recognizing unproductive AI loops

---

## Course 04 — Data & Analytical Literacy

*Audience: anyone who works with spreadsheets, reports, or metrics.*

### Module 1: Data Fundamentals
- 1.1 — Data types, structure, and quality: garbage in, garbage out
- 1.2 — Reading charts and metrics without being misled
- 1.3 — Asking good analytical questions

### Module 2: Analyzing Data with AI
- 2.1 — Uploading and exploring spreadsheets and CSVs with AI
- 2.2 — From question to chart: having AI summarize, pivot, and visualize
- 2.3 — Formula and report help: Excel, Sheets, and SQL assistance

### Module 3: Trust but Verify
- 3.1 — Validating AI-generated analysis: spot checks and sanity tests
- 3.2 — Statistical traps: correlation, small samples, cherry-picking
- 3.3 — Presenting AI-assisted findings honestly

---

## Course 05 — System Design & Creation

*Audience: power users and technical staff ready to build, not just chat.*

### Module 1: Workflows & Automation
- 1.1 — Mapping a workflow: finding steps worth automating
- 1.2 — Custom GPTs, Claude Projects, and reusable AI assistants
- 1.3 — Connecting tools: Zapier, Make, and AI in your existing stack

### Module 2: Agents & Integrations
- 2.1 — What an "agent" is: AI that takes actions, not just answers
- 2.2 — Connecting AI to your tools: MCP and integrations in plain terms
- 2.3 — Guardrails: permissions, review steps, and human-in-the-loop design

### Module 3: Building Internal Tools
- 3.1 — Vibe coding: building small tools with AI even if you don't code
- 3.2 — From prototype to teammate-ready: making tools others can use
- 3.3 — Maintenance and ownership: what happens after you build it

---

## Course 06 — Chat: Specialized Training

*Audience: everyone — deep mastery of chat assistants, by department.*

### Module 1: Power Features
- 1.1 — Custom instructions, memory, and personalization
- 1.2 — Projects and workspaces: organizing long-running work
- 1.3 — Working with files: long documents, multi-file context

### Module 2: Structured Work
- 2.1 — Structured outputs: getting clean tables, JSON, and templates back
- 2.2 — Long-context strategies: big documents without losing the thread
- 2.3 — Multi-step deliverables: outline → draft → polish workflows

### Module 3: Department Playbooks
- 3.1 — Customer service: responses, tone, escalation summaries
- 3.2 — Marketing & copy: product descriptions, campaigns, A/B variants
- 3.3 — Operations & admin: SOPs, documentation, vendor communication

---

## Course 07 — Image: Specialized Training

*Audience: marketing, design, and content teams.*

### Module 1: Image Generation Fundamentals
- 1.1 — The tool landscape: Midjourney, DALL-E, Firefly, and friends
- 1.2 — Prompting for images: subject, style, composition, lighting
- 1.3 — Iteration: variations, inpainting, and refining a result

### Module 2: Brand-Quality Output
- 2.1 — Brand consistency: style references, palettes, and reusable looks
- 2.2 — AI-assisted editing: upscaling, background removal, extending images
- 2.3 — Product imagery: lifestyle shots, mockups, and what to avoid

### Module 3: Rights & Responsibility
- 3.1 — Copyright and usage rights for AI-generated images
- 3.2 — Disclosure and authenticity: when to label AI imagery
- 3.3 — Compliance review: imagery rules for regulated product marketing

---

## Course 08 — Video: Specialized Training

*Audience: marketing and content teams; advanced/optional.*

### Module 1: Video Generation Fundamentals
- 1.1 — The tool landscape: Sora, Runway, Veo, Pika
- 1.2 — Prompting for motion: scenes, camera, and timing
- 1.3 — Strengths and limits: what AI video can and can't do today

### Module 2: Production Workflows
- 2.1 — Script-to-video: AI across the whole production pipeline
- 2.2 — Voiceover, avatars, and AI audio
- 2.3 — Editing assistance: captions, cuts, and repurposing long video into clips

### Module 3: Publishing & Rights
- 3.1 — Usage rights, licensing, and platform policies for AI video
- 3.2 — Disclosure and brand safety
- 3.3 — Measuring results: did the AI-assisted content perform?

---

## Proposed Additional Courses

### Course 09 — AI for E-commerce Operations *(proposed)*
*Role-specific course applying earlier skills to the storefront.*
- Module 1: Product Content at Scale — listings, descriptions, SEO metadata
- Module 2: Customer Experience — review analysis, support insights, FAQ generation
- Module 3: Merchandising & Inventory — demand notes, catalog cleanup, competitive research

### Course 10 — Leading with AI *(proposed)*
*For managers and team leads.*
- Module 1: Spotting Opportunities — auditing your team's workflows for AI fit
- Module 2: Rollout & Adoption — training, champions, and measuring impact
- Module 3: Governance — usage policy, tool evaluation, and budgeting

---

## Suggested Learning Paths

| Path | Courses |
| ---- | ------- |
| **Everyone (required)** | 01 → 02 → 03 |
| **Analyst / Ops** | + 04 → 06 → 09 |
| **Creative / Marketing** | + 06 → 07 → 08 |
| **Builder / Technical** | + 04 → 05 |
| **Manager / Lead** | + 10 |
