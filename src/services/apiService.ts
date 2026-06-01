import axiosInstance from "../api/axiosInstance";

export interface Fill {
    side: "buy" | "sell";
    fillSz: number;
    fillPx: number;
    ts: number;
}

export interface AssetMetric {
    ccy: string;
    avgPrice: number | null; // Средняя цена
    investedUSD: number | null; // Инвестированная сумма в USD
    pnlAllTime: number; // Прибыль/убыток за всё время
    pnlToday: number; // Прибыль/убыток за сегодня
    pnlThisMonth: number; // Прибыль/убыток за месяц
    lastFill: Fill | null;
}

export const fetchAssetsDetails = async (exchangeId?: string): Promise<AssetMetric[]> => {
    const url = exchangeId ? `/assets/metrics?exchangeId=${exchangeId}` : "/assets/metrics";
    const response = await axiosInstance.get(url);
    return response.data.metrics;
};

// export const fetchAccountBalance = async (): Promise<AccountBalanceResponse> => {
//     try {
//         // Выполняем HTTP-запрос
//         const response = await axios.get(`${API_URL}/balance`, { timeout: 5000 });
//         console.log("AccountBalanceResponse:", response.data.totalEq);
//         // Проверяем, что данные существуют
//         if (!response || !response.data) {
//             throw new Error("Ответ от сервера не содержит данных");
//         }
//
//         // Возвращаем данные
//         return response.data;
//     } catch (error) {
//         // Проверяем, что error является экземпляром Error
//         if (error instanceof Error) {
//             // Логируем ошибку для отладки
//             console.error("Ошибка при получении данных:", error.message);
//         } else {
//             console.error("Неизвестная ошибка:", error);
//         }
//
//         // Если это ошибка Axios, выводим дополнительные детали
//         if (axios.isAxiosError(error)) {
//             if (error.response) {
//                 // Сервер вернул статус, отличный от 2xx
//                 console.error("Статус ошибки:", error.response.status);
//                 console.error("Данные ошибки:", error.response.data);
//             } else if (error.request) {
//                 // Запрос был отправлен, но ответ не получен
//                 console.error("Нет ответа от сервера:", error.request);
//             } else {
//                 // Произошла ошибка при настройке запроса
//                 console.error("Ошибка настройки запроса:", error.message);
//             }
//         }
//
//         // Пробрасываем ошибку дальше, чтобы её можно было обработать снаружи
//         throw error;
//     }
// };
