import axios from "axios";
import CryptoJS from "crypto-js";
import { OrderBookData, BalanceData, PnlData } from "../../types/okxTypes.ts";

const BASE_URL = "https://www.okx.com/api/v5";

export const getMarketData = async (): Promise<OrderBookData> => {
    try {
        const response = await axios.get(`${BASE_URL}/market/books`, {
            params: { instId: "BTC-USDT", sz: 1000 },
        });
        return response.data.data[0];
    } catch (error) {
        console.error("Ошибка при получении данных:", error);
        throw error;
    }
};

export const getBalance = async (
    apiKey: string,
    secretKey: string,
    passphrase: string
): Promise<BalanceData> => {
    try {
        const timestamp = Date.now().toString();
        const method = "GET";
        const requestPath = "/account/balance";
        const signature = generateSignature(timestamp, method, requestPath, "", secretKey);

        const response = await axios.get(`${BASE_URL}${requestPath}`, {
            headers: {
                "OK-ACCESS-KEY": apiKey,
                "OK-ACCESS-SIGN": signature,
                "OK-ACCESS-TIMESTAMP": timestamp,
                "OK-ACCESS-PASSPHRASE": passphrase,
            },
        });

        return response.data.data[0];
    } catch (error) {
        console.error("Ошибка при получении баланса:", error);
        throw error;
    }
};

const generateSignature = (
    timestamp: string,
    method: string,
    requestPath: string,
    body: string,
    secretKey: string
): string => {
    const message = timestamp + method + requestPath + body;
    const hmac = CryptoJS.HmacSHA256(message, secretKey);
    return CryptoJS.enc.Base64.stringify(hmac); // Преобразуем HMAC в base64
};

export const getPnl = async (
    apiKey: string,
    secretKey: string,
    passphrase: string
): Promise<PnlData> => {
    try {
        const timestamp = Date.now().toString();
        const method = "GET";
        const requestPath = "/account/pnl";
        const signature = generateSignature(timestamp, method, requestPath, "", secretKey);

        const response = await axios.get(`${BASE_URL}${requestPath}`, {
            headers: {
                "OK-ACCESS-KEY": apiKey,
                "OK-ACCESS-SIGN": signature,
                "OK-ACCESS-TIMESTAMP": timestamp,
                "OK-ACCESS-PASSPHRASE": passphrase,
            },
        });

        return response.data.data[0];
    } catch (error) {
        console.error("Ошибка при получении P&L:", error);
        throw error;
    }
};
