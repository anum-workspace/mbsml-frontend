import { useNavigate } from 'react-router-dom';
import { FaRegComment } from 'react-icons/fa';
import LikeButton from './LikeButton';
import { getOptimizedImage } from '../utils/cloudinary';

const PostCard = ({ post }) => {
  const navigate = useNavigate();
  const postId = post.id || post._id;
  const postUrl = `/posts/${post.slug}`;
  const publishedDate = post.publishedAt || post.createdAt;

  const openPost = () => {
    if (post.slug) navigate(postUrl);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openPost();
    }
  };

  return (
    <article
      onClick={openPost}
      onKeyDown={handleKeyDown}
      role='link'
      tabIndex={0}
      className='bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500'>
      <h2 className='text-xl font-semibold mb-2'>
        <span className='hover:text-blue-600'>
          {post.title}
        </span>
        {post.status === 'draft' && (
          <span className='ml-2 text-xs bg-yellow-200 text-yellow-800 px-2 py-0.5 rounded-full'>
            Draft
          </span>
        )}
      </h2>
      {post.featuredImage && (
        <img
          src={getOptimizedImage(post.featuredImage, 400, 200)}
          alt={post.title}
          className='w-full h-48 object-cover rounded-md mb-4'
        />
      )}
      <p className='text-gray-600 dark:text-gray-300 mb-4'>{post.excerpt}</p>
      <div className='flex justify-between items-center text-sm text-gray-500'>
        <span>By {post.author?.name || 'Unknown'}</span>
        <span>{publishedDate ? new Date(publishedDate).toLocaleDateString() : 'Draft'}</span>
      </div>
      <div
        className='flex items-center gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700'
        onClick={(e) => e.stopPropagation()}>
        <LikeButton
          targetId={postId}
          targetType='post'
          initialLikes={post.likesCount || 0}
          initialLiked={post.isLiked || false}
        />
        <button
          type='button'
          onClick={openPost}
          className='flex items-center gap-1 text-gray-500 hover:text-blue-600 transition-colors'>
          <FaRegComment className='w-4 h-4' />
          <span>{post.commentsCount || 0}</span>
        </button>
      </div>
    </article>
  );
};

export default PostCard;
