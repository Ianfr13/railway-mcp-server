import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { gql } from "../client.js";
import { GET_WORKSPACE } from "../queries/workspaces.js";

export function registerWorkspaceTools(server: McpServer): void {
  server.tool(
    "railway_get_workspace",
    "Get details of a Railway workspace",
    { workspaceId: z.string().describe("The workspace ID") },
    async ({ workspaceId }) => {
      const data = await gql<any>(GET_WORKSPACE, { id: workspaceId });
      return { content: [{ type: "text", text: JSON.stringify(data.workspace, null, 2) }] };
    }
  );
}
