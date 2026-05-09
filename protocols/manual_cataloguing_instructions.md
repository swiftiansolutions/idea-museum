# Manual Cataloguing Instructions

**Status:** Active
**Version:** 2.5
**Layer:** Instructions (Execution)
**Purpose:** Defines how to execute museum cataloguing domain operations via direct file manipulation

---

## Purpose and Position

This document is the execution bridge for Mode 3 (Manual) operations. It answers "how do I perform this domain operation by working directly with the repository files?"

- **Domain operations are defined in the Curator Protocol.** The Curator Protocol describes what the museum is, how it works, and what operations exist.
- **This document maps those operations to file-system actions.** It names files, JSON structures, and verification steps. It is necessarily specific about file layout.

A Curator reasoning correctly about the museum should move between these two documents: the Curator Protocol for "what am I doing and why," this document for "which file change achieves it."

**Who operates in manual mode:** Typically an LLM with direct repository access (Codex, Claude Code, GHCP in VS Code, or similar) working alongside the operator. The LLM reads and writes files using whatever tools its environment provides; this document is environment-agnostic. The same operations can be performed on Windows, macOS, or Linux.

**Git ownership:** The operator owns all git operations. The LLM makes file changes; the operator reviews the diff and commits. The LLM must not run `git add`, `git commit`, `git push`, or any destructive git command. Violating this rule risks loss of ground truth with no automated recovery path.

---

## Bootstrap File Reference

The following files provide the Phase 1 bootstrap domain artifacts in manual mode.

| Domain Artifact | File Path |
|---|---|
| Protocol Landscape | `/docs/protocols/protocols-index.md` |
| Curator Protocol | `/docs/protocols/Idea_Museum_Protocol.md` |
| Governance Protocol | `/docs/protocols/Museum_Governance_Protocol.md` |
| Manual Cataloguing Instructions | `/docs/protocols/Manual_Cataloguing_Instructions.md` |
| Template Registry | `/docs/templates/templates-index.md` |
| Active Topic Digest | `/docs/topic-index.json` |
| Topic Archive | `/docs/topic-archive.json` |
| Crate staleness check | Enumerate `/tangents/` folder; check `TRIAGE.json` in each crate for state and age |
| Search — navigational aid | Use environment search tools (`grep`, editor find, etc.) across `/docs/` |

**Loading method:** Read files directly using the LLM's available file-read tools or by the operator pasting contents into context. Verify each artifact loads before proceeding.

---

## Manual Domain Operations — Catalogue Cards

### Core Catalogue Operations

| Domain Operation | File Operation |
|---|---|
| Create catalogue card | Copy `/docs/templates/[type]-template.md` → `/docs/[type]/[type]-[topicId][suffix]-[slug].md`; fill in body sections; leave YAML to Topic Registry step below |
| Read full card | Read `/docs/[type]/[filename].md` |
| Read card metadata only | Read YAML frontmatter block (lines between opening and closing `---`) of the card file |
| Update card body | Edit markdown content below the YAML frontmatter block |
| Surgical card edit | Find and replace a specific section or string within the card file; verify no adjacent content was disturbed |
| Upgrade legacy card | Compare card YAML frontmatter against the current template's YAML fields; add missing fields with correct defaults; remove fields no longer in the schema |

### Topic Registry Operations

| Domain Operation | File Operation |
|---|---|
| Read single topic | Read the relevant topic entry in `/docs/topic-index.json` |
| Create topic | Add a new topic object to `topic-index.json` — see JSON schema below |
| Register card with topic | Add a card entry to the topic's `cards` array in `topic-index.json`; update card YAML `topic_id` and `status` to match |
| Transition card status | Update `status` in the card's entry in `topic-index.json` **and** update `status` in the card's YAML frontmatter — both must match |
| Archive topic | Move the topic object from `topic-index.json` to `topic-archive.json`; both files must be saved before commit |

**YAML ownership rule:** `topic-index.json` is the authority for card status and topic membership. The card file's YAML frontmatter is a copy that must be kept in sync. When they disagree, `topic-index.json` is correct.

### Topic Index JSON Schema

Both `topic-index.json` (active topics) and `topic-archive.json` (archived topics) share the same structure. The schema is formally defined in `/docs/topic-index.schema.json` — when in doubt, that file is authoritative.

**Root object:**
```json
{
  "indexFormatVersion": 2,
  "protocolVersion": "v2.x",
  "structure": "Unified Catalogue Model (Topic-Centric)",
  "lastUpdated": "YYYY-MM-DD",
  "topics": [ ]
}
```

- `indexFormatVersion` is a constant — always `2`. Do not change it.
- `lastUpdated` must be an ISO 8601 date (`YYYY-MM-DD`). Update it whenever you modify the file.
- All five root fields are required.

**Topic object** (one entry per topic in the `topics` array):
```json
{
  "id": "036",
  "title": "Topic title",
  "status": "In Progress",
  "summary": "Topic summary text (markdown supported)",
  "drip": [ ],
  "evaluations": [ ],
  "decision": [ ],
  "nextActions": [ ]
}
```

- `id` must be a string of 3 or more digits (`"036"`, `"037"`, etc.).
- All eight fields are required. When a topic has no cards of a given type, supply an empty array `[]` — never omit the key.
- `artifactState` is an optional additional field; include it if present on the topic being copied or edited.
- Valid `status` values for topics: `Pending`, `In Progress`, `Paused`, `Complete`, `Superseded` — see Template Registry for full lifecycle definitions.

**Card entry object** (used in all four card arrays):
```json
{
  "cardId": "036a",
  "label": "Next-Actions-036a: Foundation — Correctness Fixes",
  "status": "Complete"
}
```

- `cardId` and `label` are required. `status` is optional per schema but should always be included — it is the value the MCP layer reads for Topic Registry projections.
- The `label` field follows the convention `[CardType]-[cardId]: [title]`.
- Valid `status` values per card type — see Template Registry.

**Critical — array key names:** The four card arrays use these exact key names: `drip`, `evaluations`, `decision`, `nextActions`. Note the asymmetry — `drip` and `decision` are singular; `evaluations` and `nextActions` are plural camelCase. Use these exactly; a wrong key name creates a silent failure where the MCP layer cannot find entries on the next MCP session.

**YAML ownership rule in practice:** When you register a new card or transition a status, make the change in `topic-index.json` first, then update the matching `status` field in the card file's YAML frontmatter to match. If they ever disagree, `topic-index.json` is correct.

### Crate Operations

| Domain Operation | File Operation |
|---|---|
| Initialise crate | Create folder `/tangents/[YYYYMMDD-slug]/`; create `TRIAGE.json` with initial state — see Crate Unpacking Protocol for TRIAGE.json schema |
| Add object to crate | Create a new markdown file inside the crate folder; note the filename in `TRIAGE.json` |
| Enumerate crate objects | List files in the crate folder; read `TRIAGE.json` for existing object records |
| Create theme | Add a theme entry to the relevant object in `TRIAGE.json` |
| Record theme disposition | Update the theme's `status` and `dispositions` fields in `TRIAGE.json` |
| Read full crate record | Read `TRIAGE.json` in the crate folder |
| Search crate themes | Search across `TRIAGE.json` files in `/tangents/` using environment search tools |
| Crate staleness check | Enumerate `/tangents/`; read each `TRIAGE.json`; compare `state` and dates against staleness thresholds in Curator Protocol §8.5 |

---

## Manual Cataloguing Workflow

### Standard Workflow (All Domain Operations)

1. **Declare intent** — State what will be changed and why before touching any file. Makes intent visible and provides the basis for the operator's diff review.
2. **Read** — Read the relevant card file(s) and any affected `topic-index.json` entries before editing.
3. **Assess upgrade need** — Compare the card's YAML frontmatter fields against the current template's YAML section. If fields are missing or use a stale schema, address these before making content edits.
4. **Edit** — Make content changes in the file.
5. **Sync Topic Registry** — If card status changed, update the matching entry in `topic-index.json`. If a new card was created, register it in `topic-index.json`. Both files must reflect the same state before review.
6. **Verify** — Operator reviews git diff: intent match and technical correctness.
7. **Execute Index Integrity Checklist** — If `topic-index.json` was modified, run the checklist from the Governance Protocol.
8. **Operator commits** — Only after verification passes. The LLM does not run git commands.

**Critical:** Steps 6–8 are the operator's gate. The LLM stops after step 5 and presents its changes for review. Do not proceed to a new operation until the operator confirms the diff is correct.

### Commit Message Format

Provide the operator with a commit message using this structure:

```
[Action] [Target] — [Brief description]

- [Detail 1]
- [Detail 2]
- [Detail 3]
```

Example:

```
Complete Next-Actions-036e: Broader Protocol Pass

- Tick all confirmed documentation tasks with bootstrap verification evidence
- Flag MCP tool rename as unconfirmed pending operator verification
- Transition status Pending → Complete via two-step
```

---

## Search Operations (Advisory)

Without MCP search tools, navigation uses environment search capabilities. Results are advisory — they help locate content but do not confirm structural existence. `topic-index.json` remains the single source of structural truth.

**Full-text search across catalogue cards:**
Use `grep`, editor find-in-files, or equivalent across `/docs/drips/`, `/docs/evaluations/`, `/docs/decisions/`, `/docs/next-actions/`.

**Search crate content:**
Use environment search across `/tangents/[crate-name]/` or across all `/tangents/` subdirectories.

**Locate a specific topic or card:**
Read `topic-index.json` directly — this is the authoritative registry and the fastest lookup for structural questions (topic status, card membership, card status).

---

## Index Integrity Checklist Integration

The Index Integrity Checklist is defined in the Governance Protocol and applies equally in manual mode. In manual mode all three responsibility categories — MCP-enforced, Curator-verifiable, and Operator-verified — fall to the LLM and operator together.

**When the checklist is required:**
- After any edit to `topic-index.json` or `topic-archive.json`
- After creating a new catalogue card
- Before SIP closure if the Topic Registry was modified

**Execution in manual mode:**

1. **LLM declares what changed** — "Added card entry for Evaluation-036g to Topic 036 in topic-index.json"
2. **LLM verifies** — Re-reads the modified `topic-index.json` section and confirms card appears exactly once, status fields match card YAML, no formatting corruption
3. **Operator reviews git diff** — Confirms only intended files changed; no unintended edits; archive transitions are atomic if applicable
4. **Operator commits** — Only after checklist passes

**If any check fails:** Stop. Do not commit. Diagnose the discrepancy, correct it, and re-run the checklist.

---

## CIR Governance

The Governance Protocol is the authoritative document for CIR standards. In manual mode, the full responsibility for micro-CIR compliance falls to the LLM and operator — there is no automated enforcement layer.

The Governance Protocol's three-category distribution (MCP-enforced / Curator-verifiable / Operator-verified) does not apply directly in manual mode. Instead:

- Items the MCP layer normally enforces automatically (YAML schema, required metadata fields, template compliance) must be verified explicitly by the LLM before presenting changes for review.
- Items the Curator normally verifies via tool response (card status, lifecycle appropriateness) are verified by re-reading the modified files.
- Items the operator verifies via diff remain the operator's responsibility.

The Two-Eyes Principle still applies: the LLM performs the work; the operator reviews and commits.

---

## Mode Selection

Use Manual Cataloguing Instructions (Mode 3) when:
- MCP infrastructure is unavailable
- The operator explicitly prefers direct file control
- High-risk changes requiring maximum oversight
- The operating environment does not support MCP tooling

Use MCP Cataloguing Instructions (Mode 1) when:
- MCP server is connected and tools are functional
- All standard cataloguing operations

**Returning to MCP after manual edits:** Before the next MCP write operation on a manually edited card, the lazy upgrade pattern applies — pass the card through `upgrade_catalogue_card` if YAML fields were added, removed, or modified. The MCP tooling will detect and route this automatically.

---

## Related Documents

- **Domain definitions:** Curator Protocol — what the museum is, what operations exist, session and SIP workflow
- **Governance:** Governance Protocol — CIR standards, Index Integrity Checklist, verification requirements
- **MCP mode:** MCP Cataloguing Instructions — same operations achieved through MCP tooling
- **Crate unpacking:** Crate Unpacking Protocol — full workflow for Discovery and Disposition phases

---

## Version History

**v2.5 (2026-05-06):**
- Renamed from Manual Cataloguing Protocol to Manual Cataloguing Instructions
- Rewritten to reflect LLM-as-operator model (environment-agnostic file operations)
- Structure aligned with MCP Cataloguing Instructions for ease of comparison
- Added explicit git ownership rule (operator owns all git operations)
- Domain operations tables added mirroring MCP surface
- CIR governance section rewritten to reflect full responsibility shift to LLM+operator
- Topic Index file references updated from `.md` to `.json`
- ⚠️ Topic Index JSON schema section is a placeholder pending operator-supplied schema
- YAML ownership rule added (topic-index.json is authority; card YAML is a copy)

**v2.4 (2026-04-25):**
- Added Manual/MCP Coexistence section

**v2.3 (2026-01-26):**
- Added Index Integrity Checklist integration

**v2.0 (2025-12-31):**
- Created as standalone protocol