# Crate Unpacking Protocol

**Version:** 2.2  
**Status:** Active  
**Purpose:** Operational guidance for unpacking tangent crates through systematic Discovery and Disposition phases  
**Authority:** Decision-004a (Tangent Storage & Unpacking Mechanism)  
**Schema:** tangent.schema.v2.0.json (Object → Theme governance model)

---

## What This Protocol Governs

This protocol defines how the Curator systematically unpacks tangent crates - transforming unstructured material stored during Cases 0-4 into dispositioned outcomes (integrated into museum, spawned as new Topics, or explicitly discarded).

**When to load this protocol:**
- Operator declares "let's unpack a crate"
- Crate folder exists in `/tangents/` requiring triage
- Discovery or Disposition phase work scheduled

**What this protocol provides:**
- Step-by-step Discovery phase workflow (object enumeration → theme creation)
- Step-by-step Disposition phase workflow (Museum Mapping → integration/spawn/discard)
- TRIAGE.json schema reference (v2.0 Object → Theme model)
- Arrival case recognition (when crate creation appropriate)
- Governance thresholds (staleness detection, housekeeping)
- Common pitfalls and recovery patterns

---

## Conceptual Foundation

### The Museum Basement Metaphor

Crates are **temporary storage in the museum basement** - valuable material that arrived outside current examination scope but deserves preservation. Unlike catalogue cards (permanent exhibits), crates are holding areas requiring systematic unpacking to determine final disposition.

**Critical distinction:**
- **Catalogue cards** (DRIP/Evaluation/Decision/Next-Actions) = permanent museum exhibits, structured and indexed
- **Crates** = temporary basement storage, unstructured and awaiting triage

The unpacking ceremony transforms basement storage into gallery exhibits (or explicit discard if material proves not valuable).

---

### Why Crates Exist: Four Arrival Cases

Material arrives in crates through four distinct patterns:

**Case 0: Expedition** - Operating outside museum framework entirely  
**Case 2: Deliberate Tangent** - Controlled exploration during museum work  
**Case 3: Emergency Tangent** - Protective storage during cognitive overload  
**Case 4: Accidental Drift** - Recovery from unconscious scope departure

See **Section 4: Arrival Cases & Triggers** for detailed recognition criteria.

---

### Three-Phase Unpacking Workflow

**Phase 1: Cataloging** (Enumerate objects without reading content)
- Object enumeration: List files in crate (1, 2, 3...)
- Record filename and optional file_size_bytes
- Leave themes array EMPTY
- Result: TRIAGE.json with objects listed, no themes yet
- Status advancement: Unopened → Cataloged

**Phase 2: Discovery** (Create themes without full examination)
- Theme creation: For each object, identify semantic units
- Characterization: Generate title/summary/keywords per theme
- Result: All objects have at least one theme
- Status advancement: Cataloged → Discovery

**Phase 3: Disposition** (Systematic examination and integration)
- Museum Mapping: Compare themes against existing Topics
- Disposition decisions: Integrate, spawn, discard, or defer (at theme level)
- Result: All themes reach Complete status, museum updated
- Status advancement: Discovery → Exhausted

**Critical principle:** Cataloging is zero-token (file listing only). Discovery creates cheap inventory (characterization). Disposition pays full cost only for themes worth examining.

---

### Object → Theme Governance Model (v2.0)

**Three-level hierarchy:**
```
Crate (folder)
└── Objects (files) - 1, 2, 3...
    └── Themes (semantic units) - 1.1, 1.2, 2.1...
```

**Key principles:**
- **Objects** = physical files requiring iteration
- **Themes** = semantic units requiring disposition
- **ALL dispositions happen at theme level** (no object-level dispositions)
- **Simple objects:** Single theme (1.1 = entire file)
- **Complex objects:** Multiple themes (2.1, 2.2, 2.3 = decomposed content)

**Governance invariant:** Every theme must be dispositioned. Coverage matters (all themes examined), not forensic precision (exact byte extraction).

---

## Section 1: TRIAGE.json Schema Reference (v2.0)

### File Location & Structure

**Schema location:** `/tangents/tangent.schema.v2.0.json`  
**TRIAGE.json location:** `/tangents/YYYYMMDD-slug/{foldername}.triage.json`

**Top-level structure:**
```json
{
  "crate_metadata": { ... },
  "triage_status": { "status": "Unopened|Cataloged|Discovery|Exhausted|Deferred" },
  "objects": [ ... ]
}
```

---

### Crate Metadata

**Required fields:**
```json
"crate_metadata": {
  "crate_created": "2026-01-15",           // ISO 8601 date
  "folder_name": "20260115-mcp-exploration",
  "source_context": "Emergency tangent during Topic 022 - MCP architecture insights",
  "arrival_case": "emergency_tangent",      // expedition | deliberate_tangent | emergency_tangent | accidental_tangent
  "discovery_session": {                    // Optional, added during Discovery
    "date": "2026-01-20",
    "ai_used": "ChatGPT o1"
  },
  "review_date": "2026-03-15"              // Earliest review_date from deferred themes
}
```

**Folder naming:** `YYYYMMDD-descriptive-slug` (temporal binding, chronological sorting, avoids Topic ID collision)

---

### Triage Status Lifecycle

**Status enum:**
- **Unopened** - Crate created, no discovery attempted
- **Cataloged** - Objects enumerated (files listed)
- **Discovery** - Themes characterized (semantic units identified)
- **Exhausted** - All themes dispositioned
- **Deferred** - All remaining themes awaiting review dates

**Status transitions:**
```
Unopened → Cataloged  (object enumeration)
Cataloged → Discovery (theme characterization)
Discovery → Exhausted (all themes Complete)
Discovery → Deferred  (all themes deferred with review dates)
Deferred → Discovery  (review date reached, work resumes)
```

**Deferred → Discovery enforcement:** During bootstrap housekeeping (museum opening), Curator must surface crates in Deferred state whose crate_metadata.review_date has passed and request operator decision: resume Discovery (transition back to Discovery status), extend deferral (update review_date), or abandon crate. This prevents Deferred crates from indefinite stagnation.

---

### Object Structure

**Object array entry:**
```json
{
  "object_id": "1",                        // 1, 2, 3... (matches parent file)
  "filename": "conversation-20260115.md",
  "file_size_bytes": 41532,                // Optional (from OS properties)
  "status": "Complete",                    // Pending | In Progress | Complete | Unreadable | Deferred
  "themes": [ ... ]                        // Nested semantic units
}
```

**Object ID pattern:** `^[0-9]+$` (clean numeric: 1, 2, 3)

**Object status meanings:**
- **Pending** - Not yet examined
- **In Progress** - Theme creation started
- **Complete** - All themes dispositioned
- **Unreadable** - File format cannot be processed
- **Deferred** - All themes deferred

---

### Theme Structure

**Theme array entry (nested within object):**
```json
{
  "theme_id": "1.1",                       // 1.1, 2.1, 1.1.1 (hierarchical dotted notation)
  "characterization": {
    "title": "MCP Architecture Insights",
    "summary": "Design patterns for MCP tool implementation, focus on deterministic operations",
    "keywords": {
      "MCP": 15,
      "architecture": 8,
      "deterministic": 6
    }
  },
  "status": "Complete",                    // Pending | In Progress | Complete | Deferred
  "dispositions": [ ... ]                  // Array of disposition actions
}
```

**Theme ID pattern:** `^[0-9]+\.[0-9]+(\.[0-9]+)*$`
- First number matches parent object_id
- Subsequent numbers identify themes/sub-themes
- Unlimited depth: 1.1, 1.2, 1.1.1, 1.1.2

**Theme status meanings:**
- **Pending** - Not yet examined for disposition
- **In Progress** - Examination started
- **Complete** - Fully dispositioned
- **Deferred** - Awaiting review date

---

### Disposition Actions (Theme-Level Only)

**ALL dispositions happen at theme level.** For whole-file disposition, create single theme (1.1 = entire object 1).

**Disposition structure:**
```json
{
  "date": "2026-01-20",
  "action": "cherry_picked",               // cherry_picked | discarded | spawned_drip | deferred
  "target": ["evaluation-022a"],           // Optional (not needed for discard/deferred)
  "justification": "MCP architecture patterns integrated into Eval-022a",
  "review_date": "2026-05-01"              // Required for deferred actions
}
```

**Action vocabulary:**

**cherry_picked** - Integrated into existing catalogue card
- Extract insights from theme
- Add to DRIP/Evaluation/Decision/Next-Actions
- Target field lists recipient cards

**spawned_drip** - Created new Topic
- Theme reveals distinct artifact requiring investigation
- New DRIP created via normal museum process
- Target field references new DRIP

**discarded** - Explicitly not valuable
- Material explored but deemed not worth preserving
- Justification explains why
- Prevents "zombie themes" (forgotten but not dispositioned)

**deferred** - Not ready to disposition
- Theme examined but decision cannot be made yet
- Requires review_date for tracking
- Crate transitions to Deferred when all themes deferred

---

### Validation Rules

**Schema enforcement (JSON Schema draft 2020-12):**
- `additionalProperties: false` - No unrecognized fields
- `enum` constraints - Controlled vocabularies
- `pattern` matching - ID format validation
- `minLength: 1` - No empty strings
- `format: "date"` - ISO 8601 validation

**Common validation errors:**

❌ **Invalid object ID:** `"object_id": "O1"` (must be numeric: `"1"`)  
❌ **Invalid theme ID:** `"theme_id": "T1.1"` (must be dotted: `"1.1"`)  
❌ **Wrong array name:** `"chunks"` (v2.0 uses `"objects"`)  
❌ **Missing required fields:** Disposition without date/action/justification

---

## Section 2: Cataloging Phase Workflow

### Phase 1 Overview

**Purpose:** Enumerate objects (files) without reading content - zero-token inventory

**Input:** Crate folder with files, status Unopened  
**Output:** TRIAGE.json with objects listed (empty themes arrays), status Cataloged  
**Cognitive cost:** Zero tokens - file listing only, no content examination

**Key distinction:** Cataloging creates object inventory (physical files) without examining content. Discovery (Phase 2) will create themes within these objects.

**SIP Requirement:** Cataloging is SIP-scoped work. TRIAGE.json creation (Unopened → Cataloged) must be banked before proceeding to Discovery phase. This ensures zero-token enumeration work is preserved and CIR-verified before token-expensive theme creation begins.

---

### Step 1: Object Enumeration

**Goal:** List files and record metadata without loading content

**Workflow:**

1. **Enumerate crate objects:**
  `triage_catalogue_crate(crateId="20260115-mcp-exploration")`
  The tool enumerates all files as numbered objects (object_id: "1", "2", "3"...), records filenames and sizes, leaves themes arrays empty, and advances crate status to Cataloged. No manual TRIAGE.json editing required.

2. **Verify enumeration result:** Confirm object count and filenames match expected crate contents. The tool response lists all discovered objects.

3. **Update crate status:** Unopened → **Cataloged** (handled by tool)

**Example TRIAGE.json after Cataloging Phase:**
```json
{
  "crate_metadata": {
    "crate_created": "2026-01-15",
    "folder_name": "20260115-mcp-exploration",
    "source_context": "",
    "arrival_case": "unknown"
  },
  "triage_status": { "status": "Cataloged" },
  "objects": [
    {
      "object_id": "1",
      "filename": "conversation-20260115.md",
      "file_size_bytes": 41532,
      "status": "Pending",
      "themes": []
    },
    {
      "object_id": "2",
      "filename": "notes-mcp-architecture.md",
      "file_size_bytes": 12458,
      "status": "Pending",
      "themes": []
    }
  ]
}
```

**Zero-token principle:** No files loaded, no content read. Operator can see total scope (2 files, 54KB total) before committing to Discovery phase.

---

### Cataloging Phase Completion

**Completion criteria:**
- ✅ All files enumerated as objects
- ✅ Object IDs sequential (1, 2, 3...)
- ✅ Filenames recorded
- ✅ File sizes recorded (optional)
- ✅ All themes arrays EMPTY
- ✅ All object status: Pending
- ✅ TRIAGE.json status: Cataloged

**Ready for Phase 2 - Discovery workflow (theme creation).**

---

## Section 3: Discovery Phase Workflow

### Phase 2 Overview

**Purpose:** Create themes within objects and characterize them

**Input:** TRIAGE.json with objects listed (empty themes arrays), status Cataloged. Load current crate state via `get_triage_crate(crateId)` before beginning work - this provides the authoritative TRIAGE record and confirms object inventory without requiring the operator to describe it.  
**Output:** TRIAGE.json with characterized themes, status Discovery  
**Cognitive cost:** Token-expensive (must read files and generate summaries)

**Team composition:**
- **Discovery AI** - Holds full text, generates characterizations
- **Curator** - Orchestrates workflow, creates theme entries
- **Operator** - Validates characterizations, makes theme decisions

**Key distinction:** Discovery creates theme inventory (semantic units) through content examination. Disposition (Phase 3) will decide what to do with each theme.

---

### Step 1: File Type Assessment

**Goal:** Identify which objects are readable before attempting theme creation

**Workflow:**

1. **For each object, determine file format:**
   - Text files (.md, .txt, .json): Readable
   - Binary formats (.pdf, .docx): May require extraction tools
   - Specialized formats: May need specific tools

2. **Test readability:**
   - Discovery AI attempts to load file
   - Success → Proceed to theme creation
   - Failure → Mark object Unreadable

3. **Handle unreadable objects:**

**Option A: Find extraction tool** (PDF converter, etc.) and retry  
**Option B: Manual summarization** (operator reads, provides summary, creates theme manually)  
**Option C: Explicit discard** (mark object Complete with single theme containing discard disposition)

**Example unreadable object:**
```json
{
  "object_id": "3",
  "filename": "Q4-report.pdf",
  "file_size_bytes": 250000,
  "status": "Unreadable",
  "themes": []
}
```

---

### Step 1a: Search Before Reading - Targeted Object Retrieval

**Goal:** Use search to identify relevant sections within objects before committing a full object read to context

**When to use:** Before loading any object file in full, consider whether `search_crate_content` can surface the relevant sections first. This is particularly valuable for large crates (many objects, high density) where loading all objects would exhaust the context window before Disposition is reached.

**Workflow:**

1. **Search the crate for relevant content:**
  ```
  search_crate_content(query="<keyword>", crateId="<slug>")
  ```
  Always scope with `crateId` to prevent cross-crate noise.

2. **Review snippets:** Results show which objects and sections contain the queried content, with section-level excerpts.

3. **Decide read depth:**
  - Snippets sufficient for theme characterization -> create theme entry without full object read
  - Snippets indicate relevance but more context needed -> load targeted section or full object

4. **Advisory boundary:** Search results indicate where content appears - TRIAGE.json remains the authority for crate structure and disposition state. If search returns no results for a known object, the index may be stale; run `rebuild_search_index scope=crates` and retry before concluding the object contains no relevant content.

**Benefit:** A curator entering Discovery with a large crate can use search to prioritise which objects to read fully, deferring or discarding objects with no relevant content without incurring the full context cost of reading them.

**Note:** This step is advisory and optional - it does not replace reading objects, it reduces unnecessary reads. For small crates (2-3 objects, low density) the overhead of a search query may not be worth it; proceed directly to Step 2.

---

### Step 2: Theme Creation Pattern Analysis

**Goal:** Identify which files are readable

**Workflow:**

1. **Determine file format:** Text (.md, .txt, .json) vs Binary (.pdf, .docx)

2. **Test readability:**
   - Discovery AI attempts to load file
   - Success → Proceed to theme creation
   - Failure → Mark Unreadable

3. **Handle unreadable files:**

**Option A: Find extraction tool** (PDF converter, etc.)  
**Option B: Manual summarization** (operator reads, provides summary)  
**Option C: Explicit discard** (mark Complete with discard disposition)

---

### Step 3: Theme Creation Pattern Analysis

### Step 2: Theme Creation Pattern Analysis

**Goal:** Decide whether to treat object as single theme or decompose into multiple themes

**Decision factors:**

**Single-theme objects (whole-file disposition):**
- Small files (< 10KB)
- Single conversation or cohesive content
- Clear whole-file discard or integrate decision

**Multi-theme objects (decomposition needed):**
- Large files (> 40KB)
- Multiple distinct sections or topics
- Would exceed context window
- "Paper in pot" complexity (themes within themes)

**Decomposition rule:** Start with single theme assumption (1.1 = entire file). Create sub-themes (1.1.1, 1.1.2) or multiple themes (1.1, 1.2, 1.3) ONLY when necessary to enable distinct disposition decisions. Do not decompose for aesthetic organization—decompose only when themes would receive different dispositions (one cherry-picked, another discarded).

**Test:** If all sub-themes would receive the same disposition, they should remain a single theme.

**Theme identification strategies:**

**Strategy 1: Natural boundaries** (conversation topics, markdown sections, code modules)  
**Strategy 2: Size-based splitting** (split large files at content-aware boundaries)  
**Strategy 3: Semantic clustering** (keyword analysis reveals multiple themes)

**Example decomposition decision:**

Object 1: `conversation-20260115.md` (41KB)

Discovery AI reports: "Contains 3 distinct topics: MCP architecture, free-tier access, behavioral scaffolding"

Operator decision: Create 3 themes:
- 1.1: MCP architecture discussion
- 1.2: Free-tier access discussion
- 1.3: Behavioral scaffolding discussion

---

### Step 3: Sequential Theme Creation & Characterization

**Goal:** For each object, create theme entries with title, summary, keywords

**Workflow (per object):**

1. **Load file into Discovery AI context**

2. **Discovery AI generates theme characterization(s):**
   - If single-theme: One characterization covering entire file
   - If multi-theme: Characterization per semantic unit
   - **Title:** Brief label (5-10 words)
   - **Summary:** 1-2 sentence overview
   - **Keywords:** Word frequency map

3. **Discovery AI explains findings to Operator**

4. **Operator validates:** Accurate? Needs sub-theme splits?

5. **Create theme entries in TRIAGE.json** (within object's themes array)

**Example - Single theme for simple object:**
```json
{
  "object_id": "2",
  "filename": "notes-simple.md",
  "file_size_bytes": 5200,
  "status": "Pending",
  "themes": [
    {
      "theme_id": "2.1",
      "characterization": {
        "title": "Quick Notes on MCP Patterns",
        "summary": "Brief observations about deterministic operations in MCP implementation.",
        "keywords": {
          "MCP": 8,
          "deterministic": 3
        }
      },
      "status": "Pending",
      "dispositions": []
    }
  ]
}
```

**Example - Multiple themes for complex object:**
```json
{
  "object_id": "1",
  "filename": "conversation-20260115.md",
  "file_size_bytes": 41532,
  "status": "Pending",
  "themes": [
    {
      "theme_id": "1.1",
      "characterization": {
        "title": "MCP Architecture Design Patterns",
        "summary": "Discussion of MCP tool implementation focusing on deterministic operations vs LLM pattern recognition.",
        "keywords": {
          "MCP": 15,
          "architecture": 8,
          "deterministic": 6
        }
      },
      "status": "Pending",
      "dispositions": []
    },
    {
      "theme_id": "1.2",
      "characterization": {
        "title": "Free-Tier Access Democratization",
        "summary": "Exploration of making DivergentDecisions accessible at zero cost via free-tier AI services.",
        "keywords": {
          "free-tier": 12,
          "accessibility": 7,
          "democratization": 5
        }
      },
      "status": "Pending",
      "dispositions": []
    },
    {
      "theme_id": "1.3",
      "characterization": {
        "title": "Behavioral Scaffolding Patterns",
        "summary": "Observations on protocol comprehension vs behavioral compliance gaps.",
        "keywords": {
          "behavioral": 10,
          "scaffolding": 8,
          "compliance": 6
        }
      },
      "status": "Pending",
      "dispositions": []
    }
  ]
}
```

**Pitfalls to avoid:**
- ❌ Too detailed summaries (5 paragraphs)
- ❌ Generic keywords ("discussion", "about")
- ❌ Missing relationships (keywords don't reveal connections)

---

### Step 4: Cross-Object Relationship Identification

**Goal:** Identify themes discussing related content across files

**Workflow:**

1. **Review keyword maps across all themes**
2. **Document potential relationships** (informal notes or expanded summaries)
3. **Sets up Phase 3 Museum Mapping** (batch related themes for efficient disposition)

**Example:** If themes 1.1, 2.1, 4.1 all mention "MCP" and "architecture" → likely disposition to same Topic (Topic 022)

---

### Discovery Phase Completion

**Completion criteria:**
- ✅ All objects processed (readable objects have themes, unreadable marked)
- ✅ All readable objects have at least one theme
- ✅ All themes have title, summary, keywords
- ✅ Cross-object relationships identified (informal notes)
- ✅ Object status updated where appropriate
- ✅ TRIAGE.json crate status: Discovery

**Status advancement rule:** Cataloged → Discovery when all objects have been examined and all readable objects have at least one theme created.

**Banking requirement:** Discovery phase completion (TRIAGE.json with all themes characterized, status: Discovery) must be banked before Disposition SIP begins. This preserves incremental work and prevents loss if Disposition phase interrupted.

**Ready for Phase 3 - Disposition workflow.**

---

## Section 4: Disposition Phase Workflow

### Phase 3 Overview

**Purpose:** Systematically examine themes and disposition into museum structure

**Input:** TRIAGE.json with characterized themes, status Discovery. Load current crate state via `get_triage_crate(crateId)` before beginning work - confirms which themes are Pending, In Progress, Complete, or Deferred without relying on session memory or operator description.  
**Output:** All themes dispositioned, museum updated, status Exhausted  
**Cognitive cost:** Highest - full examination and integration work

**Critical principle:** Disposition pays full cost only for valuable themes.

**Accounting invariant:** Every theme must appear exactly once in the final Complete or Deferred set. No theme may remain Pending or In Progress when crate reaches Exhausted status. This ensures complete disposition coverage—no themes forgotten, no themes double-counted.

---

### Multi-AI Coordination Pattern (Complex Crates)

**When to use:** Crate too large to fit in single AI context with Topic Index

**Division of labor:**

**Discovery AI (e.g., ChatGPT):**
- Holds full crate content
- Answers detailed questions about themes
- Provides targeted excerpts
- Tracks filtered vs remaining themes

**Curator (Claude):**
- Holds Topic Index
- Identifies potential matches
- Coordinates filtering
- Records dispositions
- Executes integrations

**Coordination loop:**
1. Curator identifies next theme + potential Topic match
2. Curator provides Topic summary to Discovery AI
3. Discovery AI assesses: Fit? Novel?
4. Discovery AI reports recommendation
5. Discovery AI removes filtered theme from consideration
6. Discovery AI provides explicit "Remaining themes" list
7. Curator creates disposition record
8. If cherry-pick: Curator executes integration
9. Repeat until all themes processed

---

### Step 1: Systematic Theme Review

**Goal:** Work through themes without missing any

**Workflow:**

1. **Select next pending theme:** Sequential (1.1, 1.2, 2.1...) or batch related themes
2. **Read theme characterization**
3. **Decide examination depth:** Quick discard? Museum Mapping? Spawn new Topic?

---

### Step 2: Quick Discard Pass (Optional)

**Goal:** Identify obvious noise from characterization alone

**When to use:** Theme summary reveals redundancy or obvious out-of-scope

**Workflow:**

1. Read theme characterization
2. Operator recognizes noise
3. Add discard disposition with justification
4. Mark theme status: Complete
5. Skip to next theme

**Guardrail:** Only use when CONFIDENT material is not valuable. When uncertain, proceed to full examination.

---

### Step 3: Museum Mapping - Find Candidate Cards

**Goal:** Identify existing Topics that might relate to theme

**Workflow:**

1. **Compare theme against Topic Index:**
   - Match keywords ("MCP", "architecture")
   - Identify candidates (usually 1-3 Topics)

2. **Provide Topic summaries to Discovery AI** (if using multi-AI pattern)

3. **For each candidate, assess:**
   - **(A) Fit:** Does theme match Topic scope?
   - **(B) Novel:** Does theme add new insights?

**Outcome paths:**
- Good match → Proceed to Step 4 (Deep Comparison)
- No match → Proceed to Step 5 (New Topic Decision)
- Uncertain → Load candidate card for closer examination

---

### Step 4: Deep Comparison & Integration

**Goal:** Determine if theme should be integrated into existing card

**Workflow:**

1. **Load candidate card content**
2. **Compare theme detail against card**
3. **Make integration decision:**

**✅ Integrate (cherry-pick):**
- Theme adds new insights
- Update target card
- Add disposition to TRIAGE.json:
```json
{
  "date": "2026-01-20",
  "action": "cherry_picked",
  "target": ["evaluation-022a"],
  "justification": "MCP architecture patterns integrated into Eval-022a Section 3"
}
```
- Mark theme: Complete
- Commit museum card update

**❌ Discard (redundant):**
- Theme repeats existing content
- Add discard disposition with justification
- Mark theme: Complete

**🟨 Defer (cannot decide yet):**
- Topic exists but not ready for integration
- Add defer disposition with review_date
- Keep theme status: Deferred (NOT Complete)

---

### Step 5: New Topic Decision (Spawn DRIP)

**Goal:** Determine if theme warrants its own investigation

**When to consider spawning:**
- No existing Topic matches
- Theme reveals distinct artifact
- Material too substantial to integrate as cherry-pick

**Decision paths:**

**✅ Spawn new DRIP:**
- Create DRIP via normal museum process
- Document lineage: "Discovered during crate unpacking"
- Add spawn disposition with target
- Mark theme: Complete
- Commit new DRIP

**❌ Discard (not substantial enough):**
- Interesting but not worth Topic creation
- Add discard disposition
- Mark theme: Complete

---

### Step 6: Theme Complete - Move to Next

**After disposition recorded:**

1. Verify theme status updated
2. Verify disposition in TRIAGE.json
3. If integration performed: Verify museum card committed
4. Move to next pending theme
5. Repeat until all themes processed

**Completeness check:** Before marking crate Exhausted, verify every theme shows status Complete or Deferred. Any theme still showing Pending or In Progress indicates incomplete disposition work.

**Progress tracking:** TRIAGE.json shows which themes Complete vs Pending

---

### Crate Exhausted - Final Status

**Completion criteria:**
- ✅ All themes show status: Complete
- ✅ Every theme has at least one disposition
- ✅ Museum cards updated and committed (for cherry-picks and spawns)

**Update TRIAGE.json:**
```json
{
  "triage_status": { "status": "Exhausted" }
}
```

**All-discard outcome:** A crate where all themes are discarded is valid and complete.

---

## Section 5: Arrival Cases & Triggers

### When Crate Creation Occurs

| Case | Museum State | Trigger | Storage Timing |
|------|-------------|---------|----------------|
| **Case 0: Expedition** | CLOSED | Explore without structure | Retrospective |
| **Case 2: Deliberate Tangent** | OPEN | Controlled exploration, too complex now | During tangent |
| **Case 3: Emergency Tangent** | OPEN | Cognitive overload | Immediate |
| **Case 4: Accidental Drift** | OPEN | Detected retrospectively | After discovery |

---

### Case 0: Expedition

**Pattern:** Exploratory conversation without museum structure

**Trigger:** Operator NOT in session, "going fishing" mode, structure-off exploration

**When to crate:**
- ✅ Fresh thinking that will fade
- ✅ Conversational articulation + writing barrier (neurodivergent accommodation)
- ✅ Expansive cross-domain connections
- ❌ Repetition of existing thinking

---

### Case 2: Deliberate Tangent

**Pattern:** During museum work, tangent arrives, operator announces it

**Trigger:** SIP active, insight about different Topic, operator declares tangent, exploration controlled

**When to crate:**
- ✅ Initial exploration reveals valuable material BUT full exploration would derail SIP
- ✅ Operator hits capacity limit
- ❌ Tangent fully dispositioned during exploration (handle live)

**Critical insight:** ONE tangent can produce multiple outcomes (spawn + cherry-pick + discard + crate)

---

### Case 3: Emergency Tangent

**Pattern:** Tangent expands beyond capacity

**Trigger:** Cognitive capacity exceeded, rapid expansion, creative chaos, "I need to stop NOW"

**Protective function:** Emergency brake when cognitive load exceeds capacity. Prevents loss to chaos while restoring focus.

**ADHD "idea spiral" accommodation:** Treats highly creative but chaotic thinking as valuable, not "off-track"

---

### Case 4: Accidental Drift

**Pattern:** Neither operator nor curator realizes scope departure until detected

**Trigger:** LACK of awareness during drift, detected retrospectively, unclear boundaries

**Recovery:**
1. Detection: Someone spots "we're not on task"
2. Backtrack: Find drift point
3. Separate: In-scope vs out-of-scope material
4. Disposition: In-scope (continue/bank), out-of-scope valuable (crate), out-of-scope not valuable (discard)
5. Return: Resume SIP or close

---

## Section 6: Governance & Housekeeping

### Staleness Thresholds

**Unopened crates (30 days):**
- Bootstrap reminder: "Crate X has been unopened for 30 days"
- Decision: Start Discovery, or explicitly abandon

**Discovery crates (3 months):**
- Bootstrap reminder: "Crate X has been in Discovery for 90 days"
- Decision: Start Disposition, discard themes, or abandon

**Deferred themes (custom):**
- Review date specified in disposition
- Bootstrap reminder when review date reached
- Decision: Re-examine, or extend deferral

**Exhausted crates (forever):**
- Remains as audit trail
- No action trigger

---

### Bootstrap Housekeeping Pattern

**When:** During session bootstrap (museum opening)

**Workflow:**

1. Curator calls `get_crate_digest()` with no parameters — the tool returns only actionable crates (those breaching staleness thresholds or with review dates due)
2. Report returned crates to operator with status and age
3. Operator decides: Unpack today, extend deferral, or abandon

**Silent pass:** If no crates exist or none breach thresholds, no report is needed — proceed to Phase 2.

---

### Abandonment Protocol

**When to abandon:**
- Material aged out
- Not worth examining
- Created in error
- Context lost

**Workflow:**

1. Operator declares: "Abandon crate X"
2. Document reason in crate_metadata
3. Do NOT delete folder (preserves audit trail)
4. Mark abandoned in crate metadata — the repository preserves the crate folder as audit trail

**Abandonment is reversible:** Can later unpack if context changes.

---

## Section 7: Common Pitfalls & Recovery

### Pitfall 1: Theme-Based vs Whole-File Disposition

**Problem:** Uncertain whether to create single theme (whole-file) or multiple themes (decomposition)

**Resolution:**

**Create single theme when:**
- Small file, cohesive content
- Clear whole-file discard or integrate decision

**Create multiple themes when:**
- Large file (>40KB)
- Multiple distinct topics
- "Paper in pot" complexity

**Guideline:** Start with single theme assumption. Split into multiple themes only when characterization reveals distinct semantic units.

---

### Pitfall 2: Cherry-Pick Is Two-Step Operation

**Problem:** Recording disposition ≠ Executing integration

**Correct workflow:**

**Step 1:** Record decision in TRIAGE.json  
**Step 2:** Update museum card and commit

Both steps required. Without Step 2, disposition recorded but not executed.

---

### Pitfall 3: Partial Exhaustion Misinterpreted

**Problem:** Themes remain but no current-museum work available

**Pattern:** Some themes dispositioned to existing Topics, other themes await future Topics (Education, Product domains not yet created)

**Resolution:** Use Deferred status. Mark themes with `"action": "deferred"` and review_date. Crate processed for current scope, remainder awaiting museum expansion.

---

### Pitfall 4: Missing Topic Index Summaries

**Problem:** Loading full DRIPs for every comparison wastes context window

**Efficient pattern:**

**Museum Mapping:** Use Topic Index summaries only  
**Integration:** Load full card ONLY if cherry-picking

**Benefit:** Preserves context window for crate content

---

### Pitfall 5: Losing Track of Filtered Themes

**Problem:** Without explicit tracking, themes may be double-counted or missed

**Solution:** After each theme dispositioned, Discovery AI must:
1. Remove theme from active consideration
2. Provide explicit "Remaining themes:" list
3. Confirm total accounting (all themes accounted for exactly once)

---

## Section 8: Protocol Integration

### Relationship to Museum Operations

**This protocol extends:**
- **Section 8 (Tangent Management):** Adds "valuable but handle later" option
- **Topic 027 (Discovery Branching):** Spawning DRIPs from themes follows Discovery Branching Protocol
- **SIP (Stable Increment Protocol):** Unpacking ceremony can be scoped as SIP increments

**Crate unpacking follows SIP structure:**
- **Scope:** Which crate? Discovery or Disposition? How many themes?
- **Execute:** Run workflow
- **Bank:** Commit TRIAGE.json + museum card updates
- **Close:** Confirm complete, recommend next step

---

### When Unpacking Occurs

**Unpacking is NOT mandatory immediately after crate creation.**

Typical timeline:
1. Material arrives → Crate created
2. Days/weeks/months pass
3. Operator decides "time to unpack"
4. Discovery phase executed
5. Optional pause
6. Disposition phase executed
7. Crate exhausted

**Multi-session friendly:** Can pause between phases or mid-phase.

---

### Topic 020 Overlap

Crate unpacking provides behavioral scaffolding test case similar to SIP banking enforcement.

**Empirical question:** Does protocol comprehension → behavioral compliance?

**Evidence gathering:** Monitor whether Curator follows normative guidance consistently, whether protocol language sufficient, whether manual workflow discipline maintained without automation.

---

## Closing Notes

### Protocol Philosophy

This protocol provides **normative operational guidance** synthesized from six evaluations (004a-f) into token-efficient curator instructions.

**Design principles:**
- Normative language ("must", not "can")
- Step-by-step procedures with clear success criteria
- Example-driven (concrete validation evidence)
- Pitfall awareness (common failures documented)
- Token-efficient (compressed without losing clarity)

**Manual execution first:** All workflows designed for manual execution. MCP automation pathway preserved but not required for Phase 1.

---

### MCP Tool Surface (Operational)

The following tools are live infrastructure implementing this protocol's workflow:

| Tool | Phase | Purpose |
|------|-------|---------|
| `triage_initialise_crate` | Pre-Cataloging | Creates a new crate in Unopened state |
| `triage_add_markdown_object` | Pre-Cataloging | Adds a markdown object file to an open crate |
| `triage_catalogue_crate` | Cataloging | Object enumeration (Unopened → Cataloged) |
| `triage_create_theme` | Discovery | Theme creation within an object |
| `triage_update_disposition` | Disposition | Records disposition decisions for a theme |
| `search_catalogue` | Discovery / Disposition | Search catalogue cards for related topics during Museum Mapping |
| `search_crate_content` | Discovery | Search crate object content before committing full reads to context |
| `triage_search_crates` | Any | Search crate themes by keywords |
| `get_crate_digest` | Bootstrap | Staleness detection and actionable inventory across all crates |
| `get_triage_crate` | Discovery / Disposition | Load full TRIAGE.json domain object for a named crate - deterministic read before beginning work |


**Schema enhancements (still pending):**
- Cross-theme relationship tracking
- Automated staleness threshold checking

---

**Protocol Status:** Active (v2.3)  
**Schema:** tangent.schema.v2.0.json  
**Last Updated:** 2026-04-27