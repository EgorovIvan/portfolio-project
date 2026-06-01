// src/components/Dashboard.tsx
import React, { useEffect, useState } from "react";
import { getBalance, getPnl } from "../services/okxApi.ts";
import { subscribeToFearAndGreedIndex } from "../services/okxWebSocket.ts";
import { BalanceData, PnlData, FearAndGreedIndex } from "../../types/okxTypes";
import styles from "./Dashboard.module.scss";

const Dashboard: React.FC = () => {
    const [balance, setBalance] = useState<BalanceData | null>(null);
    const [pnl, setPnl] = useState<PnlData | null>(null);
    const [fearAndGreed, setFearAndGreed] = useState<FearAndGreedIndex | null>(null);

    const apiKey = localStorage.getItem("apiKey") || "";
    const secretKey = localStorage.getItem("secretKey") || "";
    const passphrase = localStorage.getItem("passphrase") || "";

    useEffect(() => {
        const fetchBalance = async () => {
            const data = await getBalance(apiKey, secretKey, passphrase);
            setBalance(data);
        };

        const fetchPnl = async () => {
            const data = await getPnl(apiKey, secretKey, passphrase);
            setPnl(data);
        };

        fetchBalance();
        fetchPnl();

        const ws = subscribeToFearAndGreedIndex((data) => {
            setFearAndGreed(data);
        });

        return () => {
            ws.close();
        };
    }, [apiKey, secretKey, passphrase]);

    return (
        <div className={styles.dashboard}>
            <h2>Дашборд</h2>
            {balance && (
                <div>
                    <h3>Общий баланс: {balance.totalEquity}</h3>
                </div>
            )}
            {pnl && (
                <div>
                    <h3>P&L:</h3>
                    <p>За день: {pnl.dailyPnl}</p>
                    <p>За месяц: {pnl.monthlyPnl}</p>
                    <p>За все время: {pnl.totalPnl}</p>
                </div>
            )}
            {fearAndGreed && (
                <div>
                    <h3>Индекс страха и жадности:</h3>
                    <p>Сегодня: {fearAndGreed.today}</p>
                    <p>Вчера: {fearAndGreed.yesterday}</p>
                    <p>Неделя: {fearAndGreed.week}</p>
                    <p>Месяц: {fearAndGreed.month}</p>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
