import { useState } from 'react';
import LikeButton from './LikeButton';
import CommentForm from './CommentForm';
import useAuthStore from '../store/authStore';

const CommentItem = ({ comment, postSlug, onCommentAdded, onDelete }) => {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const { user } = useAuthStore();
  const isAuthor = user?.id === comment.author?.id;
  const isAdmin = user?.role === 'admin';
  const commentId = comment.id || comment._id;

  const handleReply = () => {
    setShowReplyForm(!showReplyForm);
  };

  const handleDelete = () => {
    if (window.confirm('Delete this comment?')) {
      onDelete(commentId);
    }
  };

  return (
    <div className='pl-4 border-l-2 border-gray-200 dark:border-gray-700'>
      <div className='mb-2'>
        <div className='flex items-center gap-2 flex-wrap'>
          <span className='font-semibold'>{comment.author?.name || 'Anonymous'}</span>
          <span className='text-xs text-gray-500'>
            {new Date(comment.createdAt).toLocaleString()}
          </span>
        </div>
        <p className='mt-1'>{comment.content}</p>
        <div className='flex items-center gap-4 mt-2'>
          <LikeButton
            targetId={commentId}
            targetType='comment'
            initialLikes={comment.likesCount}
            initialLiked={comment.isLiked}
          />
          <button onClick={handleReply} className='text-xs text-gray-500 hover:text-blue-600'>
            Reply
          </button>
          {(isAuthor || isAdmin) && (
            <button onClick={handleDelete} className='text-xs text-red-500 hover:text-red-700'>
              Delete
            </button>
          )}
        </div>
      </div>
      {showReplyForm && (
        <div className='ml-6 mt-2'>
          <CommentForm
            postSlug={postSlug}
            parentId={commentId}
            onCommentAdded={() => {
              setShowReplyForm(false);
              onCommentAdded();
            }}
            placeholder='Write a reply...'
          />
        </div>
      )}
      {comment.replies && comment.replies.length > 0 && (
        <div className='ml-6 mt-2 space-y-3'>
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id || reply._id}
              comment={reply}
              postSlug={postSlug}
              onCommentAdded={onCommentAdded}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentItem;
