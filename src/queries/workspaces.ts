export const GET_WORKSPACE = `
  query workspace($id: String!) {
    workspace(id: $id) {
      id
      name
      createdAt
    }
  }
`;
