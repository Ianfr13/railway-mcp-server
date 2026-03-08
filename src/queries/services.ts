export const LIST_SERVICES = `
  query project($id: String!) {
    project(id: $id) {
      services {
        edges {
          node {
            id
            name
            icon
            createdAt
            updatedAt
          }
        }
      }
    }
  }
`;

export const GET_SERVICE = `
  query service($id: String!) {
    service(id: $id) {
      id
      name
      icon
      createdAt
      updatedAt
    }
  }
`;

export const GET_SERVICE_INSTANCE = `
  query serviceInstance($serviceId: String!, $environmentId: String!) {
    serviceInstance(serviceId: $serviceId, environmentId: $environmentId) {
      id
      serviceId
      environmentId
      startCommand
      healthcheckPath
      numReplicas
      domains {
        serviceDomains { domain }
        customDomains { domain status { dnsRecords { status } } }
      }
      latestDeployment {
        id
        status
        createdAt
      }
    }
  }
`;

export const CREATE_SERVICE = `
  mutation serviceCreate($input: ServiceCreateInput!) {
    serviceCreate(input: $input) {
      id
      name
    }
  }
`;

export const UPDATE_SERVICE = `
  mutation serviceUpdate($id: String!, $input: ServiceUpdateInput!) {
    serviceUpdate(id: $id, input: $input) {
      id
      name
    }
  }
`;

export const UPDATE_SERVICE_INSTANCE = `
  mutation serviceInstanceUpdate($serviceId: String!, $environmentId: String!, $input: ServiceInstanceUpdateInput!) {
    serviceInstanceUpdate(serviceId: $serviceId, environmentId: $environmentId, input: $input)
  }
`;

export const CONNECT_SERVICE_REPO = `
  mutation serviceConnect($id: String!, $input: ServiceConnectInput!) {
    serviceConnect(id: $id, input: $input) {
      id
      name
    }
  }
`;

export const REDEPLOY_SERVICE = `
  mutation serviceInstanceRedeploy($serviceId: String!, $environmentId: String!) {
    serviceInstanceRedeploy(serviceId: $serviceId, environmentId: $environmentId)
  }
`;

export const DELETE_SERVICE = `
  mutation serviceDelete($id: String!) {
    serviceDelete(id: $id)
  }
`;
