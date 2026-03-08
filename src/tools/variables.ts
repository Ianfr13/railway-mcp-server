import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { gql } from "../client.js";
import {
  GET_VARIABLES,
  UPSERT_VARIABLE,
  UPSERT_VARIABLES,
  DELETE_VARIABLE,
} from "../queries/variables.js";

export function registerVariableTools(server: McpServer): void {
  server.tool(
    "railway_get_variables",
    "Get all environment variables for a service in an environment",
    {
      projectId: z.string().describe("The project ID"),
      environmentId: z.string().describe("The environment ID"),
      serviceId: z.string().describe("The service ID"),
    },
    async ({ projectId, environmentId, serviceId }) => {
      const data = await gql<any>(GET_VARIABLES, { projectId, environmentId, serviceId });
      return { content: [{ type: "text", text: JSON.stringify(data.variables, null, 2) }] };
    }
  );

  server.tool(
    "railway_upsert_variable",
    "Create or update a single environment variable",
    {
      projectId: z.string().describe("The project ID"),
      environmentId: z.string().describe("The environment ID"),
      serviceId: z.string().describe("The service ID"),
      name: z.string().describe("Variable name"),
      value: z.string().describe("Variable value"),
    },
    async ({ projectId, environmentId, serviceId, name, value }) => {
      await gql<any>(UPSERT_VARIABLE, {
        input: { projectId, environmentId, serviceId, name, value },
      });
      return { content: [{ type: "text", text: `Variable ${name} set successfully` }] };
    }
  );

  server.tool(
    "railway_upsert_variables",
    "Create or update multiple environment variables at once",
    {
      projectId: z.string().describe("The project ID"),
      environmentId: z.string().describe("The environment ID"),
      serviceId: z.string().describe("The service ID"),
      variables: z.record(z.string()).describe("Key-value pairs of variables to set"),
    },
    async ({ projectId, environmentId, serviceId, variables }) => {
      await gql<any>(UPSERT_VARIABLES, {
        input: { projectId, environmentId, serviceId, variables },
      });
      const count = Object.keys(variables).length;
      return { content: [{ type: "text", text: `${count} variables upserted successfully` }] };
    }
  );

  server.tool(
    "railway_delete_variable",
    "Delete an environment variable",
    {
      projectId: z.string().describe("The project ID"),
      environmentId: z.string().describe("The environment ID"),
      serviceId: z.string().describe("The service ID"),
      name: z.string().describe("Variable name to delete"),
    },
    async ({ projectId, environmentId, serviceId, name }) => {
      await gql<any>(DELETE_VARIABLE, {
        input: { projectId, environmentId, serviceId, name },
      });
      return { content: [{ type: "text", text: `Variable ${name} deleted` }] };
    }
  );
}
