# Idea Museum

A methodology for structured idea exploration using AI as a collaborative partner.

The Idea Museum is a cognitive scaffold — a set of protocols, templates, and mental models that help humans and AI systems work together to explore, evaluate, and decide on ideas systematically. It was designed from the ground up to accommodate how people actually think, with particular attention to neurodivergent thinking patterns where externalised memory, reduced ambiguity, and staged decision-making aren't just accommodations — they're structurally superior engineering practices.

## What This Is

This repository contains the Idea Museum methodology: the conceptual model, operational protocols, and catalogue card templates that define how an idea museum works. It is the "what" and the "why" — not the tooling.

**Conceptual Model** — The museum metaphor and its architecture: artifacts (ideas), catalogue cards (documents that describe ideas), topics (grouping system), and the Trinity (Curator, Operator, Scribe) that makes human-AI collaboration recoverable across sessions.

**Protocols** — The operational rules: how sessions start (bootstrap), how work is bounded (SIP — Stable Increment Protocol), how quality is maintained (CIR — Museum Governance), how tangent material is stored and unpacked (crate management), and how cataloguing works in practice.

**Templates** — The catalogue card structures: DRIP (initial exploration), Evaluation (structured evidence collection), Decision (validated understanding), and Next-Actions (implementation tracking). These templates define the YAML frontmatter and markdown structure that make catalogue cards machine-readable and human-navigable.

## Who This Is For

The methodology is AI-agnostic and tool-agnostic. You can use it with Claude, ChatGPT, Copilot, or any AI system capable of following structured protocols. You can implement it in git repositories, Obsidian vaults, Notion workspaces, or plain folders — the protocols describe the discipline, not the tooling.

It was built for people who:

- Work with AI on complex, multi-session problems and lose context between sessions
- Need externalised structure to manage cognitive load during idea exploration
- Want a systematic way to move from "interesting thought" to "validated decision"
- Value transparency in reasoning — knowing not just what was decided, but why, and what evidence supported it

## Repository Structure

```
idea-museum/
├── LICENSE.md
├── README.md
├── CONTRIBUTING.md
├── conceptual-model/
│   └── museum-conceptual-model.md
├── protocols/
│   ├── protocols-index.md
│   ├── Idea_Museum_Protocol.md
│   ├── Museum_Governance_Protocol.md
│   ├── Automated_Cataloguing_Protocol.md
│   ├── Manual_Cataloguing_Protocol.md
│   └── Crate-Unpacking-Protocol.md
└── templates/
    ├── templates-index.md
    ├── drip-template.md
    ├── evaluation-template.md
    ├── decision-template.md
    └── next-actions-template.md
```

## Getting Started

### Quick Start — Manual Mode (Works Today)

The fastest way to start using the Idea Museum is to copy the contents of [Idea_Museum_Protocol.md](protocols/Idea_Museum_Protocol.md) into a conversation with any AI assistant (Claude, ChatGPT, Copilot, or similar). The protocol contains the bootstrap sequence — the AI will recognise it as operating instructions, adopt the Curator role, and guide you through setting up your first museum session.

From there, you and the AI work together using the protocol's discipline: scoped increments of work (SIP), structured catalogue cards for your ideas, and banking to make sure nothing is lost between sessions. You manage the files manually — in a git repo, an Obsidian vault, a folder on your desktop, whatever suits your workflow.

For deeper understanding before diving in, start with the [Conceptual Model](conceptual-model/museum-conceptual-model.md) for the metaphor and architecture, then the [templates](templates/templates-index.md) for the catalogue card structures you'll use.

### MCP Server — Automated Mode (Closed Beta)

An MCP (Model Context Protocol) server is in development that automates the museum's operational layer — catalogue card management, topic indexing, governance verification, and crate triage — directly within a Claude Desktop session. Instead of managing files manually, the AI reads and writes catalogue cards through structured tools while you retain control over what gets committed.

The MCP server is currently in closed beta. When published, it will be available as a separate repository under a different licence (source-available, non-commercial). This repository — the methodology itself — remains the standard that any implementation, including the reference MCP server, must conform to.

## Licence

This work is licensed under [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC-BY-NC-SA 4.0)](LICENSE.md).

**In plain language:** You can freely use, adapt, and share this methodology for personal and non-commercial purposes, as long as you provide attribution and share any adaptations under the same terms. See the [LICENSE](LICENSE.md) file for full legal text.

## Project Status

This repository is publicly published to establish prior art and enable visibility of the Idea Museum methodology.

It is currently in a **closed-beta, owner-led stewardship phase**.

- Feedback, discussion, and critique are welcome via issues.
- Direct code or content contributions are intentionally restricted while the framework stabilises.

This ensures coherence of the methodology before broader collaboration is opened.

## About

The Idea Museum methodology is created and maintained by Andrew Rose at (https://github.com/swiftiansolutions). It emerged from practical experience building human-AI collaboration workflows for complex, multi-session idea exploration — and from the recognition that AI amnesia (loss of context between sessions) is not a bug to work around, but an architectural constraint to design for.
