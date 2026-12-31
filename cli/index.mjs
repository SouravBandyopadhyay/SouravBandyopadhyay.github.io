#!/usr/bin/env node
const base = process.env.SOURAV_PORTFOLIO_URL ?? "https://souravbandyopadhyay-github-io.vercel.app";
const [command = "help", ...args] = process.argv.slice(2);
const routes = {
  docs: "/docs",
  openapi: "/openapi.json",
  profile: "/.well-known/mcp",
  pages: "/.well-known/mcp",
};

function usage() {
  console.log(`sourav-portfolio <command> [path]\n\nCommands:\n  profile       Read the public MCP discovery document\n  pages         List public pages through the read-only MCP server\n  page <path>   Read a public page as Markdown\n  docs          OpenAPI and developer documentation links\n  openapi       Print the OpenAPI document\n\nSet SOURAV_PORTFOLIO_URL to use another deployment.`);
}

async function readPage(path) {
  const response = await fetch(new URL(path, base), { headers: { Accept: "text/markdown" } });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`${response.status} ${response.statusText}: ${body}`);
  }
  process.stdout.write(await response.text());
}

async function mcp(name, arguments_) {
  const response = await fetch(new URL("/mcp", base), {
    method: "POST",
    headers: { Accept: "application/json, text/event-stream", "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: arguments_ } }),
  });
  if (!response.ok) throw new Error(`MCP request failed: ${response.status} ${await response.text()}`);
  const text = await response.text();
  const data = text.startsWith("data: ") ? JSON.parse(text.slice(6).split("\n")[0]) : JSON.parse(text);
  for (const item of data.result?.content ?? []) if (item.text) console.log(item.text);
}

try {
  if (command === "help" || command === "--help" || command === "-h") usage();
  else if (command === "page") {
    if (!args[0]) throw new Error("Usage: sourav-portfolio page <path>");
    await readPage(args[0].startsWith("/") ? args[0] : `/${args[0]}`);
  } else if (command === "profile") await mcp("get_profile", {});
  else if (command === "pages") await mcp("list_pages", {});
  else if (routes[command]) {
    const response = await fetch(new URL(routes[command], base));
    if (!response.ok) throw new Error(`${response.status} ${await response.text()}`);
    process.stdout.write(await response.text() + "\n");
  } else throw new Error(`Unknown command: ${command}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : "Request failed");
  process.exitCode = 1;
}
