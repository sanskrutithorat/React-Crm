import { createContext, useState } from 'react';
import { useCookies } from 'react-cookie';

const AuthContext = createContext<any>({});

export const AuthProvider = ({ children }: any) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [cookies, setCookie, removeCookie] = useCookies([
    'access_token',
    'refresh_token',
  ]);
  
  const [auth, setAuth] = useState({
    accessToken: cookies.access_token || '',
    refreshToken: cookies.refresh_token || '',
  });

  return (
    <AuthContext.Provider value={{ auth, setAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;