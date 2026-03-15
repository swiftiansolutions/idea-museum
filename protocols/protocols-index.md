# Museum Operations Manual (Protocols Index)

**Location:** `/docs/protocols/protocols-index.md`  
**Version:** 2.3 (MCP-First Architecture)  
**Aligned With:** Idea Museum Protocol v2.3  
**Purpose:** Single source of truth for museum operating rules and governance standards.

---

## What This Manual Is

This manual serves as the museum's **operating charter** - the foundational documents that define how the museum runs, how the Trinity (Curator/Operator/Scribe) collaborates, how work flows through SIP cycles, and how quality and integrity are maintained.

**This manual documents:**
- How the museum operates (Core Protocol)
- How quality is governed (Museum Governance)
- How work executes (MCP and Manual Cataloguing)
- How the Trinity collaborates (roles, workflows, sessions)
- How protocols evolve (versioning and compatibility)

**Physical vs Conceptual Filenames:**

During v2.0 transition, conceptual protocol names may not match physical filenames. The Translation Key (`translation-key.md`) provides bidirectional mapping. Curator behavior: attempt conceptual name first, fall back to physical filename if needed, use conceptual terminology in all communication.

---

## Foundation Protocols

### **Idea Museum Protocol** (Core Operating Charter)
**Conceptual Name:** Idea Museum Protocol  
**Physical File:** `Idea_Museum_Protocol.md` (v2.3) / `ai_collab_protocol.md` (v1.x legacy)  
**Version:** 2.3
**Purpose:** Defines the core collaboration framework for the Trinity (Curator/Operator/Scribe) across tools and sessions.

**What it governs:**
- The Trinity architecture (Curator/Operator/Scribe roles and disabilities)
- Museum as cognitive scaffold (repository ground truth vs ephemeral context)
- Session bootstrap protocol (how sessions start)
- Daily cycle (sessions contain multiple SIPs)
- Stable Increment Protocol (SIP - work cycles)
- Staff engagement (Library navigation through specialist lenses)
- Two-mode cataloguing architecture (MCP primary, Manual fallback)
- Protocol versioning and compatibility

**Museum Context:** This is the constitutional document - establishes why the museum exists, how the neurodivergent team collaborates, and why the Scribe must record work to survive session closure.

**Legacy Note:** v1.x sessions may reference `ai_collab_protocol.md`. Both filenames may coexist during transition.

---

### **Museum Governance Protocol** (Quality & Integrity Standards)
**Conceptual Name:** Museum Governance Protocol  
**Physical File:** `Museum_Governance_Protocol.md` (v2.3) / `cir-protocol.md` (v1.x legacy)  
**Version:** 2.3  
**Status:** Active  
**Purpose:** Defines governance and integrity standards for all repository operations.

**What it governs:**
- 5 integrity domains (Structural, Relational, Lifecycle, Transactional, Behavioural)
- Enforcement modes (Micro-CIR per change, Macro-CIR periodic audit)
- Two-Eyes Principle (no self-certification)
- Multi-Model Verification (inter-AI quality assurance)
- CIR invariants and severity levels

**Museum Context:** CIR is the governance layer that ensures catalogue cards maintain structural integrity, cross-references remain accurate, and lifecycle states are coherent. Without CIR, the museum's collection degrades over time.

**Relationship:** Governance authority. MCP Operations and Manual Operations implement CIR standards through different mechanisms (automated tooling vs human verification).

**Legacy Note:** v1.x sessions may reference `cir-protocol.md`. CIR acronym preserved (technical weight).

---

## Worker Implementation Protocols

These protocols define how the Scribe role executes - either through MCP infrastructure (Mode 1 automated) or manual human operations (Mode 3 fallback). Both achieve the same CIR governance standards.

### **Automated Cataloguing Protocol** (MCP Operations - Mode 1)
**Conceptual Name:** Automated Cataloguing Protocol  
**Physical File:** `Automated_Cataloguing_Protocol.md` (v2.3) / `cip-instruction-guidelines.md` (v1.x-v2.2 legacy, deprecated v2.3)  
**Version:** 2.3  
**Purpose:** Defines MCP (Model Context Protocol) operations for automated repository access.

**What it defines:**
- MCP tool capabilities (read/write artifact cards, create topics, add cards)
- MCP workflow (Declare intent → Read → Edit → Write → Verify → Commit)
- When to use MCP vs Manual mode
- Intent declaration requirements (Two-Eyes governance)
- CIR integration (governance compliance)
- Mode selection decision tree (MCP available? → Mode 1, else → Mode 3)

**Museum Context:** When MCP infrastructure is available, the Curator uses MCP tools for direct repository operations. The Operator verifies via git diff before committing. MCP provides deterministic operations without LLM instruction translation overhead.

**Relationship:** Worker implementation. Achieves CIR standards via MCP tooling. Primary execution path when MCP available.

**v2.3 Breaking Change:** Mode 2 (CIP/Copilot Instruction Pattern) deprecated per Decision-028a. MCP-first architecture with Manual fallback only.

**Legacy Note:** v1.x-v2.2 sessions may reference `cip-instruction-guidelines.md` (Copilot patterns). That approach is deprecated as of v2.3.

---

### **Manual Cataloguing Protocol** (Manual Operations - Mode 3)
**Conceptual Name:** Manual Cataloguing Protocol  
**Physical File:** `Manual_Cataloguing_Protocol.md` (v2.3) / `manual-editing-workflow.md` (v1.x legacy)  
**Version:** 2.3  
**Purpose:** Defines tool-agnostic manual workflow achieving same integrity guarantees as MCP operations.

**What it defines:**
- Manual edit patterns (how Operator acts as Scribe)
- Verification checklist (implements CIR micro-checks)
- Git diff-based verification approach
- When to use Manual mode (MCP unavailable, operator preference, high-risk changes)
- Emergency fallback resilience (zero dependency risk)

**Museum Context:** When MCP infrastructure is unavailable or operator explicitly prefers manual control, the Operator acts as manual Scribe. This protocol ensures the same CIR governance standards apply whether operations are automated (MCP) or manual (human).

**Relationship:** Worker implementation. Achieves SAME CIR standards as MCP operations through human verification instead of automated execution. Emergency fallback, not degraded pathway.

**Legacy Note:** v1.x sessions may reference `manual-editing-workflow.md`.

---

### **Crate Unpacking Protocol** (Tangent Storage Operations)
**Conceptual Name:** Crate Unpacking Protocol  
**Physical File:** `Crate-Unpacking-Protocol.md`  
**Version:** 1.0  
**Purpose:** Operational guidance for unpacking tangent crates through systematic Discovery and Disposition phases.

**What it defines:**
- Discovery phase workflow (file enumeration → characterization)
- Disposition phase workflow (Museum Mapping → integration/spawn/discard)
- TRIAGE.json schema reference and validation rules
- Four arrival cases (Expedition, Deliberate Tangent, Emergency Tangent, Accidental Drift)
- Governance thresholds and housekeeping patterns
- Common pitfalls and recovery strategies

**Museum Context:** Crates are temporary storage in museum basement for material that arrived outside current examination scope. Unpacking ceremony transforms unstructured crate contents into dispositioned outcomes (integrated into museum, spawned as new Topics, or explicitly discarded).

**Relationship:** Specialized worker protocol for tangent material processing. Extends Section 8 (Tangent Management) with "valuable but handle later" option. Supports both manual execution and eventual MCP automation.

**When to load:** Operator declares "let's unpack a crate" or Discovery/Disposition phase work scheduled.

**Authority:** Decision-004a (Tangent Storage & Unpacking Mechanism)

---

## Deprecated Components

### **CIP Instruction Guidelines** (Deprecated v2.3)
**Physical File:** `cip-instruction-guidelines.md`  
**Status:** DEPRECATED (as of Protocol v2.3)  
**Superseded By:** MCP Operations (Automated_Cataloguing_Protocol.md)

**Deprecation Rationale (Decision-028a):**
- MCP provides deterministic operations without LLM instruction translation
- Mode 2 required IT professional skills that excluded target audience
- Solo-operator cannot maintain three execution paths
- ~21KB documentation created token overhead and architectural noise

**Historical Context:** v1.0-v2.2 used three-mode architecture (MCP → CIP → Manual). v2.3 simplifies to two-mode (MCP primary + Manual fallback).

**For historical reference:** See git history for complete CIP pattern library, two-tier architecture, and validation results.

---

## Conceptual Framework & Translation

### **Museum Conceptual Model**
**File:** `museum-conceptual-model.md`  
**Version:** 2.1  
**Purpose:** Comprehensive conceptual framework explaining museum metaphor, architectural relationships, and cognitive scaffolding principles.

**What it documents:**
- Why museum language exists (cognitive load reduction, accessibility, clarity)
- How museum maps to technical reality (repository, context window, latent space)
- Conceptual relationships (Trinity, Library, Staff, Sessions, SIPs)
- When to use museum vs technical terminology
- Architectural truths museum language reveals
- Detailed Trinity architecture explanation
- Detailed Daily Cycle and Session vs SIP distinction
- Complete Examination Process (7 steps)
- Artifact arrival states taxonomy
- Scribe Implementation Modes (MCP, Manual, deprecated CIP)

**Museum Context:** This document explains the "why" behind museum language - not just translation, but the cognitive architecture that makes human-AI collaboration more effective. **Not required for bootstrap** - provides deep conceptual learning for understanding the methodology.

**For protocol layer architecture and relationships between protocols, see this document's detailed explanations.**

---

### **Translation Key**
**File:** `translation-key.md`  
**Version:** 2.0  
**Purpose:** Bidirectional terminology mapping between museum language and technical language.

**What it provides:**
- Core terminology mapping (Artifact ↔ Idea, Curator ↔ AI Orchestration, etc.)
- Protocol filename mapping (conceptual ↔ physical)
- Catalogue card type mapping (DRIP, Evaluation, Decision, Next-Actions)
- Status value mapping (lifecycle states in both terminologies)
- Staff role mapping (Curator-Methodologist ↔ Solution Architect mode)
- Usage guidelines (when museum vs technical language)
- Legacy detection patterns (v1.x session recognition)
- Deprecation notes (CIP → MCP transition as of v2.3)

**Museum Context:** Enables permanent coexistence of museum and technical terminology. Curator uses this to understand both operator's technical references and legacy v1.x documents while responding with museum language.

**Critical Note:** Translation key is permanent infrastructure, not temporary migration tool.

---

## Supporting Documentation

### **Protocol Version History**
**File:** `protocol-versions.md`  
**Purpose:** Documents all protocol versions, breaking changes, and migration paths.

**What it documents:**
- Current version determination (check indexes, not protocol files)
- Sequential upgrade requirements (cannot skip versions)
- Complete version history (chronological)
- Migration instructions for each version transition
- Breaking changes documentation
- Upgrade paths

**Critical Rule:** Versions must be applied sequentially. Jumping from v1.1 → v2.3 requires following migration instructions step by step.

**Museum Context:** As the museum evolves (protocols change), this document ensures operators can safely upgrade without losing work or breaking existing catalogue cards.

**For version detection instructions and migration procedures, see `protocol-versions.md`**

---

## Version Compatibility

**Current Protocol Versions:**
- Idea Museum Protocol: v2.3
- Museum Governance (CIR): v2.3
- Automated Cataloguing (MCP): v2.3
- Manual Cataloguing: v2.3
- Museum Conceptual Model: v2.1
- Translation Key: v2.0

**Version Detection:**
To determine YOUR protocol version, check your **indexes** (not protocol files). Open `/docs/topic-index.md` and look for "Protocol Compatibility" note at bottom. Your version = the version stated in your index.

**Why check indexes?** Protocol files are instructions (replaceable). Indexes contain your catalogued artifacts (data with structure requirements). Version compatibility ensures your catalogue card structure matches protocol expectations.

**For complete migration instructions, see `/protocols/protocol-versions.md`**

---

## Legacy Session Compatibility

**v1.x Detection Triggers:**

If Curator encounters any of these during bootstrap:
1. Index references `ai_collab_protocol.md` (not `Idea_Museum_Protocol.md`)
2. Index references `cir-protocol.md` (not `Museum_Governance_Protocol.md`)
3. Index lacks status brackets: `- **Topic**` instead of `- **Topic** [Status]`
4. Index compatibility note states "Protocol v1.x"

**Then Curator must:**
1. Identify this as Legacy (v1.x) session
2. Apply Translation Key to interpret legacy terms
3. Use museum terminology in communication while understanding legacy references
4. Alert operator if protocol version mismatch creates confusion

**v2.0-v2.2 Detection Triggers:**

If Curator encounters references to:
- "Mode 2" or "CIP" or "Copilot Instruction Pattern"
- Three-mode architecture (MCP → CIP → Manual)
- `cip-instruction-guidelines.md` as active protocol

**Then Curator must:**
1. Recognize this as v2.0-v2.2 session (pre-deprecation)
2. Work with existing structure (don't force upgrade)
3. Note that v2.3 simplifies to two-mode architecture if operator asks

**Coexistence:** Museum and technical language coexist permanently through Translation Key. Legacy documents remain valid, no forced migration required.

---

## Future Enhancements

- Automated protocol compliance checking
- Cross-protocol consistency validation
- Protocol dependency mapping
- Version upgrade automation
- Protocol testing framework

---

**Protocol Compatibility:** This index requires Protocol v2.3  
**Last Updated:** 2026-01-25  
**Breaking Change (v2.3):** Mode 2 (CIP) deprecated, two-mode architecture (MCP + Manual)