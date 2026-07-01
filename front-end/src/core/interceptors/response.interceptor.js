export const setupResponseInterceptor = (api) => {
  api.interceptors.response.use(
    (response) => {
      // success → return only data
      return response.data;
    },
    (error) => {
      const status = error?.response?.status;
      const message =
        error?.response?.data?.message ||
        error.message ||
        "Something went wrong";

      // Global logging
      console.error("API ERROR:", {
        status,
        message,
        url: error?.config?.url,
      });

      // Optional: global behavior
      if (status === 401) {
        console.warn("Unauthorized - redirect login");
        // window.location.href = "/login";
      }

      return Promise.reject({
        status,
        message,
      });
    },
  );
};
