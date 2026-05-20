import { useLocation, useNavigate } from 'react-router';
// import toast from 'react-hot-toast';
import { useCookies } from 'react-cookie';

// import axios from '../apis/axios';
import useAuth from './useAuth';
import AUTH_API_URLS from '../apis/auth.apis';
import axios from 'axios';

const useRefreshToken = () => {
  const { auth, setAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [, setCookie, removeCookie] = useCookies([
    'access_token',
    'refresh_token',
  ]);

  const refresh = async () => {
    try {
      const response = await axios({
        method: 'POST',
        url: AUTH_API_URLS.refresh_token,
        headers: {
          Authorization: `Bearer ${auth.refreshToken}`,
        },
      });

      const newAccessToken = response.data.data.access_token;
      const newRefreshToken = response.data.data.refresh_token;

      // ✅ update cookies (source of persistence)
      setCookie('access_token', newAccessToken, { path: '/' });
      setCookie('refresh_token', newRefreshToken, { path: '/' });

      // ✅ update auth state (UI layer)
      setAuth({
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      });

      return newAccessToken;
    } catch (error: any) {
      // ❌ clear everything on failure
      removeCookie('access_token');
      removeCookie('refresh_token');

      setAuth({
        accessToken: '',
        refreshToken: '',
      });

      console.log(error)
    //   toast.error('Session expired. Please login again.');

      navigate('/auth/login', {
        state: { from: location },
        replace: true,
      });

      return null;
    }
  };

  return refresh;
};

export default useRefreshToken;