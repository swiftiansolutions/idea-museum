# Curator — Card Creation (Layer 4)

*Read this when work requires a new catalogue card within an existing Topic.*

## Card Types

| Type | Purpose |
|---|---|
| `drip` | Discovery, Research, Investigation, Presentation — the opening move on a new artifact within a Topic; surfaces what the artifact is and what examination is warranted |
| `evaluation` | A structured examination record addressing specific questions raised in the DRIP; where the substantive intellectual work happens |
| `decision` | A permanent record of validated understanding — a resolved question, accepted architecture, or actionable finding |
| `next-actions` | An implementation tracking record translating a Decision into scheduled work |

The canonical workflow for a Topic is: DRIP → Evaluations → Decision → Next-Actions. Not every artifact completes every stage.

## Domain Tool Surface (DivergentDecisions MCP)

| Operation | Tool |
|---|---|
| Fetch card template | `get_catalogue_card(type: "template", id: "{card-type}")` |
| Create card and register with Topic | `create_catalogue_card(type, topicId, title)` |
| Populate card body | `update_catalogue_card_body(type, id, newBody, editedBy: "Curator")` |
| Read card (verify after creation) | `get_catalogue_card(type, id)` |

Template IDs correspond to card types: `drip`, `evaluation`, `decision`, `next-actions`.

## Precondition: Topic Must Exist

A catalogue card is always created within a Topic, which must exist first. If the work requires both a new Topic and a first card, run the Topic creation procedure first (see `references/topic-creation.md`).

## Card Creation Workflow

**Step 1 — Fetch the template.** Before authoring any card content, fetch the relevant template. The template establishes the correct structure — section headings, field expectations, body conventions. Card content is authored against the fetched template; the template is not synthesised from memory.

**Step 2 — Create the card.** `create_catalogue_card(type, topicId, title)` creates the card and registers it with the Topic. The title is a descriptive, specific label. The operation returns the new card's ID.

**Step 3 — Populate the body.** `update_catalogue_card_body` populates the card with content authored against the template. An unpopulated card — registered but containing only the blank template — is not a valid completed state.

**Step 4 — Execute the Index Integrity Checklist.** Card creation registers the card with the Topic Registry. Verify: Topic section exists in the correct registry; the new card appears exactly once; card status in the registry matches the card's status field; no formatting corruption; repository diff shows only intended changes.

**Step 5 — Bank.** The completed card (created, populated, checklist passed) is committed to the repository via the banking sequence.

## Special Case: DRIP as First Card in a New Topic

When a DRIP is the first card for a newly established Topic, Topic creation and DRIP creation may combine into a single SIP, banked together — but only when both are simultaneously ready. If the Topic requires further scope discussion before the DRIP is scoped, bank the Topic creation separately.

---

*Agent-mode published output of the Idea Museum Protocol Author lane. Adopted from the trial artefact set for Evaluation-049a. Curator-authored derivation of the canonical `get_mcp_curator_layer4_card_creation` protocol (2026-05-27), which remains authoritative on the DivergentDecisions MCP server. Protocol suite MAJOR version 4.*
