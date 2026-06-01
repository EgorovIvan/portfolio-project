// import { useState, useEffect, SetStateAction } from "react";
// import { subscribeToWebSocket } from "../services/wsService.ts";
// import { AccountBalanceResponse } from "../services/apiService.ts";

// export const useWebSocket = (url: string) => {
// const [data, setData] = useState<AccountBalanceResponse | null>(null);
// const [error, setError] = useState<string | null>(null);
//
// useEffect(() => {
//     const unsubscribe = subscribeToWebSocket(
//         url,
//         (newData: SetStateAction<AccountBalanceResponse | null>) => {
//             setData(newData); // Обновляем состояние при получении данных
//         },
//         (errorMessage: SetStateAction<string | null>) => {
//             setError(errorMessage); // Обновляем состояние при ошибке
//         }
//     );
//
//     return (): void => {
//         unsubscribe(); // Закрываем соединение при размонтировании компонента
//     };
// }, [url]);
//
// return { data, error };
// };
