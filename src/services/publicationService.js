import api from './api';

export const getPublications = async () => {
  const response = await api.get('/publications');
  return response.data;
};
