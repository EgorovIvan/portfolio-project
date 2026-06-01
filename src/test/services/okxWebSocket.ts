import { OrderBookData, FearAndGreedIndex } from "../../types/okxTypes.ts";

export const subscribeToOrderBook = (
    onMessage: (data: OrderBookData) => void,
    updateInterval: number = 5000 // Интервал обновления в миллисекундах (по умолчанию 5 секунд)
): WebSocket => {
    const ws = new WebSocket("wss://ws.okx.com:8443/ws/v5/public");
    let latestData: OrderBookData | null = null;
    let intervalId: NodeJS.Timeout | null = null;

    ws.onopen = () => {
        console.log("WebSocket подключен");
        ws.send(
            JSON.stringify({
                op: "subscribe",
                args: [{ channel: "books", instId: "BTC-USDT" }],
            })
        );
    };

    ws.onmessage = (event) => {
        const parsedData = JSON.parse(event.data);
        if (parsedData.data) {
            // Сохраняем последние данные в буфер
            latestData = parsedData.data[0];
        }
    };

    ws.onclose = () => {
        console.log("WebSocket закрыт");
        if (intervalId) clearInterval(intervalId); // Очищаем интервал при закрытии соединения
    };

    ws.onerror = (error) => {
        console.error("Ошибка WebSocket:", error);
        console.error("Тип ошибки:", error.type);
        console.error("Целевой WebSocket:", error.target);
    };

    // Устанавливаем интервал для обновления данных
    intervalId = setInterval(() => {
        if (latestData) {
            onMessage(latestData); // Передаем последние данные подписчику
        }
    }, updateInterval);

    return ws;
};

export const subscribeToFearAndGreedIndex = (
    onMessage: (data: FearAndGreedIndex) => void
): WebSocket => {
    const ws = new WebSocket("wss://ws.okx.com:8443/ws/v5/public");

    ws.onopen = () => {
        console.log("WebSocket подключен");
        ws.send(
            JSON.stringify({
                op: "subscribe",
                args: [{ channel: "fear-greed-index" }],
            })
        );
    };

    ws.onmessage = (event) => {
        const parsedData = JSON.parse(event.data);
        if (parsedData.data) {
            onMessage(parsedData.data[0]);
        }
    };

    ws.onclose = () => {
        console.log("WebSocket закрыт");
    };

    ws.onerror = (error) => {
        console.error("Ошибка WebSocket:", error);
    };

    return ws;
};
