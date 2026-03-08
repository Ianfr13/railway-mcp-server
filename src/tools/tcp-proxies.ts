import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { gql } from "../client.js";
import { LIST_TCP_PROXIES } from "../queries/tcp-proxies.js";

export function registerTcpProxyTools(server: McpServer): void {
  server.tool(
    "railway_list_tcp_proxies",
    "List TCP proxies for a service in an environment",
    {
      serviceId: z.string().describe("The service ID"),
      environmentId: z.string().describe("The environment ID"),
    },
    async ({ serviceId, environmentId }) => {
      const data = await gql<any>(LIST_TCP_PROXIES, { serviceId, environmentId });
      return { content: [{ type: "text", text: JSON.stringify(data.tcpProxies, null, 2) }] };
    }
  );
}
