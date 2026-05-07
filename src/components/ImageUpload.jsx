import { useState } from 'react';
import Button from './Button';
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
      <label className='cursor-pointer'>
        <Button variant='secondary' disabled={uploading}>
          {uploading ? 'Uploading...' : buttonText}
        </Button>
        <input type='file' accept='image/*' onChange={handleFileChange} className='hidden' />
      </label>
    </div>
  );
};

export default ImageUpload;
