import { useState } from 'react';
import Button from './Button';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

const CommentForm = ({
  postSlug,
  parentId = null,
  onCommentAdded,
  placeholder = 'Write a comment...',
}) => {
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { isAuthenticated } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please login to comment');
      return;
    }
    if (!content.trim()) return;
    setSubmitting(true);
    try {
      const { addComment } = await import('../services/commentService');
      await addComment(postSlug, content, parentId);
      setContent('');
      if (onCommentAdded) onCommentAdded();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className='mt-3'>
      <textarea
        rows={3}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={placeholder}
        className='w-full border rounded-md p-2 dark:bg-gray-800 dark:border-gray-700'
      />
      <div className='flex justify-end mt-2'>
        <Button type='submit' disabled={submitting} className='text-sm py-1 px-3'>
          {submitting ? 'Posting...' : 'Post Comment'}
        </Button>
      </div>
    </form>
  );
};

export default CommentForm;
