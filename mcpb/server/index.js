#!/usr/bin/env node
// Thin launcher for the VibeMap MCPB bundle.
//
// The effective server is the published npm package `@vibemap.ai/mcp-server`,
// fetched and run via npx (see manifest.json -> server.mcp_config). Claude
// Desktop launches that command directly, so this file normally isn't executed;
// it exists so `server.entry_point` resolves and so the bundle still works if a
// host invokes the entry point directly (e.g. `node server/index.js`).
//
// It forwards VIBEMAP_API_KEY / VIBEMAP_BASE_URL from the environment (the host
// injects the user's configured API key into env before launch).

const { spawn } = require("node:child_process");

const child = spawn("npx", ["-y", "@vibemap.ai/mcp-server"], {
  stdio: "inherit",
  env: process.env,
});

child.on("exit", (code) => process.exit(code ?? 0));
child.on("error", (err) => {
  console.error("[vibemap-mcpb] failed to launch @vibemap.ai/mcp-server:", err.message);
  process.exit(1);
});
