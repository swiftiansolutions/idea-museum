# Curator — Topic Creation (Layer 4)

*Read this when work requires a new Topic in the museum's Topic Registry.*

## What a Topic Is

A Topic is a named area of investigation — the navigational structure of the repository. Topics group related catalogue cards and track each card's lifecycle. All catalogue cards belong to a Topic. A Topic without cards is valid only transiently — Topic creation is typically the prelude to its first card.

## Domain Tool Surface (DivergentDecisions MCP)

| Operation | Tool |
|---|---|
| Create new Topic | `create_topic(title, summary)` |
| Read Topic after creation | `get_topic(topicId)` |
| Register a card with an existing Topic | `register_catalogue_card_with_topic(topicId, cardType, title)` |

## Topic Naming

**Title:** concise, descriptive, names the subject without prescribing the outcome (prior practice: "Tangent Storage & Unpacking Mechanism", "Protocol Decomposition and Lazy-Loaded Staff Bootstrap Architecture"). The title is a permanent registry identifier — renaming after work accumulates is significant. Discuss with the operator before creation.

**Summary:** initial description of the area — what the work explores, what prompted it, expected questions. It is the Topic's registry entry point and the first thing a future Curator sees in the topic digest. Editable after creation; evolves with the work.

## Workflow

**Step 1 — Confirm title and summary with the operator.** Creation adds a permanent registry entry.

**Step 2 — Create.** `create_topic(title, summary)` inserts the Topic into the active registry and assigns a numeric Topic ID — the Curator does not choose the ID.

**Step 3 — Index Integrity Checklist.** Verify: the new Topic section appears in the correct registry, exactly once, no formatting corruption, diff shows only the new entry.

**Step 4 — Bank.** The Topic ID is then available for card creation.

## After Creation

The Topic is the container; the first card (typically a DRIP) is the next operation. Combine Topic + first-card creation into one SIP only when both are simultaneously ready; bank separately if the Topic's scope needs further discussion first.

---

*Agent-mode published output of the Idea Museum Protocol Author lane. Adopted from the trial artefact set for Evaluation-049a. Curator-authored derivation of the canonical `get_mcp_curator_layer4_topic_creation` protocol (2026-05-27), which remains authoritative on the DivergentDecisions MCP server. Protocol suite MAJOR version 4.*
