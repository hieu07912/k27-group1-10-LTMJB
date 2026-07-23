import client from './client';

export const updateProfileApi = (data) => {
  return client.put('/users/my', data);
};
