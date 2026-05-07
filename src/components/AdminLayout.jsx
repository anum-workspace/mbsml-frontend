import { Link, Outlet, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import { useEffect } from 'react';

const AdminLayout = () => {
  const { user, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      navigate('/');
    }
  }, [isAuthenticated, user, navigate]);

  if (!isAuthenticated || user?.role !== 'admin') return null;

  return (
    <div className='flex min-h-screen bg-gray-100 dark:bg-gray-900'>
      {/* Sidebar */}
      <aside className='w-64 bg-white dark:bg-gray-800 shadow-md'>
        <div className='p-4 border-b'>
          <h2 className='text-xl font-bold'>Admin Panel</h2>
        </div>
        <nav className='p-4 space-y-2'>
          <Link
            to='/admin/users'
            className='block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700'>
            Users
          </Link>
          <Link
            to='/admin/posts'
            className='block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700'>
            Posts
          </Link>
          <Link
            to='/admin/comments'
            className='block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700'>
            Comments
          </Link>
          <Link
            to='/admin/content'
            className='block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700'>
            Static Content
          </Link>
          <Link
            to='/admin/tutorials'
            className='block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700'>
            Tutorials
          </Link>
          <Link
            to='/admin/software'
            className='block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700'>
            Software
          </Link>
          <Link
            to='/admin/publications'
            className='block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700'>
            Publications
          </Link>
          <Link
            to='/admin/people'
            className='block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700'>
            People
          </Link>
          <Link
            to='/admin/settings'
            className='block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700'>
            Settings
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className='flex-1 p-6'>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
