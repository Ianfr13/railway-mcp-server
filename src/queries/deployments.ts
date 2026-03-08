export const LIST_DEPLOYMENTS = `
  query deployments($input: DeploymentListInput!, $first: Int, $after: String) {
    deployments(input: $input, first: $first, after: $after) {
      edges {
        node {
          id
          status
          createdAt
          updatedAt
          staticUrl
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

export const GET_DEPLOYMENT = `
  query deployment($id: String!) {
    deployment(id: $id) {
      id
      status
      createdAt
      updatedAt
      staticUrl
      canRedeploy
      canRollback
    }
  }
`;

export const GET_BUILD_LOGS = `
  query buildLogs($deploymentId: String!, $limit: Int) {
    buildLogs(deploymentId: $deploymentId, limit: $limit) {
      timestamp
      message
    }
  }
`;

export const GET_DEPLOYMENT_LOGS = `
  query deploymentLogs($deploymentId: String!, $limit: Int) {
    deploymentLogs(deploymentId: $deploymentId, limit: $limit) {
      timestamp
      message
      severity
    }
  }
`;

export const DEPLOY_SERVICE = `
  mutation serviceInstanceDeploy($serviceId: String!, $environmentId: String!) {
    serviceInstanceDeploy(serviceId: $serviceId, environmentId: $environmentId)
  }
`;

export const REDEPLOY = `
  mutation deploymentRedeploy($id: String!) {
    deploymentRedeploy(id: $id) {
      id
      status
    }
  }
`;

export const RESTART_DEPLOYMENT = `
  mutation deploymentRestart($id: String!) {
    deploymentRestart(id: $id)
  }
`;

export const ROLLBACK_DEPLOYMENT = `
  mutation deploymentRollback($id: String!) {
    deploymentRollback(id: $id)
  }
`;

export const STOP_DEPLOYMENT = `
  mutation deploymentStop($id: String!) {
    deploymentStop(id: $id)
  }
`;

export const CANCEL_DEPLOYMENT = `
  mutation deploymentCancel($id: String!) {
    deploymentCancel(id: $id)
  }
`;
