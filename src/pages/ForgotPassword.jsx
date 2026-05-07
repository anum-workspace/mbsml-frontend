import { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import Button from '../components/Button';
import Input from '../components/Input';
import toast from 'react-hot-toast';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const { forgotPassword, isLoading, error, clearError } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    try {
      await forgotPassword(email);
      toast.success('Password reset link sent to your email.');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className='container mx-auto px-4 py-12 max-w-md'>
      <h1 className='text-3xl font-bold mb-6 text-center'>Reset Password</h1>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <Input
          label='Email'
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        {error && <p className='text-red-500 text-sm'>{error}</p>}
        <Button type='submit' disabled={isLoading} className='w-full'>
          {isLoading ? 'Sending...' : 'Send Reset Link'}
        </Button>
      </form>
      <p className='text-center mt-4 text-sm'>
        Remember your password?{' '}
        <Link to='/login' className='text-blue-600 hover:underline'>
          Login
        </Link>
      </p>
    </div>
  );
};

export default ForgotPassword;
