export const setupRequestInterceptor = (api) => {
  api.interceptors.request.use(
    (config) => {
      // Example: attach token later
      // const token = localStorage.getItem("token");
      // if (token) {
      //   config.headers.Authorization = `Bearer ${token}`;
      // }

      return config;
    },
    (error) => Promise.reject(error)
  );
};