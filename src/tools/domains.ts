import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { gql } from "../client.js";
import {
  LIST_DOMAINS,
  CREATE_SERVICE_DOMAIN,
  CREATE_CUSTOM_DOMAIN,
  CHECK_DOMAIN_AVAILABILITY,
  DELETE_SERVICE_DOMAIN,
  DELETE_CUSTOM_DOMAIN,
} from "../queries/domains.js";

export function registerDomainTools(server: McpServer): void {
  server.tool(
    "railway_list_domains",
    "List all domains (service and custom) for a service in an environment",
    {
      serviceId: z.string().describe("The service ID"),
      environmentId: z.string().describe("The environment ID"),
    },
    async ({ serviceId, environmentId }) => {
      const data = await gql<any>(LIST_DOMAINS, { serviceId, environmentId });
      return { content: [{ type: "text", text: JSON.stringify(data.serviceInstance.domains, null, 2) }] };
    }
  );

  server.tool(
    "railway_create_service_domain",
    "Generate a Railway-provided *.railway.app domain for a service",
    {
      serviceId: z.string().describe("The service ID"),
      environmentId: z.string().describe("The environment ID"),
    },
    async ({ serviceId, environmentId }) => {
      const data = await gql<any>(CREATE_SERVICE_DOMAIN, {
        input: { serviceId, environmentId },
      });
      return { content: [{ type: "text", text: JSON.stringify(data.serviceDomainCreate, null, 2) }] };
    }
  );

  server.tool(
    "railway_create_custom_domain",
    "Add a custom domain to a service (requires DNS configuration)",
    {
      projectId: z.string().describe("The project ID"),
      environmentId: z.string().describe("The environment ID"),
      serviceId: z.string().describe("The service ID"),
      domain: z.string().describe("Custom domain (e.g. 'api.example.com')"),
    },
    async ({ projectId, environmentId, serviceId, domain }) => {
      const data = await gql<any>(CREATE_CUSTOM_DOMAIN, {
        input: { projectId, environmentId, serviceId, domain },
      });
      return { content: [{ type: "text", text: JSON.stringify(data.customDomainCreate, null, 2) }] };
    }
  );

  server.tool(
    "railway_check_domain_availability",
    "Check if a custom domain is available to be added",
    { domain: z.string().describe("Domain to check (e.g. 'api.example.com')") },
    async ({ domain }) => {
      const data = await gql<any>(CHECK_DOMAIN_AVAILABILITY, { domain });
      const available = data.customDomainAvailable;
      return { content: [{ type: "text", text: available ? `Domain ${domain} is available` : `Domain ${domain} is NOT available` }] };
    }
  );

  server.tool(
    "railway_delete_domain",
    "Delete a service domain or custom domain by its ID. Use railway_list_domains to find the domain ID first",
    {
      domainId: z.string().describe("The domain ID to delete"),
      isCustomDomain: z.boolean().optional().default(false).describe("Set to true if this is a custom domain (not *.railway.app)"),
    },
    async ({ domainId, isCustomDomain }) => {
      if (isCustomDomain) {
        await gql<any>(DELETE_CUSTOM_DOMAIN, { id: domainId });
      } else {
        await gql<any>(DELETE_SERVICE_DOMAIN, { id: domainId });
      }
      return { content: [{ type: "text", text: `Domain ${domainId} deleted` }] };
    }
  );
}
