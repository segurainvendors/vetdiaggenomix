import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';

const AuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    const isAdmin = searchParams.get('isAdmin') === 'true';

    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('isAdmin', isAdmin ? 'true' : 'false');
      toast.success('Signed in with Google successfully');
      navigate(isAdmin ? '/admin' : '/profile');
    } else {
      toast.error('Google sign-in failed');
      navigate('/sign-in');
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-600">Signing you in...</p>
    </div>
  );
};

export default AuthCallback;