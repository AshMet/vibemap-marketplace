# VibeMap MCPB bundle (claude.ai / Claude Desktop connector)

This directory packages VibeMap's MCP server as an **[MCPB bundle](https://github.com/modelcontextprotocol/mcpb)** (`.mcpb`) — the one-click local-connector format Claude Desktop installs. It's the **no-org route** into the Anthropic Connectors directory (the remote-connector route needs a Team/Enterprise org).

It wraps the published npm package [`@vibemap.ai/mcp-server`](https://www.npmjs.com/package/@vibemap.ai/mcp-server) and prompts the user for their `vm_…` API key at install time.

## Build the `.mcpb`

```bash
# from this directory
npx @anthropic-ai/mcpb validate manifest.json   # schema check
npx @anthropic-ai/mcpb pack . ../vibemap.mcpb    # produces the installable bundle
```

`vibemap.mcpb` is a zip of `manifest.json` + `server/`. Users install it by
dragging it into Claude Desktop → Settings → Extensions, then paste their key.

## Privacy Policy

VibeMap's privacy policy is published at **https://vibemap.ai/privacy**. This connector runs locally: it launches `@vibemap.ai/mcp-server`, which sends only the requests you make (and your API key) to `https://vibemap.ai` to read and write your own VibeMap projects. No data is sent anywhere else, and the connector stores nothing beyond the API key you provide, which is held in Claude Desktop's secure storage.

## Before submitting to the Anthropic Connectors directory

- [ ] Add `icon.png` (256×256 or 512×512, transparent) next to `manifest.json`
- [ ] `npx @anthropic-ai/mcpb validate` passes
- [ ] Local install test in Claude Desktop with a real `vm_…` key — confirm the
      `vibemap_*` tools appear and a create call round-trips
- [ ] Privacy policy URL live (vibemap.ai) — required by the directory form
- [ ] Submit via the Anthropic Connectors / MCPB submission form (see
      `../directory-submissions/mcpb-connector-pack.md`)
