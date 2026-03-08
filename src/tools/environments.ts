import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { gql } from "../client.js";
import {
  LIST_ENVIRONMENTS,
  GET_ENVIRONMENT,
  CREATE_ENVIRONMENT,
  RENAME_ENVIRONMENT,
  DELETE_ENVIRONMENT,
} from "../queries/environments.js";

export function registerEnvironmentTools(server: McpServer): void {
  server.tool(
    "railway_list_environments",
    "List all environments in a Railway project",
    {
      projectId: z.string().describe("The project ID"),
      includeEphemeral: z.boolean().optional().default(false).describe("Include ephemeral/PR environments"),
    },
    async ({ projectId, includeEphemeral }) => {
      const data = await gql<any>(LIST_ENVIRONMENTS, {
        projectId,
        isEphemeral: includeEphemeral ? undefined : false,
      });
      const envs = data.environments.edges.map((e: any) => e.node);
      return { content: [{ type: "text", text: JSON.stringify(envs, null, 2) }] };
    }
  );

  server.tool(
    "railway_get_environment",
    "Get details of a specific environment",
    { environmentId: z.string().describe("The environment ID") },
    async ({ environmentId }) => {
      const data = await gql<any>(GET_ENVIRONMENT, { id: environmentId });
      return { content: [{ type: "text", text: JSON.stringify(data.environment, null, 2) }] };
    }
  );

  server.tool(
    "railway_create_environment",
    "Create a new environment in a project",
    {
      projectId: z.string().describe("The project ID"),
      name: z.string().describe("Environment name"),
    },
    async ({ projectId, name }) => {
      const data = await gql<any>(CREATE_ENVIRONMENT, { input: { projectId, name } });
      return { content: [{ type: "text", text: JSON.stringify(data.environmentCreate, null, 2) }] };
    }
  );

  server.tool(
    "railway_rename_environment",
    "Rename an environment",
    {
      environmentId: z.string().describe("The environment ID"),
      name: z.string().describe("New environment name"),
    },
    async ({ environmentId, name }) => {
      await gql<any>(RENAME_ENVIRONMENT, { id: environmentId, input: { name } });
      return { content: [{ type: "text", text: `Environment renamed to ${name}` }] };
    }
  );

  server.tool(
    "railway_delete_environment",
    "Delete an environment permanently",
    { environmentId: z.string().describe("The environment ID to delete") },
    async ({ environmentId }) => {
      await gql<any>(DELETE_ENVIRONMENT, { id: environmentId });
      return { content: [{ type: "text", text: `Environment ${environmentId} deleted` }] };
    }
  );
}
