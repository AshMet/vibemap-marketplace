# VibeMap plugin for Claude Code

**A linked spec your coding agent builds from.** Describe a product idea and get the complete
linked specification — personas → features → user stories → acceptance criteria →
pages — that Claude, Cursor, Bolt, Lovable, or your dev team builds from without
drifting.

## What's inside

| Component | Auth needed | What it does |
|---|---|---|
| `spec-architect` **skill** | None | Turns an idea or codebase into a full BDD spec, in-IDE |
| `spec-architect` **agent** | None | Same, as an invokable subagent that interviews then drafts |
| `vibemap` **MCP server** | VibeMap API key (any plan, Free included) | Persists the spec as a live, linked, editable project at vibemap.ai via `vibemap_create_*` tools |

The skill and agent work with **no account**. The MCP tools require a VibeMap API
key (available on every plan, including Free).

## Install

```
/plugin marketplace add AshMet/vibemap-marketplace
/plugin install vibemap@vibemap-marketplace
```

When enabling, you'll be asked for an optional **VibeMap API key** — paste your
`vm_…` key from [vibemap.ai → Account → Developer](https://vibemap.ai/account?tab=developer).
Leave it blank to use just the free skill and agent.

**If you left it blank**, the `vibemap_*` tools still appear, but every call fails with
`VIBEMAP_API_KEY is not set` — the plugin has no key to authenticate with. Add one any time:
run `/plugin`, open **VibeMap**, paste your key into **VibeMap API key**, then restart Claude
Code so the MCP server picks it up.

A `vm_…` key is only valid on the VibeMap instance that issued it. To point the plugin at a
local or self-hosted VibeMap, export `VIBEMAP_BASE_URL` before starting Claude Code; it
defaults to `https://vibemap.ai`.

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
