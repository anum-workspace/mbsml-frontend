import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getUserPosts,
  getUserComments,
  getUserLikedPosts,
  deleteUserPost,
} from '../services/userService';
import Spinner from '../components/Spinner';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('posts');
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [likedPosts, setLikedPosts] = useState([]);
  const [loading, setLoading] = useState({ posts: true, comments: true, likes: true });

  const loadPosts = useCallback(async () => {
    setLoading((prev) => ({ ...prev, posts: true }));
    try {
      const data = await getUserPosts();
      setPosts(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading((prev) => ({ ...prev, posts: false }));
    }
  }, []);

  const loadComments = useCallback(async () => {
    setLoading((prev) => ({ ...prev, comments: true }));
    try {
      const data = await getUserComments();
      setComments(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading((prev) => ({ ...prev, comments: false }));
    }
  }, []);

  const loadLikes = useCallback(async () => {
    setLoading((prev) => ({ ...prev, likes: true }));
    try {
      const data = await getUserLikedPosts();
      setLikedPosts(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading((prev) => ({ ...prev, likes: false }));
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
    if (activeTab === 'posts') {
      loadPosts();
    } else if (activeTab === 'comments') {
      loadComments();
    } else if (activeTab === 'likes') {
      loadLikes();
    }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [activeTab, loadPosts, loadComments, loadLikes]);

  const handleDeletePost = async (postId) => {
    if (!postId) {
      toast.error('Missing post id');
      return;
    }

    if (!window.confirm('Delete this post?')) return;
    try {
      await deleteUserPost(postId);
      toast.success('Post deleted');
      loadPosts(); // refresh list
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className='container mx-auto px-4 py-8 max-w-4xl'>
      <h1 className='text-3xl font-bold mb-6'>Dashboard</h1>

      {/* Tabs */}
      <div className='flex border-b mb-6'>
        <button
          onClick={() => setActiveTab('posts')}
          className={`px-4 py-2 ${activeTab === 'posts' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}>
          My Posts
        </button>
        <button
          onClick={() => setActiveTab('comments')}
          className={`px-4 py-2 ${activeTab === 'comments' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}>
          My Comments
        </button>
        <button
          onClick={() => setActiveTab('likes')}
          className={`px-4 py-2 ${activeTab === 'likes' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}>
          Liked Posts
        </button>
      </div>

      {/* My Posts Tab */}
      {activeTab === 'posts' && (
        <div>
          {loading.posts ? (
            <Spinner />
          ) : posts.length === 0 ? (
            <p className='text-gray-500'>You haven't written any posts yet.</p>
          ) : (
            <div className='space-y-4'>
              {posts.map((post) => (
                <div
                  key={post.id || post._id}
                  className='border rounded-lg p-4 flex justify-between items-center'>
                  <div>
                    <h3 className='font-semibold'>
                      <Link to={`/posts/${post.slug}`} className='hover:text-blue-600'>
                        {post.title}
                      </Link>
                    </h3>
                    <p className='text-sm text-gray-500'>
                      Status: {post.status} | Published:{' '}
                      {new Date(post.createdAt).toLocaleDateString()} | Likes: {post.likesCount} |
                      Comments: {post.commentsCount}
                    </p>
                  </div>
                  <div>
                    <Link to={`/posts/edit/${post.slug}`} className='text-blue-600 mr-3'>
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDeletePost(post.id || post._id)}
                      className='text-red-600'>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* My Comments Tab */}
      {activeTab === 'comments' && (
        <div>
          {loading.comments ? (
            <Spinner />
          ) : comments.length === 0 ? (
            <p className='text-gray-500'>You haven't commented yet.</p>
          ) : (
            <div className='space-y-4'>
              {comments.map((comment) => (
                <div key={comment.id || comment._id} className='border rounded-lg p-4'>
                  <p className='text-gray-600'>{comment.content}</p>
                  <p className='text-sm text-gray-500 mt-1'>
                    On:{' '}
                    <Link to={`/posts/${comment.post.slug}`} className='text-blue-600'>
                      {comment.post.title}
                    </Link>{' '}
                    | {new Date(comment.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Liked Posts Tab */}
      {activeTab === 'likes' && (
        <div>
          {loading.likes ? (
            <Spinner />
          ) : likedPosts.length === 0 ? (
            <p className='text-gray-500'>You haven't liked any posts yet.</p>
          ) : (
            <div className='space-y-4'>
              {likedPosts.map((post) => (
                <div key={post.id || post._id} className='border rounded-lg p-4'>
                  <h3 className='font-semibold'>
                    <Link to={`/posts/${post.slug}`} className='hover:text-blue-600'>
                      {post.title}
                    </Link>
                  </h3>
                  <p className='text-sm text-gray-500'>
                    By {post.author?.name || post.author || 'Unknown'} | Likes: {post.likesCount}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
