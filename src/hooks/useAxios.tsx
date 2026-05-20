import { useEffect } from 'react';
import axios from '../apis/axios';

const useAxios = () => {
  useEffect(() => {
    const requestIntercept = axios.interceptors.request.use(
      (config: any) => {
        return config;
      },
      (error) => Promise.reject(error),
    );

    const responseIntercept = axios.interceptors.response.use(
      (response) => {
        // flatten response.data.data → response.data
        response.data = {
          ...response.data,
          ...response.data?.data,
        };
        return response;
      },
      (error) => Promise.reject(error),
    );

    return () => {
      axios.interceptors.request.eject(requestIntercept);
      axios.interceptors.response.eject(responseIntercept);
    };
  }, []);

  return axios;
};

export default useAxios;