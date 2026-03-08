import { GraphQLClient } from "graphql-request";

const RAILWAY_API_URL = "https://backboard.railway.com/graphql/v2";

let client: GraphQLClient | null = null;

export function getToken(): string {
  const token = process.env.RAILWAY_API_TOKEN;
  if (!token) {
    throw new Error(
      "RAILWAY_API_TOKEN environment variable is required. " +
        "Create one at https://railway.com/account/tokens"
    );
  }
  return token;
}

function isProjectToken(token: string): boolean {
  // Project tokens are UUIDs, account/workspace tokens start with a prefix
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(token);
}

export function getClient(): GraphQLClient {
  if (client) return client;

  const token = getToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (isProjectToken(token)) {
    headers["Project-Access-Token"] = token;
  } else {
    headers["Authorization"] = `Bearer ${token}`;
  }

  client = new GraphQLClient(RAILWAY_API_URL, { headers });
  return client;
}

export async function gql<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const c = getClient();
  return c.request<T>(query, variables);
}
