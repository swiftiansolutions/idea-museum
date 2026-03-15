# Manual Cataloguing Protocol

**Status:** Active  
**Version:** 2.3  
**Layer:** Worker (Implementation)  
**Purpose:** Defines manual cataloguing workflow implementing CIR governance standards

---

## Overview

This protocol documents the manual workflow for catalogue operations when MCP infrastructure is unavailable or operator explicitly prefers direct control. Manual mode implements CIR governance standards (defined in Museum_Governance_Protocol.md) through human verification and systematic review.

**When to use Manual mode:**
- MCP infrastructure unavailable (server down, connectivity issues, tool errors)
- Operator learning repository structure (understanding file organization)
- High-risk changes requiring maximum oversight (large migrations, structural changes)
- Operator preference for direct control (workflow comfort, trust in manual process)

---

## Manual Cataloguing Workflow

### Phase 1: Understand the Change

**Before editing files, clarify:**

1. **What needs to change?**
   - Which catalogue card(s)?
   - Which Topic Index entries?
   - What specific modifications?

2. **Why is this change needed?**
   - Context for the modification
   - Expected outcome
   - Verification criteria

3. **What files are affected?**
   - Catalogue card files: `/docs/[type]/[filename].md`
   - Topic Index: `/docs/topic-index.md` (active) or `/docs/topic-archive.md` (archived)
   - Templates (if creating new cards): `/docs/templates/[type]-template.md`

---

### Phase 2: Execute Manual Edits

**Step 1: Open files in text editor**
- Use VS Code, Notepad++, vim, or preferred editor
- Load affected files identified in Phase 1

**Step 2: Make edits carefully**
- Edit YAML frontmatter (status, metadata updates)
- Edit markdown content (section additions, prose changes)
- Edit Topic Index entries (card additions, status updates)

**Step 3: Save all modified files**
- Ensure all changes saved to disk
- Don't commit yet (verification comes first)

---

### Phase 3: Verification

**Step 1: Review git diff**

```bash
git diff
```

**Verify:**
- [ ] Only intended files changed
- [ ] No unexpected edits present
- [ ] Git diff matches declared scope from Phase 1

**Step 2: Check structural integrity**
- [ ] YAML metadata intact (no syntax errors, required fields present)
- [ ] Headings/lists not corrupted (markdown structure preserved)
- [ ] Template compliance maintained (sections in correct order)

**Step 3: Verify Topic Index accuracy (if modified)**

If Topic Index was edited during manual operation, execute **Index Integrity Checklist** (see Museum_Governance_Protocol.md):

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

**Step 4: Verify cross-references**
- [ ] No prohibited YAML fields present (`related_*` fields removed per Decision-026a)
- [ ] Topic Index updated correctly (if card added/status changed)
- [ ] Content aligns with templates

---

### Phase 4: Banking

**After verification passes:**

```bash
git add [files]
git commit -m "[Clear commit message describing changes]"
git push
```

**If verification fails:**
- Correct issues identified in Phase 3
- Re-run verification checklist
- Do not commit until verification passes

---

## Index Integrity Checklist Integration

**Critical:** Manual mode requires Index Integrity Checklist execution per CIR governance standards (Museum_Governance_Protocol.md).

**When checklist is required:**
- After operator manually edits Topic Index files (topic-index.md or topic-archive.md)
- Before committing any changes that affect Topic Index
- During SIP closure if Topic Index was modified

**How to execute checklist (Manual mode):**

1. **Open Topic Index** in editor or view git diff
2. **Execute Pre-Update checks** (Topic exists, no duplicates)
3. **Execute Post-Update checks** (card appears once, status matches, formatting intact)
4. **Execute Archive checks** (if archival operation)
5. **Review git diff** to confirm only intended changes
6. **STOP if any check fails** - Correct before commit

**Verification tools:**
- Git diff: `git diff docs/topic-index.md docs/topic-archive.md`
- File search: Use editor's find function to locate cards/Topics
- Visual inspection: Read Topic sections to verify structure

**Why this matters:**

Manual editing is higher risk due to human error - typos, formatting corruption, duplicate entries, or missed updates can occur. Index Integrity Checklist provides systematic verification per CIR governance standards to catch errors before commit.

Topic Index is single authoritative source for relationships (catalogue-as-authority architecture per Decision-026a). Checklist ensures integrity maintained regardless of execution mechanism.

---

## Manual Operation Patterns

### Creating New Catalogue Card

**Files to create/edit:**
1. Catalogue card file: `/docs/[type]/[filename].md`
2. Topic Index entry: Add to `/docs/topic-index.md`

**Steps:**
1. Copy template from `/docs/templates/[type]-template.md`
2. Fill in YAML frontmatter (topic_id, status, operator)
3. Complete required sections per template
4. Add entry to Topic Index under appropriate Topic section
5. Verify via git diff + Index Integrity Checklist
6. Commit

---

### Updating Existing Catalogue Card

**Files to edit:**
1. Catalogue card file: `/docs/[type]/[filename].md`
2. Topic Index entry (if status changed): `/docs/topic-index.md`

**Steps:**
1. Open catalogue card in editor
2. Make content edits (prose, sections)
3. Update YAML status if needed
4. Update Topic Index status (if YAML status changed)
5. Verify via git diff + Index Integrity Checklist (if index changed)
6. Commit

---

### Archiving Topic

**Files to edit:**
1. Topic Index (active): `/docs/topic-index.md`
2. Topic Archive: `/docs/topic-archive.md`

**Steps (Transactional Protocol - Decision-026a Condition 2):**
1. **Copy** Topic entry from topic-index.md to topic-archive.md
2. **Verify** entry exists in archive (visual confirmation)
3. **Remove** Topic entry from topic-index.md
4. **Verify** removal (git diff shows deletion)
5. **Execute Index Integrity Checklist** for archive transition
6. **Commit** both files atomically (single commit)

**Critical:** Never commit partial archival. Both files must be updated in same commit to prevent data loss.

---

## CIR Governance Standards

Manual mode implements CIR governance standards defined in Museum_Governance_Protocol.md:

### Schema Fidelity
- Templates must be followed exactly
- Required YAML fields present
- Section ordering preserved

### Relational Fidelity
- Topic Index accuracy verified via Index Integrity Checklist
- Topic IDs consistent across cards and index
- No orphaned or missing cards

### Lifecycle Fidelity
- Status values match lifecycle definitions
- Card type matches content stage

### Transactional Fidelity
- Multi-file changes committed atomically
- No partial updates (archive transition = one commit)

### Behavioral Fidelity
- SIP banking gate respected
- Verification before commit (not after)
- Git diff review mandatory

---

## Verification Checklist (Complete)

**Use this checklist before every manual commit:**

### Structural Verification
- [ ] Only intended files changed
- [ ] No unexpected edits present
- [ ] Git diff matches declared scope
- [ ] YAML metadata intact (no syntax errors)
- [ ] Headings/lists not corrupted
- [ ] Template compliance maintained

### Relational Verification (if Topic Index modified)
- [ ] Execute complete Index Integrity Checklist (see Museum_Governance_Protocol.md)
- [ ] Topic Index updated correctly
- [ ] Card status synchronization verified
- [ ] Archive transitions atomic (if applicable)

### Content Verification
- [ ] No prohibited YAML fields present (`related_*` removed)
- [ ] Content aligns with templates
- [ ] Prose sections complete and coherent

---

## Common Pitfalls to Avoid

**Pitfall:** Skipping Index Integrity Checklist because "it's just a small change"
**Avoidance:** Checklist is mandatory regardless of change size. Small errors accumulate into catalogue corruption.

**Pitfall:** Partial archive commits (topic-index.md committed, topic-archive.md uncommitted)
**Avoidance:** Always commit both files atomically. Use git staging to ensure both included.

**Pitfall:** Forgetting to update Topic Index when card status changes
**Avoidance:** After any card YAML edit, check if status changed. If yes, update Topic Index and execute checklist.

**Pitfall:** Copy-paste errors creating duplicate Topic Index entries
**Avoidance:** Search for Topic ID before adding new entry. Verify no duplicates exist.

**Pitfall:** Formatting corruption from editor auto-formatting
**Avoidance:** Disable auto-formatting for markdown files. Review git diff carefully for unexpected changes.

---

## Emergency Procedures

### MCP Server Down - Need Urgent Update

**Situation:** MCP unavailable, work must continue

**Response:**
1. Switch to Manual mode (this protocol)
2. Document why manual mode used (MCP failure)
3. Execute manual workflow with full verification
4. Report MCP issue for diagnosis/fix
5. Resume MCP mode when infrastructure restored

---

### Catalogue Corruption Detected

**Situation:** Index Integrity Checklist reveals corruption

**Response:**
1. STOP - Do not commit
2. Review git diff to identify corruption source
3. Restore from git history if needed: `git checkout HEAD -- docs/topic-index.md`
4. Re-execute manual edits carefully
5. Re-run verification checklist
6. Commit only after verification passes
7. Document incident for post-mortem analysis

---

## Related Documents

- **Governance:** `Museum_Governance_Protocol.md` - CIR standards, Index Integrity Checklist
- **Charter:** `Idea_Museum_Protocol.md` - SIP, bootstrap, session management
- **MCP Operations:** `Automated_Cataloguing_Protocol.md` - Automated workflow (when MCP available)
- **Templates:** `/docs/templates/templates-index.md` - Catalogue card structures

---

## Version History

**v2.3 (2026-01-26):**
- **ADDED:** Index Integrity Checklist integration for manual Topic Index operations
- Added Phase 3 verification step requiring checklist execution per CIR standards
- Documented when checklist required for manual operations
- Added archive transition transactional protocol (Decision-026a Condition 2)
- Enhanced verification procedures implementing CIR governance standards
- Clarified CIR compliance requirements for manual workflow

**v2.0 (2025-12-31):**
- Created as standalone protocol (previously embedded in main protocol)
- Documented as Mode 3 (emergency fallback)
- Established verification checklist for manual operations
- Defined manual operation patterns (create, update, archive)

---

**Protocol Version:** 2.3  
**Last Updated:** 2026-01-26  
**Aligned To:** Museum Governance Protocol v2.3, Decision-026a (Catalogue-as-Authority)