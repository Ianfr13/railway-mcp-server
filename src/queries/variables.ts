export const GET_VARIABLES = `
  query variables($projectId: String!, $environmentId: String!, $serviceId: String!) {
    variables(projectId: $projectId, environmentId: $environmentId, serviceId: $serviceId)
  }
`;

export const UPSERT_VARIABLE = `
  mutation variableUpsert($input: VariableUpsertInput!) {
    variableUpsert(input: $input)
  }
`;

export const UPSERT_VARIABLES = `
  mutation variableCollectionUpsert($input: VariableCollectionUpsertInput!) {
    variableCollectionUpsert(input: $input)
  }
`;

export const DELETE_VARIABLE = `
  mutation variableDelete($input: VariableDeleteInput!) {
    variableDelete(input: $input)
  }
`;
