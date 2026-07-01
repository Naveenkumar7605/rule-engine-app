import http from "../../../core/api/axios";

export const calculateRule = (payload) => {
  return http.post("/calculate", payload);
};