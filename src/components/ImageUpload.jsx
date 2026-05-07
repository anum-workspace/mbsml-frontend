import { useState } from 'react';
import { uploadFile } from '../services/uploadService';
import toast from 'react-hot-toast';

const ImageUpload = ({
  onUpload,
  folder = 'mbsml',
  buttonText = 'Upload Image',
  className = '',
}) => {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }
    setUploading(true);
    try {
      const url = await uploadFile(file, folder);
      if (onUpload) onUpload(url);
      toast.success('Image uploaded');
    } catch (err) {
      toast.error(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={className}>
      <label
        className={`inline-flex cursor-pointer px-4 py-2 rounded-md font-medium transition-colors bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600 ${
          uploading ? 'opacity-60 pointer-events-none' : ''
        }`}>
          {uploading ? 'Uploading...' : buttonText}
        <input type='file' accept='image/*' onChange={handleFileChange} className='hidden' />
      </label>
    </div>
  );
};

export default ImageUpload;
