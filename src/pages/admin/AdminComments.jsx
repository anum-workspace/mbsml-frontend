import { useEffect } from 'react';
import useAdminStore from '../../store/adminStore';
import Spinner from '../../components/Spinner';

const AdminComments = () => {
  const { allComments, allCommentsLoading, fetchAllComments, deleteCommentAdmin } = useAdminStore();

  useEffect(() => {
    fetchAllComments();
  }, [fetchAllComments]);

  if (allCommentsLoading) return <Spinner />;

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Manage Comments</h1>
      <div className='overflow-x-auto'>
        <table className='min-w-full bg-white dark:bg-gray-800 rounded-lg'>
          <thead>
            <tr className='border-b'>
              <th className='text-left p-3'>Comment</th>
              <th className='text-left p-3'>Author</th>
              <th className='text-left p-3'>Post</th>
              <th className='text-left p-3'>Date</th>
              <th className='text-left p-3'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {allComments.map((comment) => (
              <tr key={comment.id} className='border-b'>
                <td className='p-3'>{comment.content.substring(0, 50)}...</td>
                <td className='p-3'>{comment.author?.name}</td>
                <td className='p-3'>{comment.post?.title}</td>
                <td className='p-3'>{new Date(comment.createdAt).toLocaleDateString()}</td>
                <td className='p-3'>
                  <button
                    onClick={() => deleteCommentAdmin(comment.id)}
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

export default AdminComments;
