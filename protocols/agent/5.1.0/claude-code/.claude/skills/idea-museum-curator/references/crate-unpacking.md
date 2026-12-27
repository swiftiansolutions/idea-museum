# Curator — Crate Unpacking (Layer 4)

*Read this when the operator declares crate unpacking, or a stale crate is actioned from the walkthrough digest.*

Crate unpacking transforms unstructured tangent material into dispositioned museum artefacts, in three sequential phases. Each phase completion is a distinct banking event — bank Cataloging before Discovery begins, and Discovery before Disposition begins.

| Phase | Entry State | Exit State | Cognitive Cost |
|---|---|---|---|
| 1. Cataloging | Unopened | Cataloged | Zero — object listing only |
| 2. Discovery | Cataloged | Discovery | Token-expensive — content read and theme characterization |
| 3. Disposition | Discovery | Exhausted (or Deferred) | Highest — full examination and integration |

## Domain Tool Surface (Museum MCP Connection)

| Operation | Tool | Phase |
|---|---|---|
| Initialise new crate | `triage_initialise_crate(crateId, arrival_case, source_context)` | Pre-Cataloging |
| Add content object to crate | `triage_add_markdown_object(crateId, objectName, content)` | Pre-Cataloging |
| Enumerate objects | `triage_catalogue_crate(crateId)` | Cataloging |
| Load current crate record | `get_triage_crate(crateId)` | Any |
| Search crate content before full read | `search_crate_content(query, crateId)` | Discovery |
| Search crate themes by keyword | `triage_search_crates(keywords)` | Any |
| Create theme within object | `triage_create_theme(crateId, object_id, theme_id, title, summary, keywords, ai_used)` | Discovery |
| Record disposition decision | `triage_update_disposition(crateId, theme_id, theme_status, dispositions)` | Disposition |
| Fetch DRIP template for spawn | `get_catalogue_card(type: "template", id: "drip")` | Disposition |
| Search Topics for Museum Mapping | `search_catalogue(query, card_type: "drip")` | Disposition |
| Retrieve crate digest (staleness) | `get_crate_digest()` | Walkthrough |

`triage_update_disposition` accepts `dispositions` as a JSON array; each object carries `date`, `action` (`cherry_picked`, `spawned_drip`, `discarded`, `deferred`), `target` (card IDs for cherry_picked/spawned_drip), `justification`, and `review_date` (required for deferred).

`objectName` ends in `.md`, and objects can be added only before Discovery. `triage_search_crates` takes `keywords` as a JSON array, such as `["tcp", "architecture"]`. `triage_create_theme` takes them as a JSON object of word counts.

No museum tool marks an object unreadable or a crate abandoned. Take either case to the operator.

## Lifecycle

**Unopened** → **Cataloged** → **Discovery** → **Exhausted**. Deferred status arises when all remaining themes carry a review date; Deferred crates return to Discovery when a review date is reached and the operator resumes work. Before beginning any phase, load the current crate record — session memory is not a substitute for repository state.

## Phase 1: Cataloging

Enumerate content items as numbered objects **without reading content** — zero-token inventory. A new crate requires `triage_initialise_crate` first; imported objects are added via `triage_add_markdown_object` before cataloging. `triage_catalogue_crate` enumerates items, records filenames/sizes, leaves all theme collections empty, and advances status to Cataloged. The operator then has scope visibility before committing to the token-expensive Discovery phase. Bank before Discovery.

## Phase 2: Discovery

Create themes within objects — characterizing semantic units — **without disposition decisions**. Load the crate record first. Before full reads, use `search_crate_content` to surface relevant sections and avoid exhausting context on large crates. If an object cannot be read, tell the operator, who can summarise it or decide to discard it. For each other object, read content and record a theme via `triage_create_theme`: title (5–10 words), summary (1–2 sentences), keyword frequency map. Default is one theme per object; decompose into multiple themes only when distinct semantic units would receive different dispositions. After all objects are themed, review keyword maps across the set to spot related themes likely to disposition toward the same Topic. Bank before Disposition.

## Phase 3: Disposition

Examine each theme against the existing museum structure and record a decision. Load the crate record; work sequentially or batch related themes. Per theme: read the characterization; assess whether it warrants full examination or is an obvious discard; for candidates, `search_catalogue` for candidate Topics and load promising cards for comparison; record the disposition and advance the theme to Complete (or Deferred).

**Completeness invariant:** before a crate reaches Exhausted, every theme shows Complete or Deferred.

## Disposition Vocabulary (recorded at theme level)

- **cherry_picked** — content integrated into an existing catalogue card. *Ordering invariant:* read the target card and update it BEFORE recording the disposition; both in the same SIP. Recording first, intending to update later, is a CIR violation.
- **spawned_drip** — new Topic and DRIP created from the theme. *Ordering invariant:* fetch the DRIP template first (never synthesise from memory), populate the DRIP (discovery lineage, what is known, open questions), and only then record the disposition — an empty DRIP shell with a recorded disposition is a CIR violation. Same SIP.
- **discarded** — not valuable enough to preserve; justification required.
- **deferred** — examined but not decidable yet; review date required.

## Governance and Staleness

The crate digest surfaces: Unopened crates 30+ days (begin Discovery or explicitly abandon); Discovery crates 90+ days (begin Disposition, discard remaining themes, or abandon); Deferred themes past review date (re-examine, extend, or abandon). Abandonment is the operator's decision. Present the crate and the reason, and ask how it should be recorded. An abandoned crate is preserved as audit trail and drops out of staleness checks. Abandonment is reversible.

These instructions cover standard unpacking. If a crate falls outside them, such as one too large for a single session or shared between several AI staff, describe the difficulty and agree an approach with the operator.

---

*Idea Museum protocol, MAJOR version 5. Published by the Protocol Author. The installed set governs.*
