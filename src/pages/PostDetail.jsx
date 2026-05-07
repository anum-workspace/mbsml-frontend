import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import usePostStore from '../store/postStore';
import useAuthStore from '../store/authStore';
import MarkdownRenderer from '../components/MarkdownRenderer';
import CopyLinkButton from '../components/CopyLinkButton';
import Button from '../components/Button';
import Spinner from '../components/Spinner';
import toast from 'react-hot-toast';
import LikeButton from '../components/LikeButton';
import CommentSection from '../components/CommentSection';

const PostDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { currentPost, loading, error, fetchPostBySlug, deletePost, clearCurrentPost } =
    usePostStore();
  const { user, isAuthenticated } = useAuthStore();
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchPostBySlug(slug).catch((err) => {
      toast.error(err.message || 'Unable to load post');
    });
    return () => clearCurrentPost();
  }, [slug, fetchPostBySlug, clearCurrentPost]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    setDeleting(true);
    try {
      await deletePost(currentPost.id || currentPost._id);
      toast.success('Post deleted');
      navigate('/posts');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  const canEdit =
    isAuthenticated && (user?.role === 'admin' || user?.id === currentPost?.author?.id);

  if (loading) return <Spinner />;
  if (!currentPost) {
    return (
      <div className='container mx-auto px-4 py-10 text-center'>
        <p className='text-lg font-medium'>Post not found</p>
        {error && <p className='text-sm text-gray-500 mt-2'>{error}</p>}
        <Link to='/posts' className='text-blue-600 inline-block mt-4'>
          Back to posts
        </Link>
      </div>
    );
  }

  const postId = currentPost.id || currentPost._id;

  return (
    <div className='container mx-auto px-4 py-8 max-w-4xl'>
      <div className='flex justify-between items-start mb-4'>
        <h1 className='text-4xl font-bold'>{currentPost.title}</h1>
        <CopyLinkButton url={window.location.href} />
      </div>

      <div className='flex flex-wrap gap-2 mb-4'>
        {currentPost.tags?.map((tag) => (
          <Link
            key={tag}
            to={`/posts?tag=${tag}`}
            className='text-xs bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded-full'>
            #{tag}
          </Link>
        ))}
      </div>

      <div className='text-gray-500 dark:text-gray-400 mb-6 flex justify-between items-center'>
        <div>
          By <span className='font-medium'>{currentPost.author?.name}</span> ·{' '}
          {new Date(currentPost.publishedAt).toLocaleDateString()}
        </div>
        <div className='flex gap-3'>
          <button className='flex items-center gap-1'>
            <svg className='w-5 h-5 fill-none stroke-current' viewBox='0 0 24 24'>
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={1.5}
                d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
              />
            </svg>
            {currentPost.likesCount}
          </button>
          <span>💬 {currentPost.commentsCount}</span>
        </div>
      </div>

      <div className='prose dark:prose-invert max-w-none'>
        <MarkdownRenderer content={currentPost.content} />
        <div className='flex items-center gap-4 my-6 border-t pt-4'>
          <LikeButton
            targetId={postId}
            targetType='post'
            initialLikes={currentPost.likesCount}
            initialLiked={currentPost.isLiked}
          />
          <span className='text-gray-500'>💬 {currentPost.commentsCount}</span>
        </div>

        <CommentSection postSlug={slug} />
      </div>

      {canEdit && (
        <div className='mt-8 flex gap-3 border-t pt-6'>
          <Link to={`/posts/edit/${currentPost.slug}`}>
            <Button variant='secondary'>Edit</Button>
          </Link>
          <Button variant='secondary' onClick={handleDelete} disabled={deleting}>
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      )}
    </div>
  );
};

export default PostDetail;
