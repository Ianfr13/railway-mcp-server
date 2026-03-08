export const LIST_ENVIRONMENTS = `
  query environments($projectId: String!, $isEphemeral: Boolean) {
    environments(projectId: $projectId, isEphemeral: $isEphemeral) {
      edges {
        node {
          id
          name
          createdAt
        }
      }
    }
  }
`;

export const GET_ENVIRONMENT = `
  query environment($id: String!) {
    environment(id: $id) {
      id
      name
      createdAt
      updatedAt
    }
  }
`;

export const CREATE_ENVIRONMENT = `
  mutation environmentCreate($input: EnvironmentCreateInput!) {
    environmentCreate(input: $input) {
      id
      name
    }
  }
`;

export const RENAME_ENVIRONMENT = `
  mutation environmentRename($id: String!, $input: EnvironmentRenameInput!) {
    environmentRename(id: $id, input: $input)
  }
`;

export const DELETE_ENVIRONMENT = `
  mutation environmentDelete($id: String!) {
    environmentDelete(id: $id)
  }
`;
