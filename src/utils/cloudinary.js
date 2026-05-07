export const getOptimizedImage = (url, width = 400, height = 300, fit = 'crop') => {
  if (!url) return '';
  // Check if URL is from Cloudinary
  if (url.includes('res.cloudinary.com')) {
    // Insert transformation parameters
    const parts = url.split('/upload/');
    if (parts.length === 2) {
      return `${parts[0]}/upload/w_${width},h_${height},c_${fit}/${parts[1]}`;
    }
  }
  return url;
};
