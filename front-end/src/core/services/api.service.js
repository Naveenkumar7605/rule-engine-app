import api from "../api/axios";
import { setupRequestInterceptor } from "../interceptors/request.interceptor";
import { setupResponseInterceptor } from "../interceptors/response.interceptor";

// attach interceptors once
setupRequestInterceptor(api);
setupResponseInterceptor(api);

const http = api;
export {http}
