# Museum Catalogue Registry (Templates & Schema)

**Location:** `/docs/templates/templates-index.md`  
**Version:** 2.0 (Museum Language)  
**Aligned With:** Idea Museum Protocol v2.0  
**Purpose:** Single source of truth for Catalogue Card structures, Naming Taxonomy, and Governance Rules.

---

## 1. Catalogue Card Templates

| Type | Template File | Filename Pattern | Museum Purpose |
|:---|:---|:---|:---|
| **DRIP** | [`drip-template.md`](drip-template.md) | `drip-[topicID]-[topic-slug].md` | **Unpacking Ceremony.** Documents the arrival of an idea. |
| **Evaluation** | [`evaluation-template.md`](evaluation-template.md) | `evaluation-[topicID][suffix]-[topic-slug]-[type].md` | **Examination Record.** Captures structured evidence. |
| **Decision** | [`decision-template.md`](decision-template.md) | `decision-[topicID]-[topic-slug].md` | **Permanent Record.** Validated understanding. |
| **Next Actions** | [`next-actions-template.md`](next-actions-template.md) | `next-actions-[topicID][suffix]-[topic-slug].md` | **Exhibition Schedule.** Implementation tasks. |

---

## 2. Naming & Identity Taxonomy

### 2.1 Topic ID (Numeric)
* **Definition:** A unique 3-digit numeric "Accession Number" (e.g., `019`).

### 2.2 Alphabetical Suffix (The "Museum Room" Standard)
* **Definition:** A lowercase letter appended to the Topic ID (e.g., `019a`, `019b`).
* **Role:** Manages the one-to-many relationship between an Artifact and its Cards. 
* **Cognitive Scaffold:** Suffixes represent "rooms" or "phases" of examination. `a` is usually the primary/initial card; `b`, `c`, etc., are subsequent or parallel views.

### 2.3 Template Definition Rules

Each creation template contains:

1. YAML template metadata with `template_id`, `card_type`, and `template_version`.
2. A markdown body that may use only `{{card_id}}`, `{{topic_id}}`, and `{{title}}`.

The template YAML is not catalogue-card YAML and must not be copied into created card bodies.


---

## 3. Topic ID Assignment Process

**Assignment Authority:** IDs are assigned sequentially starting from `001`. Check these locations for the highest ID before incrementing:
1. `/docs/decisions/decisions-index.md`
2. `/docs/evaluations/evaluations-index.md`
3. `/docs/drips/drips-index.md`
4. `/docs/next-actions/next-actions-index.md`

**Grouping Rule:** Every card examining the same artifact MUST share the same Topic ID. 

**Sub-identifier Rule:** For multiple Evaluations or Next-Action cards under one topic, use **Alphabetical Suffixes** (`012a`, `012b`) rather than decimals. This distinguishes "Artifact Identity" from "Card Sequence".

---

## 4. Status Lifecycle Definitions

| Document Type | Valid Status Values |
|:---|:---|
| **Topic** | `[Pending]`, `[In Progress]`, `[Paused]`, `[Complete]`, `[Superseded]` |
| **DRIP** | `[Pending]`, `[In Progress]`, `[Complete]`, `[Superseded]` |
| **Evaluation** | `[Pending]`, `[In Progress]`, `[Complete]`, `[Superseded]` |
| **Decision** | `[Proposed]`, `[Partial]`, `[Accepted]`, `[Deprecated]`, `[Superseded]` |
| **Next Actions** | `[Pending]`, `[In Progress]`, `[Complete]` |

---

## 5. Relational Integrity (Wiring)

* **In DRIPs:** List all planned and completed Evaluations and Next Actions by full filename.
* **In Evaluations:** YAML must point back to the source DRIP and forward to any related Decision.
* **In Decisions:** Must list the evidence foundation (Evaluations) and implementation tracking (Next Actions).

---

## 6. Technical Requirements (YAML Schema)

**Required Fields:**
* `topic_id`: The 3-digit accession number (including alpha-suffix for multi-card sets).
* `status`: The bracketed lifecycle state.
* `operator`: The name of the human curator.
