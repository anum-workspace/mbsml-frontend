import { useEffect, useRef, useCallback } from 'react';
import useCommentStore from '../store/commentStore';
import CommentForm from './CommentForm';
import CommentItem from './CommentItem';
import Spinner from './Spinner';

const CommentSection = ({ postSlug }) => {
  const { comments, loading, pagination, fetchComments, deleteComment, clearComments } =
    useCommentStore();
  const observerRef = useRef();
  const lastCommentRef = useRef(null);

  const loadMore = useCallback(() => {
    if (!loading && pagination.page < pagination.pages) {
      fetchComments(postSlug, pagination.page + 1);
    }
  }, [loading, pagination.page, pagination.pages, fetchComments, postSlug]);

  useEffect(() => {
    fetchComments(postSlug);
    return () => clearComments();
  }, [postSlug, fetchComments, clearComments]);

  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();
    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && pagination.page < pagination.pages) {
          loadMore();
        }
      },
      { threshold: 0.5 },
    );
    if (lastCommentRef.current) observerRef.current.observe(lastCommentRef.current);
    return () => observerRef.current?.disconnect();
  }, [comments, pagination.page, pagination.pages, loadMore]);

  const handleCommentAdded = () => {
    // After adding a comment, reset to first page to see it
    fetchComments(postSlug, 1);
  };

  const handleDelete = async (commentId) => {
    if (!commentId) return;
    await deleteComment(commentId);
    fetchComments(postSlug, 1);
  };

  if (loading && comments.length === 0) return <Spinner />;

  return (
    <div className='mt-8 border-t pt-6'>
      <h3 className='text-xl font-semibold mb-4'>Comments ({pagination.total})</h3>
      <CommentForm postSlug={postSlug} onCommentAdded={handleCommentAdded} />
      <div className='mt-6 space-y-4'>
        {comments.length === 0 ? (
          <p className='text-gray-500 text-center'>No comments yet. Be the first!</p>
        ) : (
          comments.map((comment, index) => (
            <div
              key={comment.id || comment._id}
              ref={index === comments.length - 1 ? lastCommentRef : null}>
              <CommentItem
                comment={comment}
                postSlug={postSlug}
                onCommentAdded={handleCommentAdded}
                onDelete={handleDelete}
              />
            </div>
          ))
        )}
        {loading && <Spinner />}
        {pagination.page >= pagination.pages && comments.length > 0 && (
          <p className='text-center text-gray-500 text-sm py-4'>End of comments</p>
        )}
      </div>
    </div>
  );
};

export default CommentSection;
