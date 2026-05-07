import { useEffect, useState } from 'react';
import useAuthStore from '../store/authStore';
import ImageUpload from '../components/ImageUpload';
import Input from '../components/Input';
import Button from '../components/Button';
import toast from 'react-hot-toast';
import { updateProfile, changePassword } from '../services/userService';

const Profile = () => {
  const { user, setUser } = useAuthStore();
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState('');
  const [loading, setLoading] = useState(false);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passLoading, setPassLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setBio(user.bio || '');
      setAvatar(user.avatar || '');
    }
  }, [user]);

  const handleAvatarUpload = (url) => {
    setAvatar(url);
    toast.success('Avatar uploaded');
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updated = await updateProfile({ name, bio, avatar });
      setUser(updated);
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setPassLoading(true);
    try {
      await changePassword(currentPassword, newPassword);
      toast.success('Password changed');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setPassLoading(false);
    }
  };

  return (
    <div className='container mx-auto px-4 py-8 max-w-2xl'>
      <h1 className='text-3xl font-bold mb-6'>Profile</h1>

      {/* Profile info form */}
      <form onSubmit={handleProfileSubmit} className='space-y-4 mb-8 pb-8 border-b'>
        <h2 className='text-xl font-semibold'>Personal Information</h2>
        <div className='flex items-center gap-4'>
          {avatar && (
            <img src={avatar} alt='Avatar' className='w-20 h-20 rounded-full object-cover' />
          )}
          <ImageUpload onUpload={handleAvatarUpload} folder='avatars' buttonText='Change Avatar' />
        </div>
        <Input label='Name' value={name} onChange={(e) => setName(e.target.value)} required />
        <div>
          <label className='block text-sm font-medium mb-1'>Bio</label>
          <textarea
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className='w-full border rounded-md p-2 dark:bg-gray-800'
          />
        </div>
        <Button type='submit' disabled={loading}>
          {loading ? 'Saving...' : 'Save Profile'}
        </Button>
      </form>

      {/* Change password form */}
      <form onSubmit={handlePasswordSubmit} className='space-y-4'>
        <h2 className='text-xl font-semibold'>Change Password</h2>
        <Input
          label='Current Password'
          type='password'
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          required
        />
        <Input
          label='New Password'
          type='password'
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />
        <Input
          label='Confirm New Password'
          type='password'
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <Button type='submit' disabled={passLoading}>
          {passLoading ? 'Changing...' : 'Change Password'}
        </Button>
      </form>
    </div>
  );
};

export default Profile;
