import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { gql } from "../client.js";
import {
  LIST_SERVICES,
  GET_SERVICE,
  GET_SERVICE_INSTANCE,
  CREATE_SERVICE,
  UPDATE_SERVICE,
  UPDATE_SERVICE_INSTANCE,
  CONNECT_SERVICE_REPO,
  REDEPLOY_SERVICE,
  DELETE_SERVICE,
} from "../queries/services.js";

export function registerServiceTools(server: McpServer): void {
  server.tool(
    "railway_list_services",
    "List all services in a Railway project",
    { projectId: z.string().describe("The project ID") },
    async ({ projectId }) => {
      const data = await gql<any>(LIST_SERVICES, { id: projectId });
      const services = data.project.services.edges.map((e: any) => e.node);
      return { content: [{ type: "text", text: JSON.stringify(services, null, 2) }] };
    }
  );

  server.tool(
    "railway_get_service",
    "Get details of a specific service, optionally with instance info for an environment",
    {
      serviceId: z.string().describe("The service ID"),
      environmentId: z.string().optional().describe("Environment ID to get instance details"),
    },
    async ({ serviceId, environmentId }) => {
      const data = await gql<any>(GET_SERVICE, { id: serviceId });
      let result: any = data.service;
      if (environmentId) {
        const inst = await gql<any>(GET_SERVICE_INSTANCE, { serviceId, environmentId });
        result = { ...result, instance: inst.serviceInstance };
      }
      return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
    }
  );

  server.tool(
    "railway_create_service",
    "Create a new service in a Railway project. Source can be a GitHub repo, Docker image, or empty",
    {
      projectId: z.string().describe("The project ID"),
      name: z.string().describe("Service name"),
      sourceRepo: z.string().optional().describe("GitHub repo (e.g. 'username/repo')"),
      sourceImage: z.string().optional().describe("Docker image (e.g. 'redis:7-alpine')"),
    },
    async ({ projectId, name, sourceRepo, sourceImage }) => {
      const input: any = { projectId, name };
      if (sourceRepo) input.source = { repo: sourceRepo };
      else if (sourceImage) input.source = { image: sourceImage };
      const data = await gql<any>(CREATE_SERVICE, { input });
      return { content: [{ type: "text", text: JSON.stringify(data.serviceCreate, null, 2) }] };
    }
  );

  server.tool(
    "railway_update_service",
    "Update a service name or icon",
    {
      serviceId: z.string().describe("The service ID"),
      name: z.string().optional().describe("New service name"),
      icon: z.string().optional().describe("New service icon"),
    },
    async ({ serviceId, ...input }) => {
      const data = await gql<any>(UPDATE_SERVICE, { id: serviceId, input });
      return { content: [{ type: "text", text: JSON.stringify(data.serviceUpdate, null, 2) }] };
    }
  );

  server.tool(
    "railway_update_service_instance",
    "Update service instance settings like start command, replicas, healthcheck path, root directory, etc",
    {
      serviceId: z.string().describe("The service ID"),
      environmentId: z.string().describe("The environment ID"),
      startCommand: z.string().optional().describe("Start command"),
      buildCommand: z.string().optional().describe("Build command"),
      healthcheckPath: z.string().optional().describe("Healthcheck path"),
      numReplicas: z.number().optional().describe("Number of replicas"),
      rootDirectory: z.string().optional().describe("Root directory"),
      sleepApplication: z.boolean().optional().describe("Enable sleep mode"),
    },
    async ({ serviceId, environmentId, ...input }) => {
      await gql<any>(UPDATE_SERVICE_INSTANCE, { serviceId, environmentId, input });
      return { content: [{ type: "text", text: `Service instance updated successfully` }] };
    }
  );

  server.tool(
    "railway_connect_service_repo",
    "Connect a service to a GitHub repository",
    {
      serviceId: z.string().describe("The service ID"),
      repo: z.string().describe("GitHub repo (e.g. 'username/repo')"),
      branch: z.string().optional().describe("Branch name"),
    },
    async ({ serviceId, repo, branch }) => {
      const input: any = { repo };
      if (branch) input.branch = branch;
      const data = await gql<any>(CONNECT_SERVICE_REPO, { id: serviceId, input });
      return { content: [{ type: "text", text: JSON.stringify(data.serviceConnect, null, 2) }] };
    }
  );

  server.tool(
    "railway_redeploy_service",
    "Redeploy the latest deployment of a service in an environment",
    {
      serviceId: z.string().describe("The service ID"),
      environmentId: z.string().describe("The environment ID"),
    },
    async ({ serviceId, environmentId }) => {
      await gql<any>(REDEPLOY_SERVICE, { serviceId, environmentId });
      return { content: [{ type: "text", text: `Service redeployed successfully` }] };
    }
  );

  server.tool(
    "railway_delete_service",
    "Delete a service permanently",
    { serviceId: z.string().describe("The service ID to delete") },
    async ({ serviceId }) => {
      await gql<any>(DELETE_SERVICE, { id: serviceId });
      return { content: [{ type: "text", text: `Service ${serviceId} deleted successfully` }] };
    }
  );
}
