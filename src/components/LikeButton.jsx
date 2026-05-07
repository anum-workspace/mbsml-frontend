import { useState } from 'react';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

const LikeButton = ({
  targetId,
  targetType = 'post',
  initialLikes = 0,
  initialLiked = false,
  onLike,
}) => {
  const { isAuthenticated } = useAuthStore();
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(initialLiked);
  const [loading, setLoading] = useState(false);

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to like');
      return;
    }
    if (!targetId) {
      toast.error(`Missing ${targetType} id`);
      return;
    }

    setLoading(true);
    // Optimistic update
    const newLiked = !liked;
    const newLikes = newLiked ? likes + 1 : likes - 1;
    setLiked(newLiked);
    setLikes(newLikes);
    try {
      if (targetType === 'post') {
        const { likePost } = await import('../services/postService');
        const result = await likePost(targetId);
        if (result?.likesCount !== undefined) setLikes(result.likesCount);
        if (result?.liked !== undefined) setLiked(result.liked);
      } else {
        const { likeComment } = await import('../services/commentService');
        const result = await likeComment(targetId);
        if (result?.likesCount !== undefined) setLikes(result.likesCount);
        if (result?.liked !== undefined) setLiked(result.liked);
      }
      if (onLike) onLike(newLiked, newLikes);
    } catch (error) {
      // Revert on error
      setLiked(liked);
      setLikes(likes);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleLike}
      disabled={loading}
      className={`flex items-center gap-1 transition-colors ${liked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}>
      <svg
        className='w-5 h-5'
        fill={liked ? 'currentColor' : 'none'}
        stroke='currentColor'
        viewBox='0 0 24 24'>
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth={1.5}
          d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
        />
      </svg>
      <span>{likes}</span>
    </button>
  );
};

export default LikeButton;
