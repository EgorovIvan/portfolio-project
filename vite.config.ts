import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        // allowedHosts: ["all"],
        allowedHosts: [
            "obbi-production.up.railway.app", // Разрешаем ваш хост
            "localhost", // Разрешаем локальный хост для разработки
        ],
        host: true, // Разрешить доступ извне контейнера
        port: 3000, // Порт, на котором запускается front
        proxy: {
            "/api": {
                // В Docker используем имя сервиса, локально - localhost
                target: process.env.VITE_PROXY_TARGET || "http://localhost:5001",
                changeOrigin: true,
                secure: false,
                ws: true, // Поддержка WebSocket
                rewrite: (path) => path.replace(/^\/api/, '/api'), // Оставляем /api
                configure: (proxy, _options) => {
                    proxy.on('error', (err, req, _res) => {
                        console.error('[Vite Proxy] Error:', err.message, req.url);
                    });
                    proxy.on('proxyReq', (proxyReq, req, _res) => {
                        console.log('[Vite Proxy] Request:', req.method, req.url, '->', proxyReq.path);
                    });
                    proxy.on('proxyRes', (proxyRes, req, _res) => {
                        console.log('[Vite Proxy] Response:', proxyRes.statusCode, req.url);
                    });
                },
            },
            // WebSocket proxy для /ws
            "/ws": {
                target: process.env.VITE_PROXY_TARGET || "http://localhost:5001",
                ws: true,
                changeOrigin: true,
                secure: false,
                rewrite: (path) => path, // Оставляем /ws как есть
                configure: (proxy, _options) => {
                    proxy.on('error', (err, req, _res) => {
                        console.error('[Vite Proxy WS] Error:', err.message, req?.url);
                    });
                    proxy.on('upgrade', (req, socket, head) => {
                        console.log('[Vite Proxy WS] WebSocket upgrade:', req.url, '->', req.url);
                    });
                    proxy.on('proxyReqWs', (proxyReq, req, socket) => {
                        console.log('[Vite Proxy WS] Proxying WebSocket:', req.url);
                    });
                },
            },
        },
    },
    build: {
        outDir: "dist", // Папка для сборки
    },
});
