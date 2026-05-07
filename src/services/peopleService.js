import api from './api';

export const getPeople = async () => {
  const response = await api.get('/people');
  return response.data;
};
