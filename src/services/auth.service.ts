/*
 * Author: Metro Presort, Inc.
 * Copyright: Copyright (c) 2025 Metro Presort, Inc.
 * License: NA
 */
import useAxiosPrivate from '../hooks/useAxioxPrivate';
import useAxios from '../hooks/useAxios';
import AUTH_API_URLS from '../apis/auth.apis';

const AuthService = () => {
  const axiosPrivate = useAxiosPrivate();
  const axios = useAxios();

  const services = () => {
    return {
      // ======================
      // LOGIN (PUBLIC)
      // ======================
      login: async (data: any) => {
        return await axios.post(`${AUTH_API_URLS.login}`, data);
      },

      // ======================
      // REFRESH TOKEN (PUBLIC)
      // ======================
      refreshToken: async (refreshToken: string) => {
        return await axios.post(
          `${AUTH_API_URLS.refresh_token}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${refreshToken}`,
            },
          }
        );
      },

      // ======================
      // LOGOUT (PRIVATE)
      // ======================
      logout: async () => {
        return await axiosPrivate.post(`${AUTH_API_URLS.logout}`);
      },
    };
  };

  return services;
};

export default AuthService;