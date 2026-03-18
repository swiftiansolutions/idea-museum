# Automated Cataloguing Protocol

**Status:** Active  
**Version:** 2.3
**Layer:** Worker (Implementation)  
**Purpose:** Defines museum cataloguing operations via MCP infrastructure

---

## MCP Operations Workflow

### Mode 1: MCP Operations

**When available:** MCP server connected, tools functional

**Capabilities:**
- ✅ Read artifact cards: `get_artifactcard(type, id)`
- ✅ Update artifact cards: `set_artifactcard(type, id, content)`
- ✅ Create Topics: `create_topic(title, summary)`
- ✅ Add cards to Topics: `add_card_to_topic(topicId, cardType, title, summary)`
- ⚠️ Topic Index updates handled by create/add operations (no direct index editing tool)

**Workflow:**
1. **Declare intent** - State what will be changed and why (makes intent visible)
2. **Read** - `get_artifactcard(type, id)` if updating existing card
3. **Edit** - Modify content in context
4. **Write** - `set_artifactcard(type, id, updated_content)` or create operations
5. **Verify** - Operator reviews git diff (intent match + technical correctness)
6. **Execute Index Integrity Checklist** - Verify Topic Index accuracy (see below)
7. **Commit** - After verification passes

**Critical:** Intent declaration (step 1) is mandatory. See Museum_Governance_Protocol.md for Two-Eyes verification requirements.

**Use for:**
- Update DRIP/Evaluation/Decision/Next-Actions content
- Update YAML frontmatter (status, metadata)
- Create new Topics and artifact cards
- Single artifact card modifications
- All standard cataloguing operations

---

## Index Integrity Checklist Integration

**When Index Integrity Checklist is required:**

The Index Integrity Checklist (defined in Museum_Governance_Protocol.md) MUST be executed after any MCP operation that modifies Topic Index.

**MCP operations requiring checklist:**
- `create_topic(title, summary)` - Creates new Topic section in active index
- `add_card_to_topic(topicId, cardType, title, summary)` - Adds card entry to Topic subsection
- `update_topic_card_status(topicId, cardType, newStatus, suffix)` - Updates card status in index
- `archive_topic(topicId)` - Moves Topic from active to archive index (transactional operation)

**MCP operations NOT requiring checklist:**
- `get_artifactcard(type, id)` - Read-only, no index modification
- `set_artifactcard(type, id, content)` - Updates card file only, not index

---

**Checklist execution workflow:**

After MCP tool completes:

1. **Curator declares what changed** - "Created Topic 029" or "Added Evaluation-026b to Topic 026" or "Updated DRIP-028 status to Complete"

2. **Operator reviews git diff** - Visual verification of index changes

3. **Operator executes checklist** - Systematic verification (see Museum_Governance_Protocol.md for complete checklist)

**Quick checklist summary:**
- [ ] Topic section exists in correct registry (active/archive)
- [ ] Card appears exactly once
- [ ] Card status in index matches card YAML status *(use get_artifactcard_yaml() for efficient verification)*
- [ ] No formatting corruption (headings, bullets intact)
- [ ] Git diff shows only intended changes
- [ ] Archive transitions atomic (if applicable)

4. **Operator commits** - Only after checklist verification passes

**Failure response:** If checklist reveals issues, STOP. Curator and operator diagnose root cause (tool bug? format error? unexpected side effect?) and correct before commit.

---

**Why this matters:**

Topic Index is single authoritative source for relationships (catalogue-as-authority architecture per Decision-026a). MCP tools provide deterministic operations but cannot self-verify accuracy. Index Integrity Checklist closes the verification loop through operator systematic review.

Manual checklist is temporary governance until automated linting exists. Integration ensures catalogue integrity maintained during high-velocity MCP operations.

---

## CIR Governance

MCP operations implement CIR standards from `Museum_Governance_Protocol.md`:
- Schema Fidelity (template compliance)
- Relational Fidelity (Topic Index integrity via Index Integrity Checklist)
- Lifecycle Fidelity (status transitions)
- Transactional Fidelity (multi-file consistency)
- Behavioral Fidelity (SIP banking, drift detection)

**Verification:** Git diff review + Index Integrity Checklist (Two-Eyes Principle) before commit.

**MCP workflow:** Intent declaration + git diff verification + Index Integrity Checklist

---

## Related Documents

- **Governance:** `Museum_Governance_Protocol.md` - CIR standards, Index Integrity Checklist, verification requirements
- **Charter:** `Idea_Museum_Protocol.md` - SIP, bootstrap, session management

---

## Architecture Note

This protocol defines the two-mode architecture: MCP Operations (Mode 1, primary) and Manual Operations (Mode 3, fallback). Earlier versions included a third mode (CIP/Copilot Instruction Pattern) which was deprecated at v2.3 in favour of MCP-first architecture.

---

## Version History

**v2.3 (2026-01-26):**
- **ADDED:** Index Integrity Checklist integration for Topic Index operations
- Updated MCP workflow to include checklist execution (step 6)
- Documented which MCP operations require checklist vs don't
- Added checklist execution workflow for Mode 1
- Integrated Decision-026a catalogue-as-authority architecture requirements
- Enhanced verification procedures to ensure Topic Index accuracy

**v2.3 (2026-01-25):**
- **BREAKING CHANGE:** Mode 2 (CIP) deprecated and removed
- Simplified to two-mode architecture: Mode 1 (MCP primary) + Mode 3 (Manual fallback)
- Removed CIP instruction patterns and workflows
- Updated mode selection to binary decision (MCP vs Manual)
- Removed all Mode 2 conditional logic and references
- Implements Decision-028a MCP-first architecture
- Achieves ~2,000 token reduction from Mode 2 section removal

**v2.2 (2026-01-11):**
- Aligned with Decision-026a (Catalogue-as-Authority architecture)
- Updated Mode 1 capabilities to reflect current MCP tools
- Removed legacy cross-reference language
- Updated to Topic Index terminology throughout

**v2.0 (2025-12-31):**
- Restructured as 3-mode router (MCP → CIP → Manual)
- Mode 1: MCP Operations (primary, with limitations documented)
- Mode 2: CIP Instructions (fallback 1) - NOW DEPRECATED
- Mode 3: Manual Cataloguing (fallback 2)
- Added intent declaration requirement for MCP Mode 1
- All modes enforce same CIR standards

**v1.0 (previous):**
- Minimal wrapper pointing to CIP guidelines