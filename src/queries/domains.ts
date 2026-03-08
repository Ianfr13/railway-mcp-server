export const LIST_DOMAINS = `
  query serviceInstance($serviceId: String!, $environmentId: String!) {
    serviceInstance(serviceId: $serviceId, environmentId: $environmentId) {
      domains {
        serviceDomains {
          id
          domain
        }
        customDomains {
          id
          domain
          status {
            dnsRecords {
              hostlabel
              requiredValue
              status
            }
            certificateStatus
          }
        }
      }
    }
  }
`;

export const CREATE_SERVICE_DOMAIN = `
  mutation serviceDomainCreate($input: ServiceDomainCreateInput!) {
    serviceDomainCreate(input: $input) {
      id
      domain
    }
  }
`;

export const CREATE_CUSTOM_DOMAIN = `
  mutation customDomainCreate($input: CustomDomainCreateInput!) {
    customDomainCreate(input: $input) {
      id
      domain
      status {
        dnsRecords {
          hostlabel
          requiredValue
          status
        }
      }
    }
  }
`;

export const CHECK_DOMAIN_AVAILABILITY = `
  query customDomainAvailable($domain: String!) {
    customDomainAvailable(domain: $domain)
  }
`;

export const DELETE_SERVICE_DOMAIN = `
  mutation serviceDomainDelete($id: String!) {
    serviceDomainDelete(id: $id)
  }
`;

export const DELETE_CUSTOM_DOMAIN = `
  mutation customDomainDelete($id: String!) {
    customDomainDelete(id: $id)
  }
`;
