# Museum Governance Protocol (CIR)

**Version:** 2.4
**Status:** Active  
**Modules:** Core, MCP Operations, Manual Operations  
**Aligned To:** Idea Museum Protocol v2.6

---

## Purpose

CIR defines the integrity and governance rules that keep the repository coherent as a **museum** of interrelated catalogue cards (DRIPs, Evaluations, Decisions, Next-Actions, protocols, templates, registries).

CIR exists to ensure:
- **Structural integrity** (template and schema correctness)
- **Relational integrity** (Topic Registry accuracy and card membership integrity)
- **Lifecycle integrity** (DRIP → Evaluation → Decision → Next-Actions coherence)
- **Transactional integrity** (multi-card updates remain consistent)
- **Behavioural integrity** (SIP / MCP Operations / Manual Operations behaviours remain compliant)

---

## Definitions

- **Micro-CIR:** Per-catalogue-card integrity checks during creation/editing and before banking.
- **Macro-CIR:** Museum-wide audit checks for registries, relationships, drift, and coherence.
- **Two-Eyes Principle:** No agent self-certifies correctness; an independent verifier (human or AI) validates.
- **Multi-Model Verification:** Optional Two-Eyes extension using multiple LLMs to reveal interpretation variance.

---

## CIR Scope

CIR governs **integrity**, not judgement. CIR does **not**:
- Decide architecture
- Create strategy
- Judge content quality beyond integrity criteria
- Replace SIP, MCP Cataloguing Instructions procedures, or Manual Cataloguing Instructions procedures

CIR **does** govern:

1) **Structural Integrity**
- Template authority compliance (required headings/ordering)
- Required metadata presence and correctness
- No shape drift

2) **Relational Integrity**
- Topic Registry accurately reflects card membership
- Topic IDs remain consistent across cards and Topic Registry
- No orphaned cards (cards listed in Topic Registry but not existing in repository)
- No missing cards (cards existing in repository but not listed in Topic Registry)
- Archive transitions preserve relationship data

3) **Lifecycle Integrity**
- Catalogue card type matches lifecycle stage
- No stage inversion (e.g. Decision content inside DRIP)
- Status transitions are coherent
- One-step rollback transitions are valid (e.g. [In Progress] → [Pending], [Complete] → [In Progress], [Accepted] → [Proposed])
- Legacy-status recovery is valid: unknown or non-canonical statuses may transition to a known valid target to enable museum repair

4) **Transactional Integrity**
- Multi-card changes are treated as a transaction
- No partial updates (no orphaned links/registries)

5) **Behavioural Integrity**
- SIP banking gate enforced
- MCP Cataloguing Instructions procedures executed deterministically
- Manual Cataloguing Instructions workflow includes diff verification
- Drift detection and correction behaviours applied

---

## Architectural Relationships

**CIR is the governance layer** that defines canonical quality standards for museum operations.

### CIR ⟷ Museum Charter (Curator Protocol)

- The Charter defines WHAT is curated (catalogue card types, structure, workflow)
- The Charter defines HOW the team collaborates (SIP, roles, session management)
- CIR defines WHAT "quality" means (integrity standards)
- The Charter references CIR for quality governance

### CIR ⟷ MCP Operations (Mode 1 cataloguing)

- MCP Operations implements CIR standards via deterministic, safe execution
- MCP Operations procedures include CIR checklists for verification
- CIR is the authority; MCP Operations is one implementation mechanism
- Relationship: MCP Operations achieves CIR standards through domain tooling

### CIR ⟷ Manual Operations (Mode 3 cataloguing workflow)

- Manual Operations implements the SAME CIR standards as MCP Operations
- Manual verification checklists map to CIR micro-checks
- Different mechanism (automated vs human), same standards
- Relationship: Manual Operations achieves CIR standards through human verification

### CIR ⟷ Curatorial Workflow (SIP)

- SIP defines the 4-phase work cycle (Scope → Execute → Bank → Close)
- SIP Phase 3 (Bank) enforces CIR verification before committing
- SIP may or may not produce catalogue cards (tangent discussions exist)
- Relationship: SIP uses CIR verification as the banking gate

**Key Principle:** CIR is governance; MCP Operations and Manual Operations are implementations achieving CIR standards through different mechanisms.

---

## CIR Invariants (What CIR Must Guarantee)

CIR guarantees the following invariants across all museum operations:

1. **Schema Fidelity**
- Catalogue cards conform to their authoritative templates
- Required sections and metadata are present and correctly ordered

2. **Relational Fidelity**
- Topic Registry entries accurately reflect the state of catalogue cards
- Topic IDs remain consistent across cards and Topic Registry
- No orphaned or missing cards
- Card membership in Topics is complete and accurate

3. **Lifecycle Fidelity**
- Catalogue card type matches lifecycle stage
- No stage inversion (e.g. decisions documented before examination)
- Status transitions follow defined lifecycle rules
- One-step rollback is a valid transition, not an integrity violation
- Legacy-status recovery (unknown status → known valid target) is a valid repair operation

4. **Transactional Fidelity**
- Multi-card changes are treated as a single transaction
- No partial banking (no orphaned links, registries, or references)

5. **Behavioural Fidelity**
- SIP banking gate enforced consistently
- Operations procedures follow deterministic, reviewable steps
- Drift is detected, challenged, and corrected

6. **Two-Eyes Verification**
- No catalogue card or transaction self-certifies correctness

7. **Museum Coherence**
- The collection remains navigable, comprehensible, and internally consistent
- No accumulation of silent ambiguity or undocumented deviation

---

## Enforcement Modes

### Micro-CIR (Per Increment)

Applied during:
- MCP Operations cataloguing
- Manual Operations cataloguing
- SIP banking gate

Micro-CIR is **mandatory** for all banking operations.

**In MCP mode, micro-CIR responsibilities are distributed across three parties.** The checklist below makes that distribution explicit. A Curator operating in Mode 1 is not responsible for items the MCP layer enforces automatically, and cannot verify items that require direct repository access.

---

#### 🔒 MCP-Enforced — No Curator check required

These invariants are guaranteed by the MCP infrastructure. The Curator cannot violate them and does not need to verify them.

- **YAML schema and structure** — The storage layer owns YAML projection entirely. The Curator never writes YAML directly; the persistence layer generates it from the domain model.
- **Required metadata fields** (`topic_id`, `card_type`) — Set by `create_catalogue_card` and maintained by the storage layer. The Curator does not set these; they cannot be wrong through Curator action.
- **Card creation from template** — `create_catalogue_card` uses the authoritative template. Malformed card structure at creation is not possible through this path.
- **Upgrade gate** — Write tools reject operations on legacy cards unless `upgrade_catalogue_card` has been run first. The Curator cannot write to an unupgraded card.
- **Prohibited fields absent** (`related_*` YAML fields) — Enforced by the storage layer as a consequence of Decision-026a. These fields are not part of the current domain model and cannot be introduced through MCP operations.

---

#### 🔍 Curator-verifiable in MCP mode

The Curator actively confirms these before declaring ready to bank.

- **Card status and metadata correct** — Verify via `get_catalogue_card_yaml` (metadata envelope only, token-efficient) or `get_catalogue_card` (full card). Confirm status field matches the intended lifecycle state.
- **Card body content correct** — `get_catalogue_card` returns a structured envelope with a clean body field (no raw YAML). The Curator can read and reason about body content correctness, template compliance, and lifecycle appropriateness.
- **Topic-level state correct** — `get_topic` returns the full `TopicDigestEntry` for a single topic, trying active index first with archive fallback. Use to verify a topic's current state and card membership after registry operations without loading the full digest.
- **Lifecycle appropriateness** — Reason from the body: does content match the card type? Is the status transition coherent with prior state?
- **SIP scope completeness** — Confirm all cards that should have been touched in this increment were touched, and no out-of-scope cards were modified.
- **Intent alignment** — Confirm that the changes made match the declared intent from SIP entry.

---

#### 👁 Operator-verified — requires repository diff

The Curator has no visibility into these. They are the operator's gate before committing.

- **No unintended diff** — Only the operator, reviewing the repository diff, can confirm that only intended files changed. This is the most important check in the entire checklist and cannot be delegated to the Curator.
- **No orphaned or missing cards** — The Curator can see what the Topic Registry claims exists; the operator verifies via diff that the file system matches the registry.
- **Transactional completeness** — Where a SIP requires multiple cards to be committed together, the operator confirms the diff contains all intended changes as a single coherent commit.

---

**In Manual mode (Mode 3):** All three categories become operator responsibilities. The Curator declares intent and provides content; the operator executes and verifies everything, including items the MCP layer would otherwise enforce automatically.

---

### Macro-CIR (Museum-Wide Audit)

Applied when:
- Governance or charter documents change
- Large multi-card migrations occur
- Registry drift or structural inconsistency is suspected

Minimum checks:
- Topic Registry completeness (all cards listed)
- Topic Registry integrity (no orphans, no missing cards)
- Topic ID consistency across cards and Topic Registry
- Archive/Active split maintained correctly
- Version alignment across protocols

Macro-CIR may be executed by:
- Human review
- Automated analysis
- Multi-model verification
- Or a combination thereof

---

## Two-Eyes and Multi-Model Verification

The **Two-Eyes Principle** is mandatory for banking:
- One actor performs the work
- A second, independent actor verifies integrity

**Multi-Model Verification** is a recommended extension of Two-Eyes where:
- Governance protocols are modified
- Decisions are finalised
- Templates are updated
- Architectural changes carry high risk

Multi-Model Verification does not replace human judgement.  
It reveals interpretation variance and hidden ambiguity.

---

## Severity Levels

CIR recognises the following severity levels:

- **Low:** Localised, low-risk changes (single catalogue card, no new links)
- **Medium:** Multi-card updates with established patterns
- **High:** Governance, template, or lifecycle-affecting changes
- **Critical:** Charter changes, architectural reframing, or migration-wide effects

Verification depth **must increase** with severity.

---

### Index Integrity Checklist (Mandatory for Topic Registry Updates)

**Critical:** This checklist is **mandatory** when adding, updating, or archiving cards via Topic Registry. Per Decision-026a Condition 3, Topic Registry is a centralised authority point requiring active integrity monitoring.

**Purpose:** Ensure Topic Registry accuracy and prevent centralised failure mode corruption.

**When to execute:**
- After MCP domain operations that modify the Topic Registry (create_topic, register_catalogue_card_with_topic, transition_catalogue_card_status, archive_topic)
- After operator manually edits the Topic Registry (Mode 3)
- Before SIP closure if the Topic Registry was modified during increment
- During Macro-CIR audits

---

**Pre-Update Verification — Curator:**
- [ ] Topic ID to be used matches the card's `topic_id` metadata (verify via `get_catalogue_card_yaml` if in doubt)
- [ ] No duplicate entries for same card exist in the registry (check topic digest)

**Post-Update Verification — Curator:**
- [ ] Card status in Topic Registry matches card's current status (verify via `get_catalogue_card_yaml`)
- [ ] All required subsections present (DRIP/Evaluations/Decision/Next-Actions) — reason from operation response

**Post-Update Verification — Operator (repository diff required):**
- [ ] Card appears exactly once in Topic Registry
- [ ] No formatting corruption (heading levels, bullet structure intact)
- [ ] Repository diff shows ONLY intended changes
- [ ] Archive transitions are atomic — both registries updated in same commit (if applicable)

---

**Failure Response:** If any check fails, STOP and correct before committing.

**Corrective actions:**
1. Review repository diff to identify unintended changes
2. Restore from repository history if corruption detected
3. Re-execute MCP domain operation if tool error suspected
4. Manually correct if formatting issue
5. Verify correction via checklist re-execution

**Integration:** This checklist must be executed:
- During Micro-CIR verification before banking
- After any Topic Registry modification
- Before every SIP closure that involves Topic Registry changes

---

**Rationale (Decision-026a Context):**

Topic Registry serves as single authoritative source for all catalogue card relationships (catalogue-as-authority architecture). This eliminates synchronisation problems but creates centralised failure mode: Topic Registry corruption affects all relationship resolution.

Manual integrity verification is weak governance but necessary until automated linting exists. Checklist standardises verification process and reduces corruption risk through systematic review.

**Implementation Status:** Manual checklist operational (v2.4). Automated linting planned as future enhancement.

---

## Future Work

Planned enhancements to CIR include:
- Standardised verification checklists for common operations
- Explicit pass/fail criteria for Micro- and Macro-CIR
- Defined cadence for Macro-CIR audits
- Tooling support for automated integrity checks
- Automated Topic Registry linting (replaces manual checklist)