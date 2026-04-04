import { useEffect, useContext, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Loader from '../components/Loader';

const OAuthCallback = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setAuthToken, fetchUser } = useContext(AuthContext);
  const processed = useRef(false);

  useEffect(() => {
    if (processed.current) return;
    processed.current = true;

    const processOAuth = async () => {
      // Typically, Laravel redirects here with ?token=xyz
      const searchParams = new URLSearchParams(location.search);
      const token = searchParams.get('token');

      if (token) {
        setAuthToken(token);
        // We need to wait for fetchUser to finish before redirecting? 
        // The AuthContext useEffect handles fetching when token changes.
        // Let's manually trigger a fetch user to be safe
        await fetchUser();
        navigate('/profile');
      } else {
        // If no token in URL, maybe it failed
        console.error('OAuth failed or no token provided in URL.');
        navigate('/login');
      }
    };

    processOAuth();
  }, [location, setAuthToken, fetchUser, navigate]);

  return <Loader />;
};

export default OAuthCallback;
