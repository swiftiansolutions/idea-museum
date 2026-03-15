---
title: "Next Actions: [Topic Title]"
status: "[Pending | Open | In Progress | Complete]"
operator: "[Name]"
topic_id: "###"
created: "YYYY-MM-DD"
completed: null
---

# Next Actions-[TopicID]: [Topic Title]

**Status:** [Pending | In Progress | Complete]  
**Operator:** [Name]  
**Created:** YYYY-MM-DD  
**Completed:** (not yet complete)  
**Topic ID:** ###

---

## The Exhibition Schedule

This catalogue card tracks **how we display the validated understanding** (from Decision or DRIP) in the real world. Exhibition means making the invisible visible - taking what we learned and making it actionable, shareable, and operational.

**Purpose:** Track implementation tasks that materialize understanding into reality.

---

## What We're Exhibiting

**The understanding being displayed:**

[One-sentence summary of what Decision or DRIP validated that we're now implementing]

**Source:**
- **Decision:** `decision-[topicID]-[topic-slug].md` - [Brief reference to validated understanding]
- **DRIP:** `drip-[topicID]-[topic-slug].md` - [If actions come from DRIP exploration]

**Why this exhibition matters:**

[1-2 sentences: Why does implementing this understanding matter? What changes when it's operational?]

---

## Exhibition Tasks

**What needs to happen to make this understanding visible and actionable.**

Use simple checkboxes to track progress. Group tasks if helpful, or keep flat list if simpler.

---

### [Task Group 1] *(optional grouping)*

- [ ] **Task:** [What needs to be done]
  - **Why:** [Why this task matters]
  - **Who:** [Person or team responsible]
  - **When:** [Target timeframe]

- [ ] **Task:** [What needs to be done]
  - **Why:** [Why this task matters]
  - **Who:** [Person or team responsible]
  - **When:** [Target timeframe]

---

### [Task Group 2] *(optional grouping)*

- [ ] **Task:** [What needs to be done]
  - **Why:** [Why this task matters]
  - **Who:** [Person or team responsible]
  - **When:** [Target timeframe]

---

### Flat Task List *(alternative to grouping)*

If grouping doesn't help, use a simple flat list:

- [ ] Task 1
- [ ] Task 2
- [ ] Task 3
- [ ] Task 4
- [ ] Task 5

**Note:** Use whichever structure serves clarity. The goal is tracking, not perfection.

---

## Implementation Notes

**Context needed to execute tasks:**

**Dependencies:**
- What needs to happen first?
- What's blocking progress?
- What decisions are still needed?

**Sequencing:**
- Which tasks must happen in order?
- Which can happen in parallel?

**Resources needed:**
- Tools, access, materials
- People or expertise required
- Budget or time allocation

**Open questions:**
- What's uncertain?
- What needs clarification?
- What might change the plan?

---

## Exhibition Status

**Current state of implementation:**

**Progress summary:**
[Brief description of what's done, what's in progress, what's remaining]

**Blockers:**
- [Any obstacles preventing progress]

**Recent updates:**
- **YYYY-MM-DD:** [What changed or progressed]
- **YYYY-MM-DD:** [What changed or progressed]

---

## Exhibition Complete

**Date completed:** (not yet complete)

**Outcome achieved:**

[When all tasks complete, document what was accomplished. What's now visible/operational that wasn't before?]

**Evidence of exhibition:**
- [How do we know this understanding is now displayed/operational?]
- [What changed in the real world?]
- [What artifacts exist showing this is now live?]

**Lessons learned:**

[What did we learn during implementation? What would we do differently?]

---

## Template Guidance (Remove this section when using template)

### What Is a Next-Actions Document?

**Next-Actions tracks how validated understanding becomes operational reality.**

After examining an artifact (DRIP) and documenting validated understanding (Decision), Next-Actions tracks the implementation work that makes that understanding visible and actionable.

**Museum framing:** This is the **exhibition schedule** - how we display the artifact understanding so others can see it, use it, and benefit from it.

---

### When to Create Next-Actions

**Create Next-Actions when:**
- Decision has 2+ implementation tasks that won't be done immediately
- DRIP spawns tasks distinct from examination work
- Multi-session work needs tracking across context boundaries
- Understanding requires operational changes to become real

**Don't create Next-Actions for:**
- Single simple task (just do it in one SIP, no tracking needed)
- Tasks that are part of ongoing DRIP examination (keep in DRIP until understanding validated)
- Trivial housekeeping (don't over-document)
- Work that happens immediately (if it's done, it doesn't need tracking)

---

### How to Use This Template

**Step 1: State what's being exhibited**
What understanding are you implementing? Reference the source Decision or DRIP.

**Step 2: List exhibition tasks**
What needs to happen? Use checkboxes for clear progress tracking.

**Step 3: Document implementation context**
Dependencies, sequencing, resources, open questions - whatever helps execution.

**Step 4: Update as work progresses**
Check off completed tasks, update status, note blockers and updates.

**Step 5: Document completion**
When done, capture outcome achieved and lessons learned.

---

### Status Lifecycle

**Status values and their meanings:**

- **[Pending]** - Tasks identified, not yet ready to start (dependencies, resources, or decisions needed first)
- **[Open]** - Tasks ready to start, no work begun yet
- **[In Progress]** - At least one task actively being worked on
- **[Complete]** - All tasks finished, understanding now operational

**Status transitions:**
- Create document → `[Pending]` (if not ready) or `[Open]` (if ready)
- Begin first task → `[In Progress]`
- Finish all tasks → `[Complete]`

**Note:** [Pending] is useful when you want to capture implementation plan before you're ready to execute (resource constraints, dependencies, or strategic timing).

---

### Universal Design Examples

**This template works for implementation across ANY domain:**

**IT/Technology:**
- Deploy new architecture
- Migrate to new system
- Roll out new tooling
- Update documentation

**Education:**
- Implement new curriculum
- Roll out teaching method
- Train educators
- Update materials

**Finance:**
- Execute investment strategy
- Implement budgeting approach
- Deploy new financial process
- Update portfolio

**Health:**
- Implement treatment protocol
- Roll out wellness program
- Train practitioners
- Update procedures

**Career:**
- Execute development plan
- Implement transition strategy
- Build new skills
- Update resume/portfolio

**Business:**
- Launch product strategy
- Implement process change
- Roll out market approach
- Update operations

**Personal:**
- Implement habit system
- Execute life change
- Apply new approach
- Update routines

---

### Accessibility Guidance

**For neurodivergent operators:**

**Simple structure:** Checkbox lists provide clear progress tracking

**Concrete tasks:** Each checkbox is one specific, completable action

**Why context:** Each task can include "why" to maintain motivation and understanding

**Progress visibility:** Status and checkboxes show what's done, what's not

**Flexible grouping:** Group tasks if it helps, use flat list if grouping is overhead

**Keep it simple:** This is task tracking, not philosophy - clarity over completeness

---

### Technical Requirements (CIP/CIR Compliance)

**YAML Frontmatter (Required):**
- `title`: Next Actions title using Topic Title format
- `status`: Lifecycle status with brackets `[Pending | Open | In Progress | Complete]`
- `operator`: Person managing implementation
- `topic_id`: Topic number (### format)
- `created`: Date implementation plan created (YYYY-MM-DD)
- `completed`: Date implementation finished (null until complete, then YYYY-MM-DD)

**Filename Convention:**
- Pattern: `next-actions-[topicID]-[topic-slug].md`
- Example: `next-actions-019-museum-language-rollout.md`

**Document Title Pattern:**
- Format: `Next Actions-[TopicID]: [Topic Title]`
- Example: `Next Actions-019: Museum Language Rollout`

**Index Entry Required:**
When Next-Actions is created, add entry to `/docs/next-actions/next-actions-index.md` with status bracket for visibility during bootstrap.

---

**Template Version:** 2.0 (Museum Language)  
**Aligned With:** Idea Museum Protocol v2.0, Museum Conceptual Model v2.0  
**Breaking Change:** Added exhibition framing and [Pending] status for v2.0 alignment
