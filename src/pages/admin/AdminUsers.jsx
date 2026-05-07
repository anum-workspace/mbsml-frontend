import { useEffect } from 'react';
import useAdminStore from '../../store/adminStore';
import Spinner from '../../components/Spinner';

const AdminUsers = () => {
  const { users, usersLoading, fetchUsers, updateUserRole, deleteUser } = useAdminStore();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  if (usersLoading) return <Spinner />;

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Manage Users</h1>
      <div className='overflow-x-auto'>
        <table className='min-w-full bg-white dark:bg-gray-800 rounded-lg'>
          <thead>
            <tr className='border-b'>
              <th className='text-left p-3'>Name</th>
              <th className='text-left p-3'>Email</th>
              <th className='text-left p-3'>Role</th>
              <th className='text-left p-3'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className='border-b'>
                <td className='p-3'>{user.name}</td>
                <td className='p-3'>{user.email}</td>
                <td className='p-3'>
                  <select
                    value={user.role}
                    onChange={(e) => updateUserRole(user.id, e.target.value)}
                    className='border rounded px-2 py-1'>
                    <option value='user'>User</option>
                    <option value='moderator'>Moderator</option>
                    <option value='admin'>Admin</option>
                  </select>
                </td>
                <td className='p-3'>
                  <button
                    onClick={() => deleteUser(user.id)}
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

export default AdminUsers;
