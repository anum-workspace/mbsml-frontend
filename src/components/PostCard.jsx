import { Link } from 'react-router-dom';
import { getOptimizedImage } from '../utils/cloudinary';

const PostCard = ({ post }) => {
  return (
    <div className='bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition'>
      <h2 className='text-xl font-semibold mb-2'>
        <Link to={`/posts/${post.slug}`} className='hover:text-blue-600'>
          {post.title}
        </Link>
        {post.status === 'draft' && (
          <span className='ml-2 text-xs bg-yellow-200 text-yellow-800 px-2 py-0.5 rounded-full'>
            Draft
          </span>
        )}
      </h2>
      <img src={getOptimizedImage(post.featuredImage, 400, 200)} alt={post.title} className="w-full h-48 object-cover" />
      <p className='text-gray-600 dark:text-gray-300 mb-4'>{post.excerpt}</p>
      <div className='flex justify-between items-center text-sm text-gray-500'>
        <span>By {post.author?.name || 'Unknown'}</span>
        <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
};

export default PostCard;
