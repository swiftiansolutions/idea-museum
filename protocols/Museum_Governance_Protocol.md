# Museum Governance Protocol (CIR)

**Version:** 2.3
**Status:** Active  
**Modules:** Core, MCP Operations, Manual Operations  
**Aligned To:** Idea Museum Protocol v2.3

---

## Purpose

CIR defines the integrity and governance rules that keep the repository coherent as a **museum** of interrelated catalogue cards (DRIPs, Evaluations, Decisions, Next-Actions, protocols, templates, indexes).

CIR exists to ensure:
- **Structural integrity** (template and schema correctness)
- **Relational integrity** (Topic Index accuracy and card membership integrity)
- **Lifecycle integrity** (DRIP → Evaluation → Decision → Next-Actions coherence)
- **Transactional integrity** (multi-file updates remain consistent)
- **Behavioural integrity** (SIP / MCP Operations / Manual Operations behaviours remain compliant)

---

## Definitions

- **Micro-CIR:** Per-catalogue-card integrity checks during creation/editing and before banking.
- **Macro-CIR:** Museum-wide audit checks for indexes, relationships, drift, and coherence.
- **Two-Eyes Principle:** No agent self-certifies correctness; an independent verifier (human or AI) validates.
- **Multi-Model Verification:** Optional Two-Eyes extension using multiple LLMs to reveal interpretation variance.

---

## CIR Scope

CIR governs **integrity**, not judgement. CIR does **not**:
- Decide architecture
- Create strategy
- Judge content quality beyond integrity criteria
- Replace SIP, MCP Operations procedures, or Manual Operations procedures

CIR **does** govern:

1) **Structural Integrity**
- Template authority compliance (required headings/ordering)
- Required metadata presence and correctness
- Filename and directory correctness
- No shape drift

2) **Relational Integrity**
- Topic Index accurately reflects card membership
- Topic IDs remain consistent across cards and Topic Index
- No orphaned cards (cards listed in Topic Index but files don't exist)
- No missing cards (card files exist but not listed in Topic Index)
- Archive transitions preserve relationship data

3) **Lifecycle Integrity**
- Catalogue card type matches lifecycle stage
- No stage inversion (e.g. Decision content inside DRIP)
- Status transitions are coherent
- One-step rollback transitions are valid (e.g. [In Progress] → [Pending], [Complete] → [In Progress], [Accepted] → [Proposed])
- Legacy-status recovery is valid: unknown or non-canonical statuses may transition to a known valid target to enable museum repair

4) **Transactional Integrity**
- Multi-file changes are treated as a transaction
- No partial updates (no orphaned links/indexes)

5) **Behavioural Integrity**
- SIP banking gate enforced
- MCP Operations procedures executed deterministically
- Manual Operations workflow includes diff verification
- Drift detection and correction behaviours applied

---

## Architectural Relationships

**CIR is the governance layer** that defines canonical quality standards for museum operations.

### CIR ⟷ Museum Charter (Idea Museum Protocol)

- The Charter defines WHAT is curated (catalogue card types, structure, workflow)
- The Charter defines HOW the team collaborates (SIP, roles, session management)
- CIR defines WHAT "quality" means (integrity standards)
- The Charter references CIR for quality governance

### CIR ⟷ MCP Operations (Mode 1 cataloguing automation)

- MCP Operations implements CIR standards via deterministic, safe execution
- MCP Operations procedures include CIR checklists for verification
- CIR is the authority; MCP Operations is one implementation mechanism
- Relationship: MCP Operations achieves CIR standards through automated tooling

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
- Topic Index entries accurately reflect the state of catalogue cards
- Topic IDs remain consistent across cards and Topic Index
- No orphaned or missing cards
- Card membership in Topics is complete and accurate

3. **Lifecycle Fidelity**
- Catalogue card type matches lifecycle stage
- No stage inversion (e.g. decisions documented before examination)
- Status transitions follow defined lifecycle rules
- One-step rollback is a valid transition, not an integrity violation
- Legacy-status recovery (unknown status → known valid target) is a valid repair operation

4. **Transactional Fidelity**
- Multi-file changes are treated as a single transaction
- No partial banking (no orphaned links, indexes, or references)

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

Minimum checks:
- Template structure preserved
- Required metadata present and correct (`topic_id`, `card_type`, `status`)
- **Prohibited fields absent** (`related_*` YAML fields must not exist)
- Topic Index entry exists and accurate
- No unintended diff
- No orphaned or missing cards

Micro-CIR is **mandatory** for all banking operations.

---

### Macro-CIR (Museum-Wide Audit)

Applied when:
- Governance or charter documents change
- Large multi-file migrations occur
- Index drift or structural inconsistency is suspected

Minimum checks:
- Topic Index completeness (all cards listed)
- Topic Index integrity (no orphans, no missing cards)
- Topic ID consistency across cards and Topic Index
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

### Index Integrity Checklist (Mandatory for Topic Index Updates)

**Critical:** This checklist is **mandatory** when adding, updating, or archiving cards via Topic Index. Per Decision-026a Condition 3, Topic Index is a centralized authority point requiring active integrity monitoring.

**Purpose:** Ensure Topic Index accuracy and prevent centralized failure mode corruption. Topic Index serves as single authoritative source for relationships (catalogue-as-authority architecture); corruption affects all relationship resolution.

**When to execute:**
- After MCP tool calls that modify Topic Index (create_topic, add_card_to_topic, update_topic_card_status, archive_topic)
- After operator manually edits Topic Index (Mode 3)
- Before SIP closure if Topic Index was modified during increment
- During Macro-CIR audits

---

**Pre-Update Verification:**
- [ ] Topic section exists in correct registry (Active or Archive based on status)
- [ ] Topic ID matches card's `topic_id` YAML field
- [ ] No duplicate entries for same card

**Post-Update Verification:**
- [ ] Card appears exactly once in Topic Index
- [ ] Card status in Topic Index matches card YAML `status` field
- [ ] All required subsections present (DRIP/Evaluations/Decision/Next-Actions)
- [ ] No formatting corruption (heading levels, bullet structure intact)
- [ ] Git diff shows ONLY intended changes

**Archive Transition Verification (if applicable):**
- [ ] Card copied to Archive before deletion from Active
- [ ] Card exists in Archive (visual confirmation)
- [ ] Card removed from Active
- [ ] Git diff shows atomic transaction (both files updated)

---

**Failure Response:** If any check fails, STOP and correct before committing.

**Corrective actions:**
1. Review git diff to identify unintended changes
2. Restore from git history if corruption detected
3. Re-execute MCP operation if tool error suspected
4. Manually correct if formatting issue
5. Verify correction via checklist re-execution

**Integration:** This checklist must be executed:
- During Micro-CIR verification before banking
- After any Topic Index modification
- Before every SIP closure that involves Topic Index changes

---

**Rationale (Decision-026a Context):**

Topic Index serves as single authoritative source for all catalogue card relationships (catalogue-as-authority architecture). This eliminates YAML cross-reference synchronization problems but creates centralized failure mode: Topic Index corruption affects all relationship resolution.

Manual integrity verification is weak governance but necessary until automated linting exists. Checklist standardizes verification process and reduces corruption risk through systematic review.

**Implementation Status:** Manual checklist operational (v2.3). Automated linting planned as future enhancement.

---

## Future Work

Planned enhancements to CIR include:
- Standardised verification checklists for common operations
- Explicit pass/fail criteria for Micro- and Macro-CIR
- Defined cadence for Macro-CIR audits
- Tooling support for automated integrity checks
- Automated Topic Index linting (replaces manual checklist)