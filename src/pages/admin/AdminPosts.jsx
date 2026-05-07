import { useEffect } from 'react';
import useAdminStore from '../../store/adminStore';
import Spinner from '../../components/Spinner';

const AdminPosts = () => {
  const { allPosts, allPostsLoading, fetchAllPosts, updatePostStatus, deletePostAdmin } =
    useAdminStore();

  useEffect(() => {
    fetchAllPosts();
  }, [fetchAllPosts]);

  if (allPostsLoading) return <Spinner />;

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Manage Posts</h1>
      <div className='overflow-x-auto'>
        <table className='min-w-full bg-white dark:bg-gray-800 rounded-lg'>
          <thead>
            <tr className='border-b'>
              <th className='text-left p-3'>Title</th>
              <th className='text-left p-3'>Author</th>
              <th className='text-left p-3'>Status</th>
              <th className='text-left p-3'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {allPosts.map((post) => (
              <tr key={post.id} className='border-b'>
                <td className='p-3'>{post.title}</td>
                <td className='p-3'>{post.author?.name}</td>
                <td className='p-3'>
                  <select
                    value={post.status}
                    onChange={(e) => updatePostStatus(post.id, e.target.value)}
                    className='border rounded px-2 py-1'>
                    <option value='draft'>Draft</option>
                    <option value='published'>Published</option>
                  </select>
                </td>
                <td className='p-3'>
                  <button
                    onClick={() => deletePostAdmin(post.id)}
                    className='text-red-600 hover:text-red-800'>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPosts;
