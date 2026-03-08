import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { gql } from "../client.js";
import {
  LIST_PROJECTS,
  GET_PROJECT,
  CREATE_PROJECT,
  UPDATE_PROJECT,
  DELETE_PROJECT,
  GET_PROJECT_MEMBERS,
} from "../queries/projects.js";

export function registerProjectTools(server: McpServer): void {
  server.tool(
    "railway_list_projects",
    "List all Railway projects accessible with current token",
    {},
    async () => {
      const data = await gql<any>(LIST_PROJECTS);
      const projects = data.projects.edges.map((e: any) => e.node);
      return { content: [{ type: "text", text: JSON.stringify(projects, null, 2) }] };
    }
  );

  server.tool(
    "railway_get_project",
    "Get details of a specific Railway project including services and environments",
    { projectId: z.string().describe("The project ID") },
    async ({ projectId }) => {
      const data = await gql<any>(GET_PROJECT, { id: projectId });
      return { content: [{ type: "text", text: JSON.stringify(data.project, null, 2) }] };
    }
  );

  server.tool(
    "railway_create_project",
    "Create a new Railway project",
    {
      name: z.string().describe("Project name"),
      description: z.string().optional().describe("Project description"),
    },
    async (args) => {
      const data = await gql<any>(CREATE_PROJECT, { input: { name: args.name, description: args.description } });
      return { content: [{ type: "text", text: JSON.stringify(data.projectCreate, null, 2) }] };
    }
  );

  server.tool(
    "railway_update_project",
    "Update a Railway project name or description",
    {
      projectId: z.string().describe("The project ID"),
      name: z.string().optional().describe("New project name"),
      description: z.string().optional().describe("New project description"),
    },
    async ({ projectId, ...input }) => {
      const data = await gql<any>(UPDATE_PROJECT, { id: projectId, input });
      return { content: [{ type: "text", text: JSON.stringify(data.projectUpdate, null, 2) }] };
    }
  );

  server.tool(
    "railway_delete_project",
    "Delete a Railway project permanently",
    { projectId: z.string().describe("The project ID to delete") },
    async ({ projectId }) => {
      await gql<any>(DELETE_PROJECT, { id: projectId });
      return { content: [{ type: "text", text: `Project ${projectId} deleted successfully` }] };
    }
  );

  server.tool(
    "railway_get_project_members",
    "List members of a Railway project",
    { projectId: z.string().describe("The project ID") },
    async ({ projectId }) => {
      const data = await gql<any>(GET_PROJECT_MEMBERS, { projectId });
      const members = data.projectMembers.edges.map((e: any) => e.node);
      return { content: [{ type: "text", text: JSON.stringify(members, null, 2) }] };
    }
  );
}
