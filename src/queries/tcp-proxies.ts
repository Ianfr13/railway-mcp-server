export const LIST_TCP_PROXIES = `
  query tcpProxies($serviceId: String!, $environmentId: String!) {
    tcpProxies(serviceId: $serviceId, environmentId: $environmentId) {
      id
      domain
      proxyPort
      applicationPort
    }
  }
`;
