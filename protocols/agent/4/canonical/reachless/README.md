# The Idea Museum — ChatGPT Chat Surface (Reach-less), Install and Boundaries

This artefact family deploys the museum's content-fed archetypes — Critical Friend and Idea Partner — on ChatGPT chat, which has no access to the DivergentDecisions MCP server. The operator is the sole transport: museum material goes in as pasted text or project sources; findings come back as structured contribution packages carried to a tooled Curator session for banking.

**Design lineage (Evaluation-049b, v2, 2026-07-11):** the first trial run showed a blanket "no file access — no exceptions" clause caused the session to refuse loading the role-definition project sources. The v2 three-layer arrangement stands: slim always-on bootstrap, a surface adapter sanctioning Project sources as operator-supplied inbound material (repository prohibition unchanged), and lazy-loaded role definitions.

## Contents

```
reachless/
  bootstrap.md                                  Layer 0/1 bootstrap — paste body into project custom instructions
  surface-adapter.md                            Surface adapter (add as project source)
  role-manifest.md                              Role manifest + invocation contract (add as project source)
  idea-museum-critical-friend.md                Critical Friend role definition (add as project source)
  idea-museum-idea-partner.md                   Idea Partner role definition (add as project source)
  skills/                                       Same roles packaged as Agent Skills (native-skill path; see note)
  README.md                                     This file
```

## Install (three layers)

1. **Project instructions (always-on bootstrap):** paste the body of `bootstrap.md` into the ChatGPT project's custom instructions. Project instructions apply throughout the project and override global custom instructions.
2. **Project sources (lazy-loaded material):** add `surface-adapter.md`, `role-manifest.md`, and both role-definition files to the project's **sources** — not merely the account-level Library (Library storage is not automatically active project context).
3. **Per engagement (invocation contract):** open museum work with the contract from `role-manifest.md` — role, subject, expected output, success condition.

**Native skills note:** ChatGPT Personal Skills are reported GA for Business/Enterprise/Edu accounts and may be unavailable on Plus; the `skills/` folders are retained for surfaces that do support native Agent Skills install. The **Codex desktop app** (included in Plus) supports skills, AGENTS.md, and stdio/streamable-HTTP MCP via `~/.codex/config.toml` — a full-reach surface warranting its own Evaluation, not this one.

## Boundaries

- These sessions have **no museum repository access** and must never claim otherwise — no verification, no banking, no repository state. Project sources are sanctioned inbound material, not the repository.
- Curator, Auditor, Expert, and QA are **not deployable** on this surface.
- MCP/connector access from ChatGPT chat is **explicitly out of scope** on this surface (operator risk decision, 2026-07-11): ChatGPT connectors execute from OpenAI's cloud and would require exposing the museum's localhost endpoint to the internet. Revisit when the cloud MCP service roadmap item lands — or via the Codex app, whose local stdio/localhost transport needs no internet exposure.

---

*Agent-mode published output of the Idea Museum Protocol Author lane. Adopted from the trial artefact set v2 for Evaluation-049b (Topic 049, SIPs EVAL-049B-CREATE-01 / EVAL-049B-REVISE-01), 2026-07-11. The canonical protocol documents on the DivergentDecisions MCP server are unchanged and authoritative.*
