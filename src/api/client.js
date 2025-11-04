//src/api/client.js
import axios from "axios";

const api = axios.create({
    baseURL: process.env.REACT_APP_API_BASE_URL || "https://localhost:44342/api",
    withCredentials: false,
});

//Gắn Bearer token từ localStorage cho mọi request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("access_token")
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Tự xử lý 401
api.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err?.response?.status == 401) {
            localStorage.removeItem("access_token");
            localStorage.removeItem("current_user");
            // Điều hướng về trang login của ArchitectUI (HashRouter)
            window.location.hash = "#/user-pages/login";
        }
        return Promise.reject(err);
    }
);

export default api;