import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import usePostStore from '../store/postStore';
import PostCard from '../components/PostCard';
import Spinner from '../components/Spinner';
import Button from '../components/Button';
import useAuthStore from '../store/authStore';

const PostsList = () => {
  const { posts, pagination, tags, filters, loading, fetchPosts, setFilters } = usePostStore();
  const { isAuthenticated } = useAuthStore();
  const [searchTerm, setSearchTerm] = useState(filters.search);
  const [selectedTag, setSelectedTag] = useState(filters.tag);
  const [sort, setSort] = useState(filters.sort);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts, filters, pagination.page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters({ search: searchTerm, tag: selectedTag, sort });
  };

  const handleTagClick = (tag) => {
    setSelectedTag(tag === selectedTag ? '' : tag);
    setFilters({ search: searchTerm, tag: tag === selectedTag ? '' : tag, sort });
  };

  const handleSortChange = (newSort) => {
    setSort(newSort);
    setFilters({ search: searchTerm, tag: selectedTag, sort: newSort });
  };

  const handlePageChange = (newPage) => {
    setFilters({ search: searchTerm, tag: selectedTag, sort, page: newPage });
  };

  if (loading && posts.length === 0) return <Spinner />;

  return (
    <div className='container mx-auto px-4 py-8'>
      <div className='flex justify-between items-center mb-6'>
        <h1 className='text-3xl font-bold'>Posts</h1>
        {isAuthenticated && (
          <Link to='/posts/new'>
            <Button>+ New Post</Button>
          </Link>
        )}
      </div>

      {/* Search and filters */}
      <div className='bg-white dark:bg-gray-800 rounded-lg shadow p-4 mb-6'>
        <form onSubmit={handleSearch} className='flex flex-wrap gap-3'>
          <input
            type='text'
            placeholder='Search posts...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='grow border rounded px-3 py-2 dark:bg-gray-700'
          />
          <select
            value={sort}
            onChange={(e) => handleSortChange(e.target.value)}
            className='border rounded px-3 py-2 dark:bg-gray-700'>
            <option value='latest'>Latest</option>
            <option value='oldest'>Oldest</option>
            <option value='popular'>Most Likes</option>
          </select>
          <Button type='submit'>Search</Button>
        </form>
        {tags.length > 0 && (
          <div className='flex flex-wrap gap-2 mt-3'>
            <span className='text-sm text-gray-500'>Tags:</span>
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className={`px-2 py-1 rounded-full text-xs ${selectedTag === tag ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
                {tag}
              </button>
            ))}
            {selectedTag && (
              <button onClick={() => handleTagClick('')} className='text-xs text-red-500'>
                Clear
              </button>
            )}
          </div>
        )}
      </div>

      {/* Posts grid */}
      {posts.length === 0 ? (
        <p className='text-center text-gray-500'>No posts found.</p>
      ) : (
        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className='flex justify-center gap-2 mt-8'>
          <Button
            variant='secondary'
            disabled={pagination.page === 1}
            onClick={() => handlePageChange(pagination.page - 1)}>
            Previous
          </Button>
          <span className='px-4 py-2'>
            Page {pagination.page} of {pagination.pages}
          </span>
          <Button
            variant='secondary'
            disabled={pagination.page === pagination.pages}
            onClick={() => handlePageChange(pagination.page + 1)}>
            Next
          </Button>
        </div>
      )}
    </div>
  );
};

export default PostsList;
