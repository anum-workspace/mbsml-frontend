import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import Button from '../components/Button';
import Input from '../components/Input';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    try {
      await login(email, password);
      toast.success('Logged in successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className='container mx-auto px-4 py-12 max-w-md'>
      <h1 className='text-3xl font-bold mb-6 text-center'>Login</h1>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <Input
          label='Email'
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label='Password'
          type='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className='text-red-500 text-sm'>{error}</p>}
        <Button type='submit' disabled={isLoading} className='w-full'>
          {isLoading ? 'Logging in...' : 'Login'}
        </Button>
      </form>
      <p className='text-center mt-4 text-sm'>
        Don't have an account?{' '}
        <Link to='/register' className='text-blue-600 hover:underline'>
          Register
        </Link>
      </p>
      <p className='text-center mt-2 text-sm'>
        <Link to='/forgot-password' className='text-blue-600 hover:underline'>
          Forgot password?
        </Link>
      </p>
    </div>
  );
};

export default Login;
