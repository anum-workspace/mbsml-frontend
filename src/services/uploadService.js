import api from './api';

// Upload any file to Cloudinary via backend endpoint
export const uploadFile = async (file, folder = 'mbsml') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('folder', folder);
  const response = await api.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data.url;
};

// Upload avatar specifically
export const uploadAvatar = async (file) => {
  return uploadFile(file, 'avatars');
};

// Upload post featured image
export const uploadPostImage = async (file) => {
  return uploadFile(file, 'posts');
};
