# VibeMap plugin for Claude Code

**The spec layer for vibe coding.** Describe a product idea and get the complete
linked specification — personas → features → user stories → acceptance criteria →
pages — that Claude, Cursor, Bolt, Lovable, or your dev team builds from without
drifting.

## What's inside

| Component | Auth needed | What it does |
|---|---|---|
| `spec-architect` **skill** | None | Turns an idea or codebase into a full BDD spec, in-IDE |
| `spec-architect` **agent** | None | Same, as an invokable subagent that interviews then drafts |
| `vibemap` **MCP server** | VibeMap API key (Pro+) | Persists the spec as a live, linked, editable project at vibemap.ai via `vibemap_create_*` tools |

The skill and agent work with **no account**. The MCP tools require a VibeMap API
key (Pro plan or higher).

## Install

```
/plugin marketplace add AshMet/vibemap-marketplace
/plugin install vibemap@vibemap-marketplace
```

When enabling, you'll be asked for an optional **VibeMap API key** — paste your
`vm_…` key from [vibemap.ai → Account → MCP](https://vibemap.ai). Leave it blank to
use just the free skill and agent.

## Use

```
/vibemap:spec-architect
```

or ask Claude to "spec this out with VibeMap before we build."

## Links

- Product: https://vibemap.ai
- MCP server package: [`@vibemap.ai/mcp-server`](https://www.npmjs.com/package/@vibemap.ai/mcp-server)
- Support: support@vibemap.ai

Licensed MIT.
