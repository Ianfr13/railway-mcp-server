import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { gql } from "../client.js";
import {
  LIST_DEPLOYMENTS,
  GET_DEPLOYMENT,
  GET_BUILD_LOGS,
  GET_DEPLOYMENT_LOGS,
  DEPLOY_SERVICE,
  REDEPLOY,
  RESTART_DEPLOYMENT,
  ROLLBACK_DEPLOYMENT,
  STOP_DEPLOYMENT,
  CANCEL_DEPLOYMENT,
} from "../queries/deployments.js";

export function registerDeploymentTools(server: McpServer): void {
  server.tool(
    "railway_list_deployments",
    "List recent deployments for a service in a project",
    {
      projectId: z.string().describe("The project ID"),
      serviceId: z.string().describe("The service ID"),
      limit: z.number().optional().default(10).describe("Number of deployments to return (default 10)"),
    },
    async ({ projectId, serviceId, limit }) => {
      const data = await gql<any>(LIST_DEPLOYMENTS, {
        input: { projectId, serviceId },
        first: limit,
      });
      const deployments = data.deployments.edges.map((e: any) => e.node);
      return { content: [{ type: "text", text: JSON.stringify(deployments, null, 2) }] };
    }
  );

  server.tool(
    "railway_get_deployment",
    "Get details of a specific deployment",
    { deploymentId: z.string().describe("The deployment ID") },
    async ({ deploymentId }) => {
      const data = await gql<any>(GET_DEPLOYMENT, { id: deploymentId });
      return { content: [{ type: "text", text: JSON.stringify(data.deployment, null, 2) }] };
    }
  );

  server.tool(
    "railway_get_deployment_logs",
    "Get build logs for a deployment",
    {
      deploymentId: z.string().describe("The deployment ID"),
      limit: z.number().optional().default(100).describe("Max lines to return"),
    },
    async ({ deploymentId, limit }) => {
      const data = await gql<any>(GET_BUILD_LOGS, { deploymentId, limit });
      const logs = (data.buildLogs || []).map((l: any) => `[${l.timestamp}] ${l.message}`).join("\n");
      return { content: [{ type: "text", text: logs || "No build logs found" }] };
    }
  );

  server.tool(
    "railway_get_runtime_logs",
    "Get runtime logs for a deployment",
    {
      deploymentId: z.string().describe("The deployment ID"),
      limit: z.number().optional().default(100).describe("Max lines to return"),
    },
    async ({ deploymentId, limit }) => {
      const data = await gql<any>(GET_DEPLOYMENT_LOGS, { deploymentId, limit });
      const logs = (data.deploymentLogs || []).map((l: any) => `[${l.severity}] [${l.timestamp}] ${l.message}`).join("\n");
      return { content: [{ type: "text", text: logs || "No runtime logs found" }] };
    }
  );

  server.tool(
    "railway_deploy_service",
    "Trigger a new deployment for a service in an environment",
    {
      serviceId: z.string().describe("The service ID"),
      environmentId: z.string().describe("The environment ID"),
    },
    async ({ serviceId, environmentId }) => {
      await gql<any>(DEPLOY_SERVICE, { serviceId, environmentId });
      return { content: [{ type: "text", text: `Deployment triggered for service ${serviceId}` }] };
    }
  );

  server.tool(
    "railway_redeploy",
    "Redeploy an existing deployment",
    { deploymentId: z.string().describe("The deployment ID to redeploy") },
    async ({ deploymentId }) => {
      const data = await gql<any>(REDEPLOY, { id: deploymentId });
      return { content: [{ type: "text", text: JSON.stringify(data.deploymentRedeploy, null, 2) }] };
    }
  );

  server.tool(
    "railway_restart_deployment",
    "Restart a running deployment without rebuilding",
    { deploymentId: z.string().describe("The deployment ID to restart") },
    async ({ deploymentId }) => {
      await gql<any>(RESTART_DEPLOYMENT, { id: deploymentId });
      return { content: [{ type: "text", text: `Deployment ${deploymentId} restarted` }] };
    }
  );

  server.tool(
    "railway_rollback_deployment",
    "Rollback to a previous deployment",
    { deploymentId: z.string().describe("The deployment ID to rollback to") },
    async ({ deploymentId }) => {
      await gql<any>(ROLLBACK_DEPLOYMENT, { id: deploymentId });
      return { content: [{ type: "text", text: `Rolled back to deployment ${deploymentId}` }] };
    }
  );

  server.tool(
    "railway_stop_deployment",
    "Stop a running deployment",
    { deploymentId: z.string().describe("The deployment ID to stop") },
    async ({ deploymentId }) => {
      await gql<any>(STOP_DEPLOYMENT, { id: deploymentId });
      return { content: [{ type: "text", text: `Deployment ${deploymentId} stopped` }] };
    }
  );

  server.tool(
    "railway_cancel_deployment",
    "Cancel a deployment that is building or deploying",
    { deploymentId: z.string().describe("The deployment ID to cancel") },
    async ({ deploymentId }) => {
      await gql<any>(CANCEL_DEPLOYMENT, { id: deploymentId });
      return { content: [{ type: "text", text: `Deployment ${deploymentId} cancelled` }] };
    }
  );
}
