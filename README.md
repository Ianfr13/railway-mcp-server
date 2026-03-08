# Railway MCP Server

A comprehensive MCP (Model Context Protocol) server for the [Railway](https://railway.com) platform. Provides **44 tools** covering the full Railway GraphQL API — far beyond the official MCP server.

## Features

| Category | Tools | Operations |
|----------|-------|------------|
| **Projects** | 6 | list, get, create, update, delete, get members |
| **Services** | 8 | list, get, create, delete, update, update instance, connect repo, deploy |
| **Deployments** | 10 | list, get, deploy, redeploy, restart, stop, cancel, rollback, get logs, get runtime logs |
| **Environments** | 5 | list, get, create, delete, rename |
| **Variables** | 4 | get, upsert, upsert bulk, delete |
| **Domains** | 5 | list, create service domain, create custom domain, delete, check availability |
| **Volumes** | 4 | list, create, delete, create backup |
| **TCP Proxies** | 1 | list |
| **Workspaces** | 1 | get |

## Installation

```bash
npm install
npm run build
```

## Configuration

### Environment Variable

```bash
export RAILWAY_API_TOKEN="your-token-here"
```

Get your token at [railway.com/account/tokens](https://railway.com/account/tokens).

Supports both **account tokens** (Bearer auth) and **project tokens** (UUID format).

### Claude Desktop / Claude Code

Add to your MCP config:

```json
{
  "mcpServers": {
    "railway-api": {
      "command": "node",
      "args": ["/path/to/railway-mcp-server/dist/index.js"],
      "env": {
        "RAILWAY_API_TOKEN": "your-token-here"
      }
    }
  }
}
```

## Usage Examples

```
"List all my Railway projects"
"Deploy service abc123 in environment production"
"Show me the logs for the latest deployment"
"Create a new project called my-app"
"Set DATABASE_URL variable on service xyz"
"Rollback deployment to the previous version"
```

## Development

```bash
npm run dev    # Run with tsx (hot reload)
npm run build  # Build for production
npm start      # Run built version
```

## Tech Stack

- **TypeScript** + **tsup** (ESM, Node 20+)
- **@modelcontextprotocol/sdk** — MCP server framework
- **graphql-request** — Railway GraphQL API client
- **zod** — Input validation

## License

MIT
