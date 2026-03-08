export const LIST_VOLUMES = `
  query project($id: String!) {
    project(id: $id) {
      volumes {
        edges {
          node {
            id
            name
            createdAt
          }
        }
      }
    }
  }
`;

export const CREATE_VOLUME = `
  mutation volumeCreate($input: VolumeCreateInput!) {
    volumeCreate(input: $input) {
      id
      name
    }
  }
`;

export const CREATE_VOLUME_BACKUP = `
  mutation backupCreate($input: BackupCreateInput!) {
    backupCreate(input: $input) {
      id
      createdAt
    }
  }
`;

export const DELETE_VOLUME = `
  mutation volumeDelete($volumeId: String!) {
    volumeDelete(volumeId: $volumeId)
  }
`;
