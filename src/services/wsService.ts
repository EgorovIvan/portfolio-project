import { WsAccountBalanceResponse } from "../store/okx/accountSlice.ts";

export const subscribeToWebSocket = (
    url: string | "ws://localhost:5001/ws",
    // url: string | "wss://obbib-production.up.railway.app/ws",
    onMessage: (data: WsAccountBalanceResponse) => void
    // onError?: (error: string) => void
) => {
    let ws: WebSocket | null = null;
    let closedByUser = false;

    const connect = () => {
        const token = localStorage.getItem("accessToken"); // Получаем токен из localStorage

        if (!token) {
            console.error("No token found");
            return;
        }

        // Определяем WebSocket URL
        // В dev режиме используем относительный путь для работы через Vite proxy
        // В production используем полный URL из env
        let wsUrl: string;
        if (import.meta.env.DEV) {
            // В dev режиме используем переданный URL или относительный путь через Vite proxy
            // Если передан полный URL, используем его, иначе относительный путь
            if ((url && url.startsWith("ws://")) || url.startsWith("wss://")) {
                wsUrl = url;
            } else {
                wsUrl = url || import.meta.env.VITE_WS_URL || "/ws";
            }
        } else {
            // В production предпочитаем URL из env, иначе работаем через текущий домен (/ws)
            wsUrl = url || (import.meta.env.VITE_WS_URL || "/ws");
        }

        console.log(`[wsService] Connecting to WebSocket: ${wsUrl}`);

        // Если относительный путь, преобразуем в полный URL для WebSocket
        if (wsUrl.startsWith("/")) {
            const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
            wsUrl = `${protocol}//${window.location.host}${wsUrl}`;
        }

        // Убеждаемся, что путь /ws присутствует в URL
        if (!wsUrl.includes("/ws") && !wsUrl.endsWith("/ws")) {
            // Добавляем /ws если его нет
            const urlObj = new URL(wsUrl);
            if (urlObj.pathname === "/" || urlObj.pathname === "") {
                urlObj.pathname = "/ws";
                wsUrl = urlObj.toString();
            }
        }

        console.log(`[wsService] Final WebSocket URL: ${wsUrl}`);
        ws = new WebSocket(wsUrl, [token]);

        ws.onopen = (): void => {
            console.log("WebSocket connected");
        };

        ws.onmessage = (event): void => {
            try {
                const parsedData = JSON.parse(event.data);
                onMessage(parsedData);
            } catch (err) {
                console.error("Error parsing WebSocket data:", err);
            }
        };

        ws.onerror = (event): void => {
            console.error("[wsService] WebSocket error details:", event);
            if (event instanceof Event && event.target instanceof WebSocket) {
                console.error("[wsService] WebSocket error target:", event.target.url);
                console.error("[wsService] WebSocket readyState:", event.target.readyState);
            }
        };

        ws.onclose = (event): void => {
            console.warn("[wsService] WebSocket closed", {
                code: event.code,
                reason: event.reason,
                wasClean: event.wasClean,
            });

            // Если соединение закрыто не пользователем и токен ещё есть,
            // пробуем один раз переподключиться (например, после обновления токена)
            if (!closedByUser) {
                const hasToken = !!localStorage.getItem("accessToken");

                // Для кода 4001 (Invalid token) ждём немного — вдруг токен обновится
                if (event.code === 4001 && hasToken) {
                    console.warn(
                        "[wsService] WebSocket closed with INVALID TOKEN (4001), retrying connection in 3s"
                    );
                    setTimeout(() => {
                        // Проверяем ещё раз, что нас явно не закрыли
                        if (!closedByUser) {
                            connect();
                        }
                    }, 3000);
                }
            }
        };
    };

    connect();

    // Функция отписки/явного закрытия
    return (): void => {
        closedByUser = true;
        if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
            ws.close();
        }
    };
};
