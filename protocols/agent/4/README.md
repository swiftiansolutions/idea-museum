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

## Versioning

The bundle carries a single semver in `canonical/VERSION`, embedded in the manifest as `bundleVersion`. Bundle MAJOR mirrors the protocol suite MAJOR and the distribution directory name; MINOR bumps on any canonical content change; PATCH on packaging-only changes. Bumping `VERSION` is an authored, operator-reviewed act — do it alongside the canonical edit it describes, then regenerate. (Documents inside the bundle keep their own MAJOR.MINOR per Decision-042a; the two schemes are deliberately distinct.)

## Promotion

Promotion is operator-executed (structural gate of the two-gate governance model): push the regenerated tree to the distribution point — `protocols/agent/{MAJOR}/` in the public canonical repository `github.com/swiftiansolutions/idea-museum` — and install/update skills in tools that require UI installation (Cowork: Settings > Capabilities). The Launcher syncs local deployments by fetching `bundle-manifest.json` from the distribution point, comparing `bundleVersion`, and copying files whose hashes changed. `C:\git\DivergentDecisionsAgent` is only a local working copy. The behavioural gate is real-session evidence per the Topic 049 evaluation series. The packaging script never promotes.
