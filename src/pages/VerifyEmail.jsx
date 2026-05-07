import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import Spinner from '../components/Spinner';

const VerifyEmail = () => {
  const { token } = useParams();
  const { verifyEmail } = useAuthStore();
  const [status, setStatus] = useState('verifying');
  const [error, setError] = useState('');

  useEffect(() => {
    verifyEmail(token)
      .then(() => setStatus('success'))
      .catch((err) => {
        setError(err.message);
        setStatus('error');
      });
  }, [token, verifyEmail]);

  if (status === 'verifying')
    return (
      <div className='text-center py-20'>
        <Spinner />
      </div>
    );

  return (
    <div className='container mx-auto px-4 py-20 text-center'>
      {status === 'success' ? (
        <>
          <h1 className='text-3xl font-bold text-green-600 mb-4'>Email Verified!</h1>
          <p>
            Your account is now active. You can{' '}
            <Link to='/login' className='text-blue-600'>
              login
            </Link>
            .
          </p>
        </>
      ) : (
        <>
          <h1 className='text-3xl font-bold text-red-600 mb-4'>Verification Failed</h1>
          <p>{error}</p>
          <Link to='/' className='text-blue-600 mt-4 inline-block'>
            Go Home
          </Link>
        </>
      )}
    </div>
  );
};

export default VerifyEmail;
