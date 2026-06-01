// src/components/PriceChart.tsx
import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import { PriceData } from "../../types/okxTypes";
import { subscribeToOrderBook } from "../services/okxWebSocket.ts";
import styles from "./PriceChart.module.scss";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const PriceChart: React.FC = () => {
    const [prices, setPrices] = useState<PriceData[]>([]);

    useEffect(() => {
        const ws = subscribeToOrderBook((data) => {
            const latestAsk = parseFloat(data.asks[0][0]);
            setPrices((prev) => [...prev.slice(-20), { timestamp: Date.now(), price: latestAsk }]);
        });

        return () => {
            ws.close();
        };
    }, []);

    const data = {
        labels: prices.map((p) => new Date(p.timestamp).toLocaleTimeString()),
        datasets: [
            {
                label: "Цена BTC-USDT",
                data: prices.map((p) => p.price),
                borderColor: "rgba(75,192,192,1)",
                backgroundColor: "rgba(75,192,192,0.2)",
            },
        ],
    };

    return (
        <div className={styles.priceChart}>
            <h2>График цен</h2>
            <Line data={data} />
        </div>
    );
};

export default PriceChart;
