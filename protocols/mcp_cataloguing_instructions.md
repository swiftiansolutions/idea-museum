# MCP Cataloguing Instructions

**Status:** Active  
**Version:** 2.7
**Layer:** Instructions (Execution)  
**Purpose:** Defines how to execute museum cataloguing domain operations via MCP infrastructure

---

## Purpose and Position

This document is the **execution bridge** for Mode 1 (MCP) operations. It answers "how do I perform this domain operation using MCP tools?"

- **Domain operations are defined in the Curator Protocol.** The Curator Protocol describes what the museum is, how it works, and what operations exist. It uses domain language throughout.
- **This document maps those operations to MCP tool calls.** It names tools, parameters, return shapes, and workflows. It is necessarily specific about tooling.

A Curator reasoning correctly about the museum should move between these two documents: the Curator Protocol for "what am I doing and why," this document for "which tool call achieves it."

---

## Bootstrap Tool Reference

The following MCP tools are used during Phase 1 bootstrap. This is the authoritative mapping of domain artifacts to MCP tools.

| Domain Artifact | MCP Tool | Notes |
|----------|----------|-------|
| Protocol Landscape | `get_protocols_index` | Museum operations manual |
| Curator Protocol | `get_curator_protocol` | Core charter |
| Governance Protocol | `get_governance_protocol` | CIR integrity standards |
| MCP Cataloguing Instructions | `get_mcp_cataloguing_instructions` | This document |
| Template Registry | `get_museum_template_index` | Catalogue card templates |
| Active Topic Digest | `get_topic_digest` | Projected bootstrap digest — all active topics |
| Single topic lookup | `get_topic` | Returns full `TopicDigestEntry` by ID; tries active index first, falls back to archive; returns null for missing IDs |
| Topic search | `search_topics` | Keyword/status lookup |
| Topic Registry (admin/debug) | `get_topic_index` | *Deprecated — admin/debug only* |
| Topic Archive | `get_topic_archive` | Load when historical context needed |
| Crate staleness check | `get_crate_digest` | Call with no parameters at Phase 1 completion |
| Search catalogue cards | `search_catalogue` | Advisory navigational search — throughout session |
| Search crate objects | `search_crate_content` | Advisory navigational search — throughout session |
| Search index rebuild | `rebuild_search_index` | Administrative — use when staleness reported |
| Crate initialisation | `triage_initialise_crate` | Creates new crate in Unopened state |
| Add crate object | `triage_add_markdown_object` | Adds object to open crate |

---

## MCP Domain Operations — Catalogue Cards

### Core Catalogue Operations

| Domain Operation | MCP Tool | Parameters |
|----------|----------|------------|
| Create catalogue card | `create_catalogue_card` | `type`, `topicId`, `title` |
| Read full card | `get_catalogue_card` | `type`, `id` — returns structured envelope: metadata fields + clean body (no raw YAML); use when body content is needed |
| Update catalogue card body | `update_catalogue_card_body` | `type`, `id`, `body` |
| Surgical card edit | `str_replace_catalogue_card` | `type`, `id`, `old_str`, `new_str` |
| Upgrade legacy card | `upgrade_catalogue_card` | `type`, `id` — run if `requiresUpgrade: true` on response |

### Topic Registry Operations

| Domain Operation | MCP Tool | Parameters |
|----------|----------|------------|
| Read single topic | `get_topic` | `topicId` — returns full `TopicDigestEntry`; active index first, archive fallback; null if not found |
| Create topic | `create_topic` | `title`, `summary` |
| Register card with topic | `register_catalogue_card_with_topic` | `topicId`, `cardType`, `title` |
| Transition card status | `transition_catalogue_card_status` | `topicId`, `cardType`, `targetStatus`, `id` |
| Archive topic | `archive_topic` | `topicId` |

### Crate Operations

| Domain Operation | MCP Tool | Parameters |
|----------|----------|------------|
| Initialise crate | `triage_initialise_crate` | `crateId`, `arrival_case?`, `source_context?` |
| Add object to crate | `triage_add_markdown_object` | `crateId`, `filename`, `markdown` |
| Enumerate crate objects | `triage_catalogue_crate` | `crateId`, `arrival_case?`, `source_context?` |
| Create theme | `triage_create_theme` | `crateId`, `object_id`, `theme_id`, `title`, `summary`, `keywords` |
| Record theme disposition | `triage_update_disposition` | `crateId`, `theme_id`, `theme_status`, `dispositions` |
| Read full crate record | `get_triage_crate` | `crateId` |
| Search crate themes | `triage_search_crates` | `keywords`, `match_mode?`, `status_filter?`, `include_exhausted?` |
| Crate digest (bootstrap/staleness) | `get_crate_digest` | No parameters for bootstrap defaults |

---

## MCP Cataloguing Workflow

### Standard Workflow (All Domain Operations)

1. **Declare intent** — State what will be changed and why (makes intent visible before any write)
2. **Read** — `get_catalogue_card(type, id)` to load the full card body and metadata when editing existing content
3. **Upgrade if needed** — If `requiresUpgrade: true` on the read response, run `upgrade_catalogue_card(type, id)` before editing. The write tools enforce this gate if skipped, but running it proactively avoids the interruption. This is the accepted lazy upgrade pattern — permanent architecture, not a transition measure.
4. **Edit** — Modify content in context
5. **Write** — `update_catalogue_card_body(type, id, body)` for full body replacement; `str_replace_catalogue_card(type, id, old_str, new_str)` for surgical edits; or create operations
6. **Verify** — Operator reviews repository diff (intent match + technical correctness)
7. **Execute Index Integrity Checklist** — Verify Topic Registry accuracy (see Governance Protocol)
8. **Commit** — After verification passes

**Critical:** Intent declaration (step 1) is mandatory. See Governance Protocol for Two-Eyes verification requirements.

### Commit Message Format

Curator must provide a commit message with this structure:

```
[Action] [Target] — [Brief description]

- [Detail 1]
- [Detail 2]
- [Detail 3]
```

Example:

```
Complete Next-Actions-004a curator comprehension test

- Mark comprehension test complete with PASS verdict
- Document protocol normative sufficiency findings  
- Add 4 protocol v1.1 enhancement tasks
```

---

## Search Operations (Advisory)

`search_catalogue` and `search_crate_content` are navigational tools. Results are advisory projections of the corpus — they help locate content but never define what exists. The Topic Registry remains the single source of structural truth (Decision-026a, Decision-033a).

**`search_catalogue`** — Full-text search across indexed catalogue cards.
- Parameters: `query` (required), `card_type?` (`drip`, `evaluation`, `decision`, `next-actions`), `topic_id?`, `top_k?` (default 20, max 100)
- Returns: ranked section-level results with snippets, card identifiers, and index statistics
- Use to: locate prior work on a topic, find relevant decisions before starting a DRIP, identify which card sections discuss a concept without loading full cards

**`search_crate_content`** — Full-text search across indexed crate objects.
- Parameters: `query` (required), `crateId?` (scope to specific crate), `top_k?` (default 20, max 50)
- Returns: ranked section-level results with snippets and crate/object identifiers
- Use to: locate specific content within crate objects during Discovery without loading entire files

**`rebuild_search_index`** — Administrative full index rebuild.
- Parameters: `scope?` (`all` | `catalogue` | `crates`)
- Use when: `is_stale: true` appears on search result entries, suggesting the index is behind current content

**Staleness:** `is_stale` is a per-result field on each search result entry, not a top-level response flag. When `is_stale: true` appears on a result entry, that specific card's indexed content may be behind its current state. The correct response is to reindex the affected cards individually — not to trigger a full `rebuild_search_index` unnecessarily. Staleness does not affect structural truth; the Topic Registry and card records are always ground truth regardless of index state.

**Advisory boundary:** Search results are navigational. They surface and suggest — they never confirm structural existence or authoritative status. If search and Topic Registry disagree, the Topic Registry is correct.

---

## Index Integrity Checklist Integration

**When the Index Integrity Checklist is required:**

The Index Integrity Checklist (defined in the Governance Protocol) MUST be executed after any MCP domain operation that modifies the Topic Registry.

**Operations requiring checklist:**
- `create_topic` — Creates new Topic section in active registry
- `register_catalogue_card_with_topic` — Adds card entry to Topic subsection
- `transition_catalogue_card_status` — Updates card status in registry
- `archive_topic` — Moves Topic from active to archive registry (transactional operation)

**Operations NOT requiring checklist:**
- `get_catalogue_card` — Read-only, no registry modification
- `update_catalogue_card_body` — Updates card body only, not registry
- `str_replace_catalogue_card` — Surgical body edit, not registry
- `upgrade_catalogue_card` — Migrates card schema, not registry
- ~~`set_catalogue_card`~~ *(Deprecated)* — Updates card only, not registry

**Checklist execution workflow:**

After MCP tool completes:

1. **Curator declares what changed** — "Created Topic 029" or "Added Evaluation-026b to Topic 026" or "Updated DRIP-028 status to Complete"

2. **Operator reviews repository diff** — Visual verification of registry changes

3. **Operator executes checklist** — Systematic verification (see Governance Protocol for complete checklist)

**Quick checklist summary:**
- [ ] Topic section exists in correct registry (active/archive)
- [ ] Card appears exactly once
- [ ] Card status in registry matches card status in card's structured response *(retrieve via `get_catalogue_card`)*
- [ ] No formatting corruption (headings, bullets intact)
- [ ] Repository diff shows only intended changes
- [ ] Archive transitions atomic (if applicable)

4. **Operator commits** — Only after checklist verification passes

**Failure response:** If checklist reveals issues, STOP. Curator and operator diagnose root cause and correct before commit.

---

## CIR Governance

MCP operations implement CIR standards from the Governance Protocol:
- Schema Fidelity (template compliance)
- Relational Fidelity (Topic Registry integrity via Index Integrity Checklist)
- Lifecycle Fidelity (status transitions)
- Transactional Fidelity (multi-card consistency)
- Behavioural Fidelity (SIP banking, drift detection)

**Verification:** Repository diff review + Index Integrity Checklist (Two-Eyes Principle) before commit.

---

## Mode Selection

Use MCP Cataloguing Instructions (Mode 1) when:
- MCP server is connected and tools are functional
- All standard cataloguing operations
- Creating and updating catalogue cards
- Status changes and metadata updates

Use Manual Cataloguing Instructions (Mode 3) when:
- MCP infrastructure is unavailable
- Operator explicitly prefers manual control
- High-risk changes requiring maximum oversight
- Learning repository structure

---

## Related Documents

- **Domain definitions:** Curator Protocol — what the museum is, what operations exist, session and SIP workflow
- **Governance:** Governance Protocol — CIR standards, Index Integrity Checklist, verification requirements
- **Fallback mode:** Manual Cataloguing Instructions — same operations achieved through human execution
- **Crate unpacking:** Crate Unpacking Instructions — full workflow for Discovery and Disposition phases