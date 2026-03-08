import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { gql } from "../client.js";
import {
  LIST_VOLUMES,
  CREATE_VOLUME,
  CREATE_VOLUME_BACKUP,
  DELETE_VOLUME,
} from "../queries/volumes.js";

export function registerVolumeTools(server: McpServer): void {
  server.tool(
    "railway_list_volumes",
    "List all volumes in a Railway project",
    { projectId: z.string().describe("The project ID") },
    async ({ projectId }) => {
      const data = await gql<any>(LIST_VOLUMES, { id: projectId });
      const volumes = data.project.volumes.edges.map((e: any) => e.node);
      return { content: [{ type: "text", text: JSON.stringify(volumes, null, 2) }] };
    }
  );

  server.tool(
    "railway_create_volume",
    "Create a volume attached to a service",
    {
      projectId: z.string().describe("The project ID"),
      serviceId: z.string().describe("The service ID"),
      environmentId: z.string().describe("The environment ID"),
      mountPath: z.string().describe("Mount path (e.g. '/data')"),
    },
    async ({ projectId, serviceId, environmentId, mountPath }) => {
      const data = await gql<any>(CREATE_VOLUME, {
        input: { projectId, serviceId, environmentId, mountPath },
      });
      return { content: [{ type: "text", text: JSON.stringify(data.volumeCreate, null, 2) }] };
    }
  );

  server.tool(
    "railway_create_volume_backup",
    "Create a backup of a volume",
    { volumeId: z.string().describe("The volume ID") },
    async ({ volumeId }) => {
      const data = await gql<any>(CREATE_VOLUME_BACKUP, { input: { volumeId } });
      return { content: [{ type: "text", text: JSON.stringify(data.backupCreate, null, 2) }] };
    }
  );

  server.tool(
    "railway_delete_volume",
    "Delete a volume permanently",
    { volumeId: z.string().describe("The volume ID to delete") },
    async ({ volumeId }) => {
      await gql<any>(DELETE_VOLUME, { volumeId });
      return { content: [{ type: "text", text: `Volume ${volumeId} deleted` }] };
    }
  );
}
