import api from './api';

export const getSoftware = async () => {
  const response = await api.get('/software');
  return response.data;
};
