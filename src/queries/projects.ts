export const LIST_PROJECTS = `
  query projects {
    projects {
      edges {
        node {
          id
          name
          description
          createdAt
          updatedAt
          environments {
            edges {
              node { id name }
            }
          }
          services {
            edges {
              node { id name }
            }
          }
        }
      }
    }
  }
`;

export const GET_PROJECT = `
  query project($id: String!) {
    project(id: $id) {
      id
      name
      description
      createdAt
      updatedAt
      environments {
        edges {
          node { id name }
        }
      }
      services {
        edges {
          node { id name icon }
        }
      }
    }
  }
`;

export const CREATE_PROJECT = `
  mutation projectCreate($input: ProjectCreateInput!) {
    projectCreate(input: $input) {
      id
      name
    }
  }
`;

export const UPDATE_PROJECT = `
  mutation projectUpdate($id: String!, $input: ProjectUpdateInput!) {
    projectUpdate(id: $id, input: $input) {
      id
      name
    }
  }
`;

export const DELETE_PROJECT = `
  mutation projectDelete($id: String!) {
    projectDelete(id: $id)
  }
`;

export const GET_PROJECT_MEMBERS = `
  query projectMembers($projectId: String!) {
    projectMembers(projectId: $projectId) {
      edges {
        node {
          id
          role
          user {
            name
            email
          }
        }
      }
    }
  }
`;
