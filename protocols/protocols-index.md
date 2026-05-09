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

The methodology uses museum terminology as its primary language. Curator behavior: use conceptual terminology in all communication.

---

## Foundation Protocols

### **Idea Museum Protocol** (Core Operating Charter)
**File:** `Idea_Museum_Protocol.md`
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

---

### **Museum Governance Protocol** (Quality & Integrity Standards)
**File:** `Museum_Governance_Protocol.md`
**Version:** 2.3
**Purpose:** Defines governance and integrity standards for all repository operations.

**What it governs:**
- 5 integrity domains (Structural, Relational, Lifecycle, Transactional, Behavioural)
- Enforcement modes (Micro-CIR per change, Macro-CIR periodic audit)
- Two-Eyes Principle (no self-certification)
- Multi-Model Verification (inter-AI quality assurance)
- CIR invariants and severity levels

**Museum Context:** CIR is the governance layer that ensures catalogue cards maintain structural integrity, cross-references remain accurate, and lifecycle states are coherent. Without CIR, the museum's collection degrades over time.

**Relationship:** Governance authority. MCP Operations and Manual Operations implement CIR standards through different mechanisms (automated tooling vs human verification).

---

## Worker Implementation Protocols

These protocols define how the Scribe role executes - either through MCP infrastructure (Mode 1 automated) or manual human operations (Mode 3 fallback). Both achieve the same CIR governance standards.

### **MCP Cataloguing Instructions** (MCP Operations - Mode 1)
**File:** `mcp-cataloguing-instructions.md`
**Version:** 2.7
**Purpose:** Defines how to execute museum cataloguing domain operations via MCP infrastructure.

**What it defines:**
- MCP tool capabilities (read/write artifact cards, create topics, add cards)
- MCP workflow (Declare intent → Read → Edit → Write → Verify → Commit)
- When to use MCP vs Manual mode
- Intent declaration requirements (Two-Eyes governance)
- CIR integration (governance compliance)
- Mode selection decision tree (MCP available? → Mode 1, else → Mode 3)

**Museum Context:** When MCP infrastructure is available, the Curator uses MCP tools for direct repository operations. The Operator verifies via git diff before committing. MCP provides deterministic operations without LLM instruction translation overhead.

**Relationship:** Worker implementation. Achieves CIR standards via MCP tooling. Primary execution path when MCP available.

---

### **Manual Cataloguing Instructions** (Manual Operations - Mode 3)
**File:** `manual-cataloguing-instructions.md`
**Version:** 2.5
**Purpose:** Defines tool-agnostic manual workflow achieving the same integrity guarantees as MCP operations.

**What it defines:**
- Manual edit patterns (how Operator acts as Scribe)
- Verification checklist (implements CIR micro-checks)
- Git diff-based verification approach
- When to use Manual mode (MCP unavailable, operator preference, high-risk changes)
- Emergency fallback resilience (zero dependency risk)

**Museum Context:** When MCP infrastructure is unavailable or operator explicitly prefers manual control, the Operator acts as manual Scribe. This protocol ensures the same CIR governance standards apply whether operations are automated (MCP) or manual (human).

**Relationship:** Worker implementation. Achieves SAME CIR standards as MCP operations through human verification instead of automated execution. Emergency fallback, not degraded pathway.

---

### **Crate Unpacking Protocol** (Tangent Storage Operations)
**Name:**Crate Unpacking Protocol  
**File:** `Crate-Unpacking-Protocol.md`  
**Version:** 2.1  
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

### Triage MCP Tool Suite (Crate Operations Infrastructure)
**Purpose:** Live MCP infrastructure implementing the Crate Unpacking Protocol workflow. Distinct from catalogue card operations — these tools operate on crates, not DRIPs/Evaluations/Decisions/Next-Actions.

| Tool | Phase | Purpose |
|------|-------|---------|
| `triage_initialise_crate` | Pre-Cataloging | Creates a new crate in Unopened state |
| `triage_add_markdown_object` | Pre-Cataloging | Adds a markdown object file to an open crate |
| `triage_catalogue_crate` | Cataloging | Enumerates crate files as objects |
| `triage_create_theme` | Discovery | Creates a semantic theme within an object |
| `triage_update_disposition` | Disposition | Records disposition decisions for a theme |
| `triage_search_crates` | Any | Searches crate themes by keywords |
| `get_crate_digest` | Bootstrap | Returns actionable crates for staleness reporting at session start |
| `get_tangent_triage_schema` | Any | Returns TRIAGE.json v2.0 schema for validation |


---

## Conceptual Framework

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

## Supporting Documentation

### **Protocol Version History**
**File:** `protocol-versions.md`
**Purpose:** Documents current protocol versions and version numbering conventions. Future version changes and migration instructions will be recorded here.

---

## Version Compatibility Notes

This is the initial public release at v2.3. All protocols, templates, and the conceptual model are aligned at this version. Future version changes will be documented in `protocol-versions.md`.

**Terminology:** The methodology uses museum language as its primary terminology. See Section 2.3 of the Idea Museum Protocol for key terminology mappings.

**Terminology:** The methodology uses museum language as its primary terminology. See Section 2.3 of the Idea Museum Protocol for key terminology mappings.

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