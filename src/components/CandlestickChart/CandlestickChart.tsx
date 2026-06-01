import React, { useState } from "react";
import { VictoryChart, VictoryAxis, VictoryBar, VictoryLine, VictoryTheme } from "victory";
import "./CandlestickChart.scss";

interface Candle {
    time: Date; // Время как объект Date
    open: number;
    high: number;
    low: number;
    close: number;
}

const generateTestData = (): Candle[] => {
    const candles: Candle[] = [];
    let previousClose = 27000; // Начальная цена
    const startDate = new Date(); // Текущая дата

    for (let i = 0; i < 50; i++) {
        const open = previousClose;
        const change = Math.random() * 1000 - 500; // Случайное изменение цены
        const close = Math.max(open + change, 0); // Цена закрытия
        const high = Math.max(open, close) + Math.random() * 500; // Максимальная цена
        const low = Math.min(open, close) - Math.random() * 500; // Минимальная цена

        candles.push({
            time: new Date(startDate.getTime() - (50 - i) * 60 * 1000), // Время в формате Date
            open,
            high,
            low,
            close,
        });

        previousClose = close; // Обновляем цену закрытия для следующей свечи
    }

    return candles;
};

const CandlestickChart: React.FC = () => {
    const [timeInterval, setTimeInterval] = useState("15m");

    // Генерация тестовых данных
    const candleData = generateTestData();

    // Разделяем данные для тела свечи и теней
    const bodyData = candleData.map((candle) => ({
        x: candle.time,
        y: Math.min(candle.open, candle.close),
        y0: Math.max(candle.open, candle.close),
        color: candle.close > candle.open ? "#3E784E" : "#FF4D4F",
    }));

    const wickData = candleData.flatMap((candle) => [
        { x: candle.time, y: candle.low, y0: Math.min(candle.open, candle.close) },
        { x: candle.time, y: Math.max(candle.open, candle.close), y0: candle.high },
    ]);

    return (
        <div className="candlestick-chart">
            {/* Заголовок */}
            <div className="candlestick-chart__header">
                <h2 className="candlestick-chart__title">BTC/USDT</h2>
                <div className="candlestick-chart__controls">
                    <button
                        className={`candlestick-chart__interval ${
                            timeInterval === "15m" ? "active" : ""
                        }`}
                        onClick={() => setTimeInterval("15m")}
                    >
                        15 мин.
                    </button>
                    <button
                        className={`candlestick-chart__interval ${
                            timeInterval === "30m" ? "active" : ""
                        }`}
                        onClick={() => setTimeInterval("30m")}
                    >
                        30 мин.
                    </button>
                    <button
                        className={`candlestick-chart__interval ${
                            timeInterval === "1h" ? "active" : ""
                        }`}
                        onClick={() => setTimeInterval("1h")}
                    >
                        1 час
                    </button>
                    <button
                        className={`candlestick-chart__interval ${
                            timeInterval === "4h" ? "active" : ""
                        }`}
                        onClick={() => setTimeInterval("4h")}
                    >
                        4 часа
                    </button>
                    <button
                        className={`candlestick-chart__interval ${
                            timeInterval === "1d" ? "active" : ""
                        }`}
                        onClick={() => setTimeInterval("1d")}
                    >
                        1 день
                    </button>
                </div>
            </div>

            {/* График */}
            <div className="candlestick-chart__graph">
                <VictoryChart
                    theme={VictoryTheme.material}
                    domainPadding={{ x: 20 }} // Добавляем отступы по оси X
                    width={800} // Фиксированная ширина
                    height={320} // Высота подстраивается под max-height
                    scale={{ x: "time" }} // Используем временную шкалу
                >
                    {/* Ось X */}
                    <VictoryAxis
                        tickFormat={(t) =>
                            t instanceof Date
                                ? `${t.getHours().toString().padStart(2, "0")}:${t.getMinutes().toString().padStart(2, "0")}` // Формат времени HH:mm
                                : ""
                        }
                        style={{
                            axis: { stroke: "#fff" },
                            ticks: { stroke: "#fff", size: 3 }, // Уменьшаем размер тиков
                            tickLabels: {
                                fill: "#fff",
                                fontSize: 6, // Уменьшаем размер текста меток
                                padding: 2,
                                angle: -45, // Поворачиваем метки для лучшей читаемости
                            },
                        }}
                    />
                    {/* Ось Y */}
                    <VictoryAxis
                        dependentAxis
                        style={{
                            axis: { stroke: "#fff" },
                            ticks: { stroke: "#fff", size: 3 }, // Уменьшаем размер тиков
                            tickLabels: { fill: "#fff", fontSize: 6, padding: 2 }, // Уменьшаем размер текста меток
                        }}
                    />
                    {/* Тени свечей */}
                    <VictoryLine
                        data={wickData}
                        style={{
                            data: { stroke: "#777", strokeWidth: 0.75 }, // Уменьшаем толщину теней
                        }}
                    />
                    {/* Тела свечей */}
                    <VictoryBar
                        data={bodyData}
                        style={{
                            data: {
                                fill: ({ datum }) => datum.color,
                                width: 4, // Уменьшаем толщину свечей
                            },
                        }}
                        alignment="middle"
                    />
                </VictoryChart>
            </div>
        </div>
    );
};

export default CandlestickChart;
