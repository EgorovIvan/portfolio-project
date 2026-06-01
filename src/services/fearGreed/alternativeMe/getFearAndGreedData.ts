import axios from "axios";

export type FearGreedEntry = {
    value: string;
    value_classification: "Extreme Fear" | "Fear" | "Neutral" | "Greed" | "Extreme Greed";
    timestamp: string;
};

export const getFearAndGreedData = async (days: number): Promise<FearGreedEntry[]> => {
    try {
        const response = await axios.get<{ data: FearGreedEntry[] }>(
            `https://api.alternative.me/fng/?format=json&limit=${days}`
        );
        return response.data.data; // Массив данных за N дней
    } catch (error) {
        console.error("Ошибка получения Fear & Greed Index:", error);
        return [];
    }
};
