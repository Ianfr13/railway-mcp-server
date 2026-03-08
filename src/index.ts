import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerProjectTools } from "./tools/projects.js";
import { registerServiceTools } from "./tools/services.js";
import { registerDeploymentTools } from "./tools/deployments.js";
import { registerEnvironmentTools } from "./tools/environments.js";
import { registerVariableTools } from "./tools/variables.js";
import { registerDomainTools } from "./tools/domains.js";
import { registerVolumeTools } from "./tools/volumes.js";
import { registerTcpProxyTools } from "./tools/tcp-proxies.js";
import { registerWorkspaceTools } from "./tools/workspaces.js";

const server = new McpServer({
  name: "railway-api",
  version: "1.0.0",
  description:
    "Complete MCP server for Railway platform via GraphQL API. " +
    "Manage projects, services, deployments, environments, variables, domains, volumes, and more.",
});

registerProjectTools(server);
registerServiceTools(server);
registerDeploymentTools(server);
registerEnvironmentTools(server);
registerVariableTools(server);
registerDomainTools(server);
registerVolumeTools(server);
registerTcpProxyTools(server);
registerWorkspaceTools(server);

const transport = new StdioServerTransport();
await server.connect(transport);
