# VibeMap plugin for Claude

**A linked spec your coding agent builds from.** Describe a product idea, or point
Claude at an existing codebase, and get a complete linked specification: personas,
features, user stories, acceptance criteria, and pages. Claude, Cursor, Bolt,
Lovable, or your dev team can then build from it without drifting.

## What's inside

| Component | What it does |
|---|---|
| `spec-architect` skill | Turns an idea or codebase into a full spec with Given / When / Then acceptance criteria |
| `spec-architect` agent | Does the same as a subagent that interviews you first, then drafts |

Both work with no VibeMap account and no API key. The plugin contains only
instructions for Claude: it runs no code and connects to no server.

## Use

Ask Claude to "spec this out with VibeMap before we build", or pick the
`spec-architect` skill from the plugin. You get the spec as structured markdown.

## Saving specs to VibeMap

To keep a spec as a live, linked, editable project, use it with a
[VibeMap](https://vibemap.ai) account. The VibeMap MCP server is a separate install,
described in its [own repository](https://github.com/AshMet/vibemap-mcp). When it is
connected, this plugin saves each part of the spec to your project.

## Links

- Product: https://vibemap.ai
- Support: support@vibemap.ai

Licensed MIT.
