# Agent-Mode Published Output

This directory holds the museum harness (Mode 6): the published output: protocol content packaged as static-context files and installed Agent Skills for the operator's AI tool surfaces. The governing definitions are `../../mode-map/agent_mode_map.md` (bundle transform, per-surface rules, register exception) and `../../protocol-author/publish-yaml-standard.md` §Agent Mode Outputs (metadata carriage).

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

The full bundle version in `canonical/VERSION` is the manifest's `bundleVersion`. Its MAJOR identifies the protocol suite. Raise MINOR for changes to canonical content and PATCH for packaging-only changes. Individual documents keep their own MAJOR.MINOR under Decision-042a.

## Publishing

The Launcher reads `protocols/agent/releases.json` in the public repository. Starting with 5.1.0, each release has a directory named for its full version. The list gives each version's directory and the minimum museum software version stated in its MCP orientation. Earlier bundles remain in place, including 4.0.0 in `4/` and 5.0.0 in `5/`.

The private build is preparation only. On the operator's instruction the Protocol Author stages the new directory and release list together, runs the packaging script with `-CheckRelease <public-repository-root>`, then follows the `package-protocols` skill for confirmation and publication.
