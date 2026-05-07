import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import usePostStore from '../store/postStore';
import useAuthStore from '../store/authStore';
import MarkdownEditor from '../components/MarkdownEditor';
import Input from '../components/Input';
import Button from '../components/Button';
import ImageUpload from '../components/ImageUpload';
import toast from 'react-hot-toast';

const PostEditor = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { fetchPostBySlug, createPost, updatePost, clearCurrentPost } = usePostStore();
  const { isAuthenticated } = useAuthStore();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [status, setStatus] = useState('draft');
  const [loading, setLoading] = useState(false);
  const [editingPostId, setEditingPostId] = useState(null);
  const [featuredImage, setFeaturedImage] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (slug) {
      fetchPostBySlug(slug)
        .then((post) => {
          if (post) {
            setEditingPostId(post.id || post._id);
            setTitle(post.title);
            setContent(post.content);
            setTags(post.tags.join(', '));
            setStatus(post.status);
            setFeaturedImage(post.featuredImage || '');
          }
        })
        .catch(() => toast.error('Post not found'));
    }
    return () => clearCurrentPost();
  }, [slug, isAuthenticated, navigate, fetchPostBySlug, clearCurrentPost]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error('Title and content are required');
      return;
    }
    setLoading(true);
    const postData = {
      title: title.trim(),
      content,
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t),
      status,
      featuredImage,
    };
    try {
      if (editingPostId) {
        await updatePost(editingPostId, postData);
        toast.success('Post updated');
      } else {
        await createPost(postData);
        toast.success('Post created');
      }
      navigate('/posts');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='container mx-auto px-4 py-8 max-w-4xl'>
      <h1 className='text-3xl font-bold mb-6'>{slug ? 'Edit Post' : 'Create New Post'}</h1>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <Input
          label='Title'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder='Post title'
        />
        <ImageUpload
          onUpload={(url) => setFeaturedImage(url)}
          folder='posts'
          buttonText='Upload Featured Image'
        />
        {featuredImage && (
          <img src={featuredImage} alt='Featured' className='mt-2 w-48 h-32 object-cover rounded' />
        )}
        <div>
          <label className='block text-sm font-medium mb-1'>
            Content (Markdown & LaTeX supported)
          </label>
          <MarkdownEditor initialContent={content} onChange={setContent} />
        </div>
        <Input
          label='Tags (comma separated)'
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder='e.g., tutorial, simulation, research'
        />
        <div>
          <label className='block text-sm font-medium mb-1'>Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className='border rounded px-3 py-2 dark:bg-gray-800'>
            <option value='draft'>Draft</option>
            <option value='published'>Published</option>
          </select>
        </div>
        <div className='flex gap-3'>
          <Button type='submit' disabled={loading}>
            {loading ? 'Saving...' : slug ? 'Update' : 'Publish'}
          </Button>
          <Button variant='secondary' onClick={() => navigate('/posts')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PostEditor;
