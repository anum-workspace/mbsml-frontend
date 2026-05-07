import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import Button from '../components/Button';
import Input from '../components/Input';
import toast from 'react-hot-toast';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { register, isLoading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    clearError();
    try {
      await register(name, email, password);
      toast.success('Registration successful! Please check your email to verify your account.');
      navigate('/login');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className='container mx-auto px-4 py-12 max-w-md'>
      <h1 className='text-3xl font-bold mb-6 text-center'>Register</h1>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <Input label='Name' value={name} onChange={(e) => setName(e.target.value)} required />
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
        <Input
          label='Confirm Password'
          type='password'
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        {error && <p className='text-red-500 text-sm'>{error}</p>}
        <Button type='submit' disabled={isLoading} className='w-full'>
          {isLoading ? 'Registering...' : 'Register'}
        </Button>
      </form>
      <p className='text-center mt-4 text-sm'>
        Already have an account?{' '}
        <Link to='/login' className='text-blue-600 hover:underline'>
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;
