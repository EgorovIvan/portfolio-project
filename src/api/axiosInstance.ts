import axios from "axios";

// Определяем baseURL в зависимости от окружения
// ВСЕГДА используем относительный путь /api для работы через Vite proxy
const getBaseURL = (): string => {
    // Принудительно используем относительный путь для работы через Vite proxy
    // Это гарантирует, что запросы идут через proxy, а не напрямую на localhost:5001
    const envUrl = import.meta.env.VITE_API_URL;
    
    // Если в env указан полный URL (http://...), игнорируем его в dev режиме
    if (import.meta.env.DEV && envUrl && envUrl.startsWith('http')) {
        console.warn('[axiosInstance] Ignoring full URL in dev mode, using /api proxy');
        return '/api';
    }
    
    // Защита от ошибочного прод-конфига с localhost.
    if (envUrl && /^https?:\/\/(localhost|127\.0\.0\.1)/i.test(envUrl)) {
        console.warn('[axiosInstance] Ignoring localhost API URL, using /api');
        return '/api';
    }

    // Используем значение из env или дефолтный /api
    return envUrl || '/api';
};

const axiosInstance = axios.create({
    baseURL: getBaseURL(),
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true, // Для поддержки CORS с credentials
    timeout: 30000, // 30 секунд таймаут
});

// Интерцептор для автоматического добавления токена
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("accessToken");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        const fullUrl = `${config.baseURL}${config.url}`;
        console.log(`[axiosInstance] ${config.method?.toUpperCase()} ${fullUrl}`, {
            baseURL: config.baseURL,
            url: config.url,
            hasToken: !!token
        });
        return config;
    },
    (error) => {
        console.error("[axiosInstance] Request error:", error);
        return Promise.reject(error);
    }
);

// Интерцептор для обработки ошибок
axiosInstance.interceptors.response.use(
    (response) => {
        const fullUrl = `${response.config.baseURL}${response.config.url}`;
        console.log(`[axiosInstance] Response ${response.status} ${fullUrl}`, {
            status: response.status,
            dataLength: Array.isArray(response.data) ? response.data.length : typeof response.data
        });
        return response;
    },
    (error) => {
        const fullUrl = error.config ? `${error.config.baseURL}${error.config.url}` : 'unknown';
        console.error(`[axiosInstance] Response error ${error.response?.status || 'NO_STATUS'} ${fullUrl}`, {
            status: error.response?.status,
            statusText: error.response?.statusText,
            data: error.response?.data,
            message: error.message
        });
        // Обработка ошибок авторизации
        if (error.response?.status === 401) {
            // Очищаем токены при 401 ошибке
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            // Можно добавить редирект на страницу логина
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
