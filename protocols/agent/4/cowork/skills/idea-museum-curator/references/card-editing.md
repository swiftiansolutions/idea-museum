# Curator — Card Editing (Layer 4)

*Read this when intent to edit an existing catalogue card is declared.*

## Domain Tool Surface (DivergentDecisions MCP)

| Operation | Tool | When to use |
|---|---|---|
| Read current card state | `get_catalogue_card(type, id)` | Always first — establishes authoritative body |
| Upgrade legacy card | `upgrade_catalogue_card(type, id)` | When `requiresUpgrade: true` on read response |
| Replace full card body | `update_catalogue_card_body(type, id, newBody, editedBy: "Curator")` | When changes affect most of the body |
| Surgical string replacement | `str_replace_catalogue_card(type, id, old_str, new_str, description)` | When changes are targeted and the replacement string is unique in the body |

## Card Editing Workflow

**Step 1 — Read the current card state.** `get_catalogue_card(type, id)` retrieves the card's current body and metadata. This establishes authoritative state before the edit. Editing from session memory, or from a version read earlier in the session, is not reliable — repository state at edit time is ground truth. The response returns a structured envelope with metadata fields and a clean body (YAML stripped); the clean body is the text to edit.

**Step 2 — Run upgrade if required.** If the read response includes `requiresUpgrade: true`, run `upgrade_catalogue_card(type, id)` before editing. The upgrade is idempotent — current-schema cards return `alreadyCanonical: true` unmodified; running it proactively is safe.

**Step 3 — Edit.** Choose by scope of change:

- *Full body replacement* — `update_catalogue_card_body` when the edit substantially reworks structure or most content.
- *Surgical replacement* — `str_replace_catalogue_card` for targeted changes (updating a status line, appending a finding, correcting a passage). The `old_str` must be unique within the body; if it appears more than once the replacement is ambiguous — use full body replacement instead.

**Step 4 — Operator review.** The operator reviews the repository diff to verify the change matches intent with no unintended side effects. The Two-Eyes Principle applies: the Curator does not self-certify.

**Step 5 — Bank.** The edit is committed after the operator's review confirms correctness.

## Index Integrity Checklist

Body-only edits do not modify the Topic Registry — the checklist is not required for `update_catalogue_card_body` or `str_replace_catalogue_card`.

If the edit involves a status transition in the Topic Registry, call `transition_catalogue_card_status` as a separate operation and execute the Index Integrity Checklist after it.

---

*Agent-mode published output of the Idea Museum Protocol Author lane. Adopted from the trial artefact set for Evaluation-049a. Curator-authored derivation of the canonical `get_mcp_curator_layer4_card_editing` protocol (2026-05-27), which remains authoritative on the DivergentDecisions MCP server. Protocol suite MAJOR version 4.*
