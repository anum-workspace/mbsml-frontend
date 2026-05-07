const TutorialCard = ({ tutorial, onClick }) => {
  const thumbnailUrl = `https://img.youtube.com/vi/${tutorial.youtubeId}/maxresdefault.jpg`;

  return (
    <div
      onClick={() => onClick(tutorial)}
      className='bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition'>
      <img
        src={thumbnailUrl}
        alt={tutorial.title}
        className='w-full h-48 object-cover'
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/480x360?text=No+Thumbnail';
        }}
      />
      <div className='p-4'>
        <h3 className='font-semibold text-lg mb-1'>{tutorial.title}</h3>
        <p className='text-gray-600 dark:text-gray-300 text-sm mb-2'>{tutorial.description}</p>
        <div className='flex flex-wrap gap-1'>
          {tutorial.tags?.map((tag) => (
            <span
              key={tag}
              className='text-xs bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded-full'>
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TutorialCard;
