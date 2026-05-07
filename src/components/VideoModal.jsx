import { useEffect, useRef } from 'react';

const VideoModal = ({ tutorial, onClose }) => {
  const modalRef = useRef();

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (modalRef.current === e.target) onClose();
  };

  if (!tutorial) return null;

  const embedUrl = `https://www.youtube.com/embed/${tutorial.youtubeId}?rel=0&modestbranding=1&autoplay=1`;

  return (
    <div
      ref={modalRef}
      className='fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4'
      onClick={handleBackdropClick}>
      <div className='bg-white dark:bg-gray-800 rounded-lg max-w-3xl w-full'>
        <div className='flex justify-between items-center p-4 border-b'>
          <h2 className='text-xl font-bold'>{tutorial.title}</h2>
          <button onClick={onClose} className='text-gray-500 hover:text-gray-700 text-2xl'>
            &times;
          </button>
        </div>
        <div className='aspect-w-16 aspect-h-9'>
          <iframe
            className='w-full h-full'
            src={embedUrl}
            title={tutorial.title}
            frameBorder='0'
            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
            allowFullScreen
          />
        </div>
        <div className='p-4'>
          <p className='text-gray-600 dark:text-gray-300'>{tutorial.description}</p>
          {tutorial.playlist && (
            <p className='text-sm text-gray-500 mt-2'>Playlist: {tutorial.playlist}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
