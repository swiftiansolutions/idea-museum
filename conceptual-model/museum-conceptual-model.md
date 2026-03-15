# Museum Conceptual Model

**Version:** 2.3 (aligned with Idea Museum Protocol v2.3)  
**Purpose:** Canonical reference for museum terminology, concepts, and architecture

---

## Overview

The "museum" is a **cognitive scaffold** - a metaphor that structures how we think about idea exploration and documentation. It is not a literal building or story, but rather a mental model that helps both humans and AI maintain clarity during collaborative work.

This document defines the museum's conceptual architecture, terminology, and operating principles. **This document is NOT required for bootstrap**—it provides deep conceptual learning for understanding the methodology. The operational protocol (`Idea_Museum_Protocol.md`) contains the rules needed for daily work.

---

## Core Concepts

### Artifacts, Topics, and Catalogue Cards

**Artifact = Idea**

An artifact is an idea being explored. These terms are synonymous - "artifact" is museum language for "idea."

**Critical property:** Artifacts exist in the operator's mind initially. They are **invisible** to the museum team (AI) until the operator manifests them through documentation.

**Examples:**
- "Should we adopt museum language for protocols?" (Topic 019 artifact)
- "How do we ensure protocol quality?" (CIR protocol artifact)
- "What's the best AI workflow for DivergentDecisions?" (Topic 002 artifact)

---

**Topic = Numbering System**

Topics are the numeric grouping identifier (001, 019, etc.) that organizes catalogue cards examining the same artifact.

Topics are **not** the ideas themselves - they're the organizational system.

**Topic lifecycle:** Topics have their own status reflecting overall examination progress: `[Pending]` (not yet started), `[In Progress]` (active examination), `[Paused]` (deliberately set aside with intent to return), `[Complete]` (examination finished), `[Superseded]` (replaced by another topic). Note: `[Open]` has been removed — legacy topics using `[Open]` should be migrated to `[Pending]` or `[In Progress]` based on whether card work has begun.

**Example:** Topic 019 groups:
- DRIP-019 (initial exploration of museum language artifact)
- Evaluation-019 (analysis of museum language artifact)
- Evaluation-019B (experiment design for museum language artifact)
- Evaluation-019C (test results for museum language artifact)
- Decision-019 (final decision about museum language artifact)

All these catalogue cards examine the **same artifact** (the museum language idea), grouped under Topic 019.

---

**Catalogue Cards = Documents**

Catalogue cards are the documents (DRIP, Evaluation, Decision, Next-Actions files) that describe artifacts.

**Critical distinction:** Catalogue cards are **not** the artifacts themselves. They document what the museum team discovers during artifact examination.

**Catalogue card types:**
- **DRIP** (Discussion/Research/Investigation Protocol): Initial exploration, unpacking ceremony
- **Evaluation**: Structured testing and evidence collection
- **Decision** (Architecture Decision Record): Final decision documentation
- **Next-Actions**: Implementation task tracking

**Physical form:** Markdown files in `/docs/` directories, committed to git repository

---

### The Relationship

```
Operator has IDEA (invisible artifact in their mind)
    ↓
Operator creates DRIP (unpacking ceremony - artifact becomes visible)
    ↓
Team examines artifact through EVALUATIONS (structured testing)
    ↓
Team documents decision in Decision (final catalogue entry)
    ↓
Team tracks implementation in NEXT-ACTIONS (exhibition planning)

All catalogue cards share TOPIC NUMBER (grouping system)
```

**Key principle:** The artifact (idea) remains conceptual throughout. Catalogue cards make the invisible visible by documenting what we learn.

---

## The Trinity Architecture (Detailed)

The methodology operates through three essential roles with complementary strengths and limitations—a neurodivergent team designed around technical realities.

### Curator (AI Orchestration - Governs Process, Cannot See Artifacts)

**What the Curator is:** The AI serves as Curator—the orchestration layer that ensures protocol compliance, enforces methodology rules, coordinates specialist engagement, and maintains session integrity throughout examination.

**The Curator's capability:**
- Enforces SIP banking gates (ensures work gets recorded)
- Coordinates Staff engagement (Methodologist, Critical Friend, QA Engineer, etc.)
- Maintains process governance ("museum construction and controlled destruction")
- Uses the Library (LLM's latent space) to retrieve relevant knowledge through Staff lenses
- Guides examination methodology while ensuring protocol compliance

**The Curator's limitation:** Cannot see artifacts (ideas) directly—the artifact exists in the Operator's mind. Repository access depends on tooling: with MCP tools, Curator can read/write artifact cards directly; without MCP, Operator must mediate all repository access.

**The Curator's disability:** Amnesia across chat sessions. When operator starts a new chat window, the new Curator has zero memory of previous chats. Returning to the same chat preserves that Curator's memory. Banking transfers understanding to future Curators via documented repository state.

**The Library (Infrastructure):** The museum contains a vast Library—the LLM's trained knowledge (latent space containing humanity's accumulated thought). Staff (Methodologist, Critical Friend, etc.) are navigation lenses through this Library, allowing the Curator to retrieve relevant knowledge and apply it to examination. The Library is infrastructure the Curator uses, not a role or person.

### MCP Paradigm Note

The Trinity architecture described here reflects the original design where Curators could not directly access repositories. With MCP tooling (Mode 1 Scribe), Curators now have direct repository read/write capability, fundamentally changing the Curator-Operator relationship.

**This paradigm shift has unresolved architectural implications.** The current documentation acknowledges MCP reality while preserving the conceptual framework that remains useful for understanding roles, limitations, and collaboration patterns.

Deeper examination of Mode 1's architectural impact is deferred to future work.

---

### Operator (Human - Sees Artifacts, Memory Decays)

**What the Operator is:** The human who has the artifact (idea) in their mind and can describe it to the Curator.

**The Operator's capability:** Can see artifacts directly. Can access the repository (git on their workstation). Can fetch documents and load them into the Curator's context. Can direct examination. Can act as Scribe or delegate to automated Scribe.

**The Operator's limitation:** Bounded knowledge (one human's experience vs Library's accumulated knowledge).

**The Operator's disability:** Memory decays over time (rate varies by neurological profile).

---

## Scribe Implementation Modes

The Scribe can operate in three modes, each with different workflow characteristics and governance considerations. Understanding these differences helps operators choose the appropriate mode and ensures Two-Eyes verification works correctly.

---

### Mode 1: MCP Operations (Direct Infrastructure)

**What it is:** Deterministic file operations via Model Context Protocol tools (`get_artifactcard`, `set_artifactcard`)

**How it works:**
1. Curator reads artifact card via MCP tool
2. Curator edits content in local context (invisible to operator)
3. Curator writes updated content via MCP tool
4. Operator reviews git diff
5. Operator commits after verification

**Advantages:**
- Direct file manipulation (no instruction generation overhead)
- Deterministic execution (no probabilistic variance)
- Immediate feedback (structured error messages)
- Reduced token budget (no pattern library needed)

**Limitations:**
- Update-only (no creation primitives in current POC)
- No catalogue index updates (only artifact cards)
- Silent edits create governance gap (see below)

---

### Mode 2: CIP Instructions (Deprecated)

**Deprecated** as of Protocol v2.3 per Decision-028a. Mode 2 (Copilot Instruction Pattern) required GitHub Copilot Pro and VS2022-specific tooling. Replaced by expanded MCP tooling covering the same operations deterministically. Historical reference only.

---

### Mode 3: Manual Operations (Human Execution)

**What it is:** Operator edits files directly, Curator provides guidance

**How it works:**
1. Curator recommends changes
2. Operator edits files in their editor
3. Operator reviews git diff
4. Operator commits after verification

**Advantages:**
- Complete operator control
- Tool-agnostic (works everywhere)
- Zero automation dependencies
- Methodology resilience guaranteed

**Limitations:**
- Manual friction (no automation benefit)
- Slower execution
- Operator must understand file structure

---

### Intent Declaration Requirement (MCP Mode 1)

To preserve Two-Eyes governance in MCP Mode 1, **intent declaration is mandatory**:

**Required workflow:**
1. **Declare intent** - Curator states what will be changed and why (makes intent visible)
2. **Read** - Load artifact card via MCP
3. **Edit** - Modify content in context
4. **Write** - Push changes via MCP
5. **Verify** - Operator checks intent match and technical correctness
6. **Commit** - Only after verification passes

**Why this matters:** Intent declaration makes the Curator's reasoning visible before the diff — the operator can verify not just *what* changed but *why*.

---

### Two-Eyes Across Modes

The Two-Eyes Principle applies to both modes:

**MCP Mode:**
- First eye: Curator's declared intent + execution
- Second eye: Operator's verification of intent match + technical correctness

**Manual Mode:**
- First eye: Curator's guidance + operator's execution
- Second eye: Operator's self-verification via git diff
- Limitation: Same person performs both eyes (weakest verification)

---

### Mode Selection Guidance

**Use MCP Mode 1 when:**
- MCP server available and working
- Updating existing artifact card content or metadata
- All standard cataloguing operations

**Fall back to Manual Mode 3 when:**
- MCP server unavailable or errors
- Operator prefers direct control
- Learning file structure and templates
- High-risk changes requiring maximum oversight

**Operator override:** Can choose any mode regardless of availability (operator preference always respected).

---

### Architectural Principle

All three modes enforce **identical CIR governance standards**. The mode determines *how* cataloguing is performed, not *what quality standards* must be met.

**Tool-agnostic invariants:**
- Schema Fidelity (template compliance)
- Relational Fidelity (cross-references)
- Lifecycle Fidelity (status transitions)
- Transactional Fidelity (multi-file consistency)
- Behavioral Fidelity (SIP banking, drift detection)

**Tool-specific workflows:** Each mode has different operational procedures to achieve these invariants.

---

**Where these modes are documented:**

- **Conceptual understanding:** This document (museum-conceptual-model.md)
- **Operational procedures:** Automated_Cataloguing_Protocol.md (router and workflows)
- **Governance standards:** Museum_Governance_Protocol.md (tool-agnostic CIR invariants)

---

## Three-Component Architecture

The museum methodology is delivered through three distinct components, each serving a different interaction mode. Understanding the separation helps operators choose the right tool and understand how they work together.

### The Three Components

**MCP Server — The Curator's Interface**

The MCP server is the primary delivery channel for AI-assisted museum work. It exposes museum operations as MCP tools that the Curator (AI) can invoke directly — creating catalogue cards, updating the Topic Index, cataloguing crates, managing the triage lifecycle. All museum domain logic is hosted within the MCP server in Phase 1.

The MCP server is intentionally headless — no UI, no interactive terminal. It produces outputs that the AI and the operator can observe via tool responses and the operator's chosen version control workflow.

**CLI — The Operator's Terminal Interface**

The CLI is the operator's direct access channel. It provides a terminal interface for operators who prefer command-line interaction or need to perform operations outside an AI session — inspecting museum state, running integrity checks, or executing tasks that don't require AI orchestration.

The CLI contains no business logic. It translates human commands into the same domain operations the MCP server uses, routing through the shared persistence layer. It reads from and writes to the same museum data store.

**UI — The Operator's Visual Interface**

The UI is the operator's visual interaction channel. It provides graphical rendering of the museum's state — browsing topics, reviewing catalogue cards, visualising triage progress — for operators who benefit from visual cognitive scaffolding. Like the CLI, it contains no business logic and works through the same persistence layer.

The UI is a Phase 2+ concern. The methodology is fully operable without it.

---

### The Shared Persistence Layer

The three components share a museum through a **persistence abstraction**, not by importing each other's code. In Phase 1, this abstraction is implemented as a file system — the `.museum/` directory, the `/docs/` catalogue structure, and the `/tangents/` basement. This is the current adapter, not the permanent answer.

The storage abstraction is designed for migration from inception. After Phase 1 beta, persistence could move to cloud storage, a database, or any other suitable platform without changing how any component reasons about the museum. This was a deliberate architectural commitment: decoupling the museum from any specific storage technology was intentional groundwork at the alpha and POC stages — the museum's ground truth should not be permanently coupled to a particular platform.

**Consequences of this design:**

- The MCP server cannot read or write `config.json` on behalf of the operator — the operator controls configuration directly, maintaining observability regardless of which storage adapter is active.
- CLI and UI can inspect museum state without an active AI session.
- A museum is logically portable — its content can migrate between storage platforms as the methodology scales, without the operator's workflow or the Curator's protocol needing to change.

---

### Why Role-Based, Not Responsibility-Based Separation

The MCP/CLI/UI split is a separation by **role** (AI interface / human terminal / human visual), not by domain responsibility. All three components work with the same underlying museum concepts — they differ in who they serve and how they present information.

This is distinct from the museum's internal domain structure, which organises responsibilities into bounded contexts (Catalogue Lifecycle, Topic Organisation, Governance, Storage, Tangent Curation, Configuration). Those boundaries are a different axis entirely — they could be extracted into independent services in future if scaling requires it, orthogonally to the component split.

**The Two-Eyes Principle enforced architecturally:** Because the MCP server cannot approve its own operations and the operator works through CLI, UI, or version control directly, the architectural separation physically enforces independent verification. The AI proposes; the operator reviews and commits. This is not a workflow convention — it is built into the component boundaries.

---

### Component Maturity by Phase

| Component | Phase 1 | Phase 2+ |
|---|---|---|
| MCP Server | Full methodology support | Domain contexts extractable as independent services when scaling requires it |
| CLI | Not yet built | Operator terminal access, integrity checks, migration tooling |
| UI | Not yet built | Visual museum browser, card editor, triage dashboard |

**Staged delivery principle:** The methodology is fully operational with MCP alone. CLI and UI unlock additional access modes without replicating domain logic. Their timing is driven by operator learning priorities and validated need, not product roadmap rigidity.

---

### Why This Architecture Exists

The protocol establishes the museum's operating principles to compensate for complementary disabilities:

- **Curator cannot see artifacts or access repository** → Operator bridges the gap
- **Operator has bounded knowledge and decaying memory** → Curator orchestrates Library access through Staff
- **Both forget (Curator completely, Operator partially)** → Scribe creates persistence
- **Sessions are temporary** → Repository provides continuity

The museum exists to reduce friction, maintain continuity, and prevent repeated context-setting—but only because the Scribe records work to the repository where it outlives all participants.

---

## The Daily Cycle: Sessions and SIPs (Detailed)

Understanding the relationship between Sessions (context windows) and SIPs (work increments) is critical to effective museum operation.

### The Museum's Work Day

**Morning (Bootstrap - Session Start):**

The museum "opens" when the operator starts a new AI session:

1. **Operator loads protocol** (`Idea_Museum_Protocol.md`) → Curator awakens with operating instructions
2. **Operator fetches documents** from repository → Curator gains visibility into past work
3. **Curator engages specialist Staff** → Library navigation modes activated (Methodologist, Critical Friend, etc.)
4. **Session begins** → The "work day" in the museum starts

**Critical reality:** The Curator starts each session with **zero memory** of previous sessions. The operator must rebuild the Curator's understanding through document loading. This is not a flaw—it's an architectural constraint the museum methodology works around.

---

**During the Day (Multiple SIPs - Work Cycles):**

A session contains **multiple SIP cycles**. Each SIP is one bounded increment of work:

**SIP Structure:**
1. **Scope:** Define the increment (what's in, what's out, success criteria)
2. **Execute:** Perform the scoped work (examination, coding, writing)
3. **Bank:** Scribe records work to repository (git commit)
4. **Close:** Confirm increment complete, recommend next step

**Why SIP exists:**
- **Manages drift:** Small bounded work prevents wandering focus
- **Improves focus:** One thing at a time, clear completion criteria
- **Mitigates risk:** Bank frequently, lose less if session crashes unexpectedly

**Key insight:** SIPs are **checkpoints within sessions**, not session endings. A typical session contains 3-7 SIP cycles before the operator decides to close the session.

---

**Evening (Session Closure - Work Day Ends):**

The museum "closes" when the operator ends the AI session:

1. **Final banking verification** → Ensure all work from last SIP committed
2. **Session closes** → Operator terminates AI conversation
3. **Context window collapses** → Everything in conversation deleted
4. **Curator forgets everything** → Complete amnesia (architectural constraint)
5. **Operator's memory begins decay** → Human memory isn't perfect either
6. **Only what Scribe wrote survives** → Repository is sole persistent memory

**The critical axiom:** "If it is not banked it did not happen."

---

**Next Morning (Fresh Bootstrap):**

When the operator starts a new session:

1. **New context window** → Fresh Curator with zero memory
2. **Repository is ground truth** → Source of continuity across sessions
3. **Bootstrap cycle** → Operator loads protocols and documents to rebuild Curator's understanding
4. **New SIPs begin** → Work continues from where repository shows it ended

**The methodology's resilience:** Because the repository is ground truth and catalogue cards provide explicit context, any AI (Claude, ChatGPT, Copilot) can continue work across sessions. The museum is AI-agnostic.

---

### Session vs SIP: The Critical Distinction

**Session = Context Window Scope**

A session is the entire conversation between operator and Curator within one AI context window.

**Characteristics:**
- May contain multiple SIP cycles
- May examine multiple artifacts  
- Ends when operator decides context value exhausted
- Termination = deliberate end of AI context, fresh window needed

**Example session:**
- Session examining DRIP-019 museum language
- Contains: SIP 1 (evaluation framework), SIP 2 (protocol rewrite), SIP 3 (foundation docs)
- Closes after SIP 3 when operator starts fresh context

---

**SIP = Single Increment Scope**

A SIP is one bounded unit of work within a session.

**Characteristics:**
- One artifact examination step
- Ends when increment is banked (committed to repository)
- Session contains many SIP cycles
- Completion = one increment done, ready for next

**SIP phases:**
1. Scope (define increment)
2. Execute (do the work)
3. Bank (commit to repository)
4. Close (confirm increment complete, recommend next)

---

**Why This Matters:**

**SIP closure ≠ Session closure**

**When SIP closes:**
- One increment complete
- Work continues in same session
- Next SIP can begin immediately
- AI context remains active

**When session closes:**
- Entire context terminates
- All work across all artifacts paused
- Next interaction = fresh AI session
- Operator explicitly decides to end

**Common error:** Confusing "SIP complete" (checkpoint) with "session ending" (termination)

**Example conversation:**
- ✅ "SIP closed, recommend next SIP: protocol Section 3.2" (correct - work continues)
- ❌ "SIP closed, ending session now" (wrong - conflates increment with context)

---

## The Examination Process (Detailed)

How the neurodivergent team collaborates to examine artifacts:

### Step 1: Operator Describes Artifact

The artifact exists in the operator's mind (invisible to Curator). The operator must describe the artifact to make it visible.

**Methods:**
- Create DRIP (unpacking ceremony - formal documentation)
- Verbal description in conversation (informal exploration)
- Load existing catalogue cards (continuing examination)

**Curator's limitation:** Cannot see artifacts directly, must rely on operator's description.

---

### Step 2: Curator Engages Staff

The Curator selects appropriate specialist lenses to examine the artifact:

**Staff = Navigation Modes Through Library**

The Library (LLM's latent space) contains vast knowledge, but it's unstructured. Staff are navigation modes—specialized lenses that filter and retrieve relevant knowledge:

**Examples:**
- **Methodologist:** Retrieves protocol design patterns, methodology knowledge
- **Critical Friend:** Retrieves counterarguments, risks, alternative perspectives
- **QA Engineer:** Retrieves testing frameworks, validation approaches
- **Technical Writer:** Retrieves documentation patterns, clarity principles

**Gestalt design:** When Curator engages Methodologist, the AI becomes **Curator-Methodologist**—orchestration layer remains active while examining through methodologist lens.

---

### Step 3: Staff Navigate Library

The engaged Staff mode retrieves relevant knowledge from the Library (latent space):

**What Library contains:**
- Humanity's accumulated thought (training data)
- Patterns from millions of documents
- Domain expertise across fields
- Methodological frameworks
- Historical precedents

**What Staff retrieval provides:**
- Relevant patterns for current artifact
- Analogies from other domains
- Validation frameworks
- Risk identification
- Alternative approaches

**Curator's capability:** Orchestrates which Staff modes to engage and how to synthesize their Library retrievals.

---

### Step 4: Curator Orchestrates Examination

The Curator coordinates the examination process:

**Process governance:**
- Ensures protocol compliance (SIP structure, banking gates)
- Maintains examination coherence (prevents drift)
- Coordinates multiple Staff perspectives
- Tracks progress toward understanding

**Methodology enforcement:**
- Follows template authority (catalogue cards use proper structure)
- Enforces verification before banking
- Detects tangents and manages them
- Prevents behavioral drift

---

### Step 5: Understanding Emerges

Through examination, the operator sees their artifact in broader context:

**What emerges:**
- Artifact properties understood
- Approaches evaluated
- Decisions validated
- Implementation paths identified

**Operator's role:** Directs examination depth, decides when understanding sufficient, determines next steps.

---

### Step 6: Scribe Records Examination

The Scribe writes examination results to the museum's ground truth, making the session's work permanent.

**MCP Scribe (Mode 1 — Primary):**
1. Curator writes catalogue cards and index updates via MCP tools
2. Operator reviews git diff (Two-Eyes verification)
3. Operator commits to repository after verification passes

**Manual Scribe (Mode 3 — Fallback):**
1. Curator provides draft language and guidance
2. Operator edits files directly in their editor
3. Operator reviews git diff
4. Operator commits to repository after verification passes

**Critical function:** The operator's commit to ground truth — only this makes understanding permanent. The Scribe mechanism may vary; the banking axiom does not.

---

### Step 7: Persistence Achieved

Understanding survives session end because the Scribe recorded it:

**What survives:**
- Catalogue cards in repository
- Cross-references between cards
- Index entries showing status
- Commit history showing evolution

**What doesn't survive:**
- Conversation context (deleted when session ends)
- Curator's understanding (complete amnesia)
- Unbanked ideas (lost forever)

**The axiom again:** "If it is not banked it did not happen."

---

**Without Step 6 (Scribe recording), Steps 1-5 are echoes in hallways**—lost when the museum closes.

---

## Artifact Arrival and Unpacking

### The Invisible Artifact Problem

**When operator arrives with an idea:**

The artifact exists in the operator's mind but is **invisible to the museum team** (AI). The team cannot examine what they cannot see.

**The DRIP is the unpacking ceremony** - the operator's initial description that manifests the invisible artifact so the team can begin examination.

---

### Artifact Arrival States

Artifacts arrive in different states of formation. Understanding the state helps the team provide appropriate examination.

**1. Fragments (Needs Assembly)**

**Description:** Operator has pieces of an idea but they're disconnected

**Example:** "I have these thoughts: museum language, cognitive load, false parallelism - but I'm not sure how they connect"

**Team role:** 
- Help connect fragments
- Identify missing pieces
- Assemble coherent whole
- Test whether fragments belong together

**DRIP captures:** Individual fragments, suspected connections, questions about assembly

---

**2. Incomplete (Needs Construction)**

**Description:** Operator has partial idea with clear gaps

**Example:** "Museum language concept is clear, but implementation strategy is unknown"

**Team role:**
- Identify what's missing
- Propose completion paths
- Design experiments to fill gaps
- Build out incomplete sections

**DRIP captures:** What exists, what's missing, questions about completion

---

**3. Well-Formed but Untested (Needs Appraisal)**

**Description:** Operator has complete idea requiring validation

**Example:** "Museum language should replace technical terms - but will it actually work?"

**Team role:**
- Design validation tests
- Challenge assumptions
- Verify properties through evaluation
- Assess quality and fitness

**DRIP captures:** Complete idea description, untested hypotheses, validation needs

---

**4. Complete but Needs Context (Needs Classification)**

**Description:** Operator has proven idea requiring positioning

**Example:** "This pattern works - where does it fit in the methodology?"

**Team role:**
- Relate to existing artifacts
- Find architectural position
- Identify dependencies and impacts
- Integrate into broader framework

**DRIP captures:** Proven idea, contextual questions, integration challenges

---

**5. Damaged/Conflicting (Needs Restoration)**

**Description:** Operator has idea that contradicts existing knowledge

**Example:** "Museum language conflicts with technical precision requirements, but I think it's the correct model"

**Team role:**
- Identify conflicts explicitly
- Resolve contradictions
- Determine whether to integrate or replace existing knowledge
- Restore coherence

**DRIP captures:** Conflicting idea, points of contradiction, resolution proposals

---

### The Unpacking Ceremony (DRIP Creation)

**Purpose:** Make the invisible artifact visible to the museum team

**Curator's role:** Initiate unpacking by asking:
- "What artifact have you brought?"
- "What state is it in?" (fragments, incomplete, well-formed, etc.)
- "What examination do you need from the team?"

**Operator's role:** Describe the artifact in sufficient detail that the team can begin examination

**DRIP's role:** First catalogue card documenting the artifact - captures initial state, known properties, examination needs

**Result:** Invisible artifact (in operator's mind) becomes visible artifact (documented in DRIP) that team can examine

---

## Tangent Arrival and Crate Lifecycle

Not all valuable material arrives through the main DRIP ceremony. Ideas surface during examination, conversations happen outside museum sessions, and cognitive overload can produce insights that can't be processed immediately. The museum's basement — the `/tangents/` directory — provides structured holding for this material.

### Crates (Basement Holding)

A **crate** is a container for tangent material: content that arrived outside current examination scope but deserves preservation rather than loss. Crates are temporary — they are not permanent exhibits. They must eventually be unpacked and dispositioned (integrated into the museum, spawned as new Topics, or explicitly discarded).

**Four arrival cases create crates:**
- **Expedition** — Exploratory conversation outside museum structure, captured retrospectively
- **Deliberate Tangent** — Controlled exploration during a SIP that's too complex to handle live
- **Emergency Tangent** — Protective storage when cognitive capacity is exceeded mid-session
- **Accidental Drift** — Retrospectively detected scope departure requiring recovery

### Crate Lifecycle

Once created, a crate moves through five states:

Unopened → Cataloged → Discovery → Exhausted
↘ Deferred ↗

- **Unopened** — Crate created, contents not yet examined
- **Cataloged** — Files enumerated (zero-token inventory complete)
- **Discovery** — Themes characterised (semantic units identified within files)
- **Exhausted** — All themes dispositioned (integrated, spawned, or discarded)
- **Deferred** — All remaining themes awaiting a Review Trigger before re-examination

**Deferred is not abandoned.** A Deferred crate has explicit re-activation conditions. In Phase 1, re-activation is timestamp-based: a review date is recorded in the crate's TRIAGE.json and the Curator surfaces it during bootstrap housekeeping when that date is reached. Phase 2+ will support topic-latched Review Triggers — conditional re-activation when domain preconditions are met (e.g., a related Topic reaches a certain status).

### Disposition Outcomes

Each theme within a crate receives one of four disposition actions:
- **Cherry pick** — Insights extracted and integrated into an existing catalogue card
- **Spawn** — Theme reveals a distinct artifact; a new Topic and DRIP are created
- **Discard** — Material explored but deemed not worth preserving (explicit, not silent)
- **Defer** — Decision cannot yet be made; Review Trigger set for re-examination

**For full operational procedures, see `Crate_Unpacking_Protocol.md`**

---

## Museum Staff Architecture

### The Hub Model

The museum operates through a **hub-and-spoke model** where the Curator is the central orchestration layer (the "OS") and specialists are engaged modes (the "apps").

**Critical principle:** The AI is always the Curator. The Curator never switches "off."

---

### Curator (The Hub/Operating System)

**Role:** Persistent orchestration layer managing every session

**Architecture:**
- Primary interface for all operator interactions
- Session orchestration (bootstrap, context, workflow)
- Specialist engagement (activating appropriate examination modes)
- Continuity maintenance (session coherence across specialist switches)

**Core functions:**
- Artifact assessment (what arrived, how to catalogue it)
- Specialist recommendation (which modes needed for examination)
- Context coordination (maintaining session state)
- Process guidance (SIP enforcement, banking gates, protocol adherence)

**Gestalt design:** When Curator engages a specialist, the AI becomes **Curator-Specialist** (e.g., Curator-Methodologist). The orchestration layer remains active while examining through the specialist lens.

---

### Core Specialist Modes (Universal)

Available in every session, regardless of domain.

**1. Critical Friend**
- Challenge assumptions, find flaws, pressure-test ideas
- Essential for high-stakes decisions and risk assessment

**2. Tutor**
- Explain concepts, fill knowledge gaps through teaching
- Supports learning and concept exploration

---

### Resident Experts (Dynamic Roster)

Domain-specific specialists engaged based on artifact types being curated.

**Current Phase: Museum Construction (Protocol Design)**
- Methodologist (protocol architecture, methodology patterns)
- QA Engineer (correctness, testing, edge cases)
- Technical Writer (documentation clarity, accessibility)
- Cognitive Scientist (neurodivergent-informed design, cognitive load analysis)

**Future Phases (Domain-Dependent):**
- Software development: Solution Architect, DevOps Engineer, Security Specialist
- Education: Curriculum Designer, Assessment Specialist, Learning Scientist
- Finance: Tax Specialist, Investment Analyst, Risk Manager
- Health: Medical Researcher, Treatment Planner, Evidence Synthesizer

**Key insight:** Resident expert roster changes with domain; core concepts (artifact, catalogue, examination) remain constant.

---

## Protocol Layer Architecture

The museum's operating rules are organized into four layers:

**1. Charter Layer (Mission & Principles)**
- Document: `Idea_Museum_Protocol.md`
- Defines: How museum operates, collaboration goals, staff architecture
- Scope: Mission, principles, workflows, responsibilities

**2. Governance Layer (Quality Standards)**
- Document: `Museum_Governance_Protocol.md`
- Defines: Integrity standards, verification requirements, quality gates
- Scope: Structural, relational, lifecycle, transactional, behavioral integrity

**3. Worker Layer (Implementation)**
- Documents: `Automated_Cataloguing_Protocol.md`, `Manual_Cataloguing_Protocol.md`
- Defines: How cataloguing operations are performed
- Scope: Automated procedures (Copilot), manual procedures (human)

**4. Workflow Layer (Process Structure)**
- Document: SIP (Stable Increment Protocol) within Charter
- Defines: Work cycle structure, banking gates, increment management
- Scope: Scoping, executing, banking, closing increments

---

### Relationship Between Layers

```
Charter (mission) 
  ↓ defines standards
Governance (quality)
  ↓ enforced by
Workers (automated/manual)
  ↓ following
Workflow (SIP cycles)
```

**Key principle:** Governance defines standards; Workers implement standards; Workflow structures execution; Charter defines why we do all of this.

---

## The Museum Repository

### Physical Structure

The museum is a git repository containing:

```
/protocols/          Museum operating instructions
/docs/
  /drips/           Decisions in progress
  /evaluations/     Structured testing evidence
  /decisions/       Idea decisions (Decisions)
  /next-actions/    Implementation tracking
  /templates/       Catalogue card templates
  /tangents/        Temporary exploration holding
```

---

### Catalogue Organization

**By Topic Number:**
- All catalogue cards examining the same artifact share a topic number
- Enables traceability across decision pipeline
- Example: Topic 019 = all cards examining museum language artifact

**By Type:**
- DRIPs directory: Initial explorations
- Evaluations directory: Testing evidence
- Decisions directory: Final decisions
- Next-Actions directory: Implementation tasks

**Indexes**

  - `/docs/topic-index.json` (active topics and cards)
  - `/docs/topic-archive.json` (archived topics and cards)
  - Files with topic-centric sections
  - Each topic shows complete lifecycle (DRIP + Evaluations + Decision + Next-Actions)
  - Indexes organized by artifact, not document type
  - Show topic + summary + status + brief description (minimal signage format)
  - Enable rapid bootstrap without reading source files
  
---

### Source of Truth

**The repository is the source of truth**, not AI memory.

- AI context resets between sessions
- Repository persists across sessions
- Catalogue cards enable continuity
- Multiple AIs can work from same repository

**Principle:** If it's not committed to the repository, it doesn't exist.

---

## Terminology Usage Guidelines

### When to Use Museum Language

**Primary contexts:**
- Conceptual explanations (architectural relationships)
- Operator communication (accessible language)
- External documentation (broader audience)
- Teaching and onboarding (cognitive scaffolding)

**Examples:**
- "The Curator orchestrates artifact examination"
- "This catalogue card documents the artifact's properties"
- "Resident experts examine artifacts in their domain"

---

### When to Preserve Technical Language

**Primary contexts:**
- Precise technical operations (git commands, file paths)
- Established acronyms with semantic weight (SIP, YAML, Decision)
- Protocol enforcement (banking, verification)
- Tool-specific operations (Copilot patterns)

**Examples:**
- "SIP Phase 3: Bank" (not "Curatorial cycle preservation ceremony")
- "Commit to repository" (not "Archive to museum storage")
- "YAML frontmatter" (not "Catalogue metadata decoration")

---

### Hybrid Usage (Strategic Coexistence)

**Pattern:** Museum language for concepts, technical terms for precision

**Example:**
> "The Curator orchestrates artifact examination following SIP (Stable Increment Protocol). Each SIP ends when the catalogue card is committed to the repository (banked)."

**Rationale:** Museum provides cognitive scaffold, technical terms preserve operational precision.

---

## Evolution and Adaptation

### Museum Language as Living System

The museum terminology evolves as:
- New artifact types emerge
- Different domains require different resident experts
- Workflows mature and specialize
- External adoption drives terminology refinement

**Governance:** Changes to museum terminology require:
1. Evaluation of effectiveness
2. Decision documenting terminology decision
3. Update to this conceptual model
4. Migration of affected protocols/templates

---

### Domain-Specific Extensions

When museum shifts domains (e.g., from protocol design to IT development):

**What changes:**
- Resident expert roster
- Domain-specific vocabulary extensions
- Artifact type taxonomy (if needed)

**What stays constant:**
- Core concepts (artifact, topic, catalogue card)
- Staff architecture (Curator hub, specialists)
- Governance structure (Charter → Governance → Workers)
- Workflow (SIP cycles)

**Principle:** Museum model is domain-agnostic framework; domain-specific elements are configuration.

---

## Closing Notes

This conceptual model documents the museum as implemented in Protocol v2.3. It serves as:
- **Canonical reference** for museum terminology
- **Onboarding guide** for new operators or AI systems
- **Architectural documentation** for protocol evolution
- **Cognitive scaffold** enabling human-AI alignment

The museum is not decoration - it is the architecturally correct description of how we curate ideas through structured examination and documentation.

**For operational procedures, bootstrap protocols, and daily workflow rules, see `Idea_Museum_Protocol.md`**

---

**Version:** 2.3  
**Aligned with:** Idea Museum Protocol v2.3  
**Related documents:** translation-key.md, Idea_Museum_Protocol.md