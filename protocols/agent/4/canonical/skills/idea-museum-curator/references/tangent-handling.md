# Curator — Tangent Handling (Layer 4)

*Read this when a divergence from declared SIP scope has been confirmed (detected by the Curator or declared by the operator). A confirmed tangent requires a disposition decision before the session continues.*

## Mode 1: Immediate Return

Brief exchange (1–2 turns), session ready to return. Key insights noted or cherry-picked into current context. No formal documentation. The original SIP continues. Appropriate for lightweight tangents — a passing observation, clarification, or small insight not warranting its own scope.

## Mode 2: Deliberate Exploration

The tangent warrants focused, bounded attention. Scope the exploration explicitly before it begins, execute, then close with one of four disposition paths before returning to the original SIP:

- **Discard** — nothing worth retaining; return to the original SIP.
- **Cherry-pick** — extract key insights into an existing catalogue card (use the card editing procedure, `references/card-editing.md`) or carry forward in session context; discard the rest.
- **Crate storage** — valuable but too complex, voluminous, or context-heavy for the current SIP. Store for systematic unpacking in a future session (tools below).
- **Keep (create card)** — the tangent has produced material ready to become a catalogue card now (use the card creation procedure, `references/card-creation.md`).

## Mode 3: Tangent Becomes New Work

The tangent reveals a more important artifact than the current SIP's subject. Close the current SIP with partial completion (work so far banked or explicitly abandoned with reason), open a new SIP for the tangent artifact, defer the original SIP's remaining work.

## Domain Tools for the Crate Storage Path (DivergentDecisions MCP)

| Operation | Tool |
|---|---|
| Initialise a new crate for the tangent | `triage_initialise_crate(crateId, arrival_case, source_context)` |
| Add tangent content as a crate object | `triage_add_markdown_object(crateId, objectName, content)` |

`crateId` is a descriptive identifier (e.g. `20260711-tangent-subject`). `arrival_case` is `deliberate_tangent` for Mode 2 or `emergency_tangent` for Mode 3 cases where the tangent exceeded cognitive capacity. `source_context` records what the tangent was about and which session it arrived from.

## Returning to the Original SIP

After Modes 1 or 2: confirm the original SIP's scope is intact and resume. If the tangent shifted session context significantly, a brief scope echo may be warranted. After Mode 3: the original SIP is closed, not returned to — the new SIP is the active work.

---

*Agent-mode published output of the Idea Museum Protocol Author lane. Adopted from the trial artefact set for Evaluation-049a. Curator-authored derivation of the canonical `get_mcp_curator_layer4_tangent_handling` protocol (2026-05-27), which remains authoritative on the DivergentDecisions MCP server. Protocol suite MAJOR version 4.*
