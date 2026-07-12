# Agent-Mode Published Output

This directory holds the museum's Agent Harness mode (Mode 6) published output: protocol content packaged as static-context files and installed Agent Skills for the operator's AI tool surfaces. The governing definitions are `../../mode-map/agent_mode_map.md` (bundle transform, per-surface rules, register exception) and `../../protocol-author/publish-yaml-standard.md` §Agent Mode Outputs (metadata carriage).

## Edit-point rule

**`canonical/` is the only authored location.** The per-surface directories (`codex/`, `claude-code/`, `cowork/`, `chatgpt-chat/`) and `bundle-manifest.json` are build outputs of the packaging script — regenerated wholesale on every run. A hand edit to a generated directory is a standards violation and is overwritten.

| Path | Status |
|---|---|
| `canonical/AGENTS.md` | Authored — Layer 0/1 static context, single canonical copy |
| `canonical/skills/idea-museum-{role}/` | Authored — six role skills (Layer 2/3 body, Layer 4 as `references/`) |
| `canonical/reachless/` | Authored — the reach-less ChatGPT-chat family (bootstrap, surface adapter, role manifest, flat role definitions; `skills/` retained for skill-capable ChatGPT accounts) |
| `codex/`, `claude-code/`, `cowork/`, `chatgpt-chat/` | Generated — never hand-edited |
| `bundle-manifest.json` | Generated — per-file SHA256 sync anchor |

## Generating

```powershell
pwsh protocols/protocol-author/tools/package_agent_bundles.ps1           # regenerate surface bundles + manifest
pwsh protocols/protocol-author/tools/package_agent_bundles.ps1 -Check    # verify committed bundles match canonical (no writes)
pwsh protocols/protocol-author/tools/package_agent_bundles.ps1 -Surface codex -DiffAgainst <path>   # diff a surface vs an external tree
```

## Promotion

Promotion is operator-executed (structural gate of the two-gate governance model): copy the relevant `<surface>/` directory contents to the distribution point (working copy: `C:\git\DivergentDecisionsAgent`), and install/update skills in tools that require UI installation (Cowork: Settings > Capabilities). The behavioural gate is real-session evidence per the Topic 049 evaluation series. The packaging script never promotes.
