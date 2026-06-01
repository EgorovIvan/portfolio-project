// import React, { useEffect, useRef } from "react";
// import {
//     createChart,
//     IChartApi,
//     ISeriesApi,
//     CandlestickData,
//     UTCTimestamp,
// } from "lightweight-charts";
// import "./CandlestickChart.scss";
//
// const generateRandomCandles = (count: number): CandlestickData[] => {
//     const data: CandlestickData[] = [];
//     let time: UTCTimestamp = (Math.floor(Date.now() / 1000) - count * 60) as UTCTimestamp; // Исправлено
//
//     let price = 50000;
//
//     for (let i = 0; i < count; i++) {
//         const open = price + (Math.random() - 0.5) * 500;
//         const close = open + (Math.random() - 0.5) * 500;
//         const high = Math.max(open, close) + Math.random() * 300;
//         const low = Math.min(open, close) - Math.random() * 300;
//         time = (time + 60) as UTCTimestamp; // Приведение типа
//
//         data.push({ time, open, high, low, close });
//         price = close;
//     }
//     return data;
// };
//
// const CandlestickChart: React.FC = () => {
//     const chartContainerRef = useRef<HTMLDivElement>(null);
//     const chartRef = useRef<IChartApi | null>(null);
//     const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
//
//     useEffect(() => {
//         if (!chartContainerRef.current) return;
//
//         const chart = createChart(chartContainerRef.current, {
//             width: chartContainerRef.current.clientWidth,
//             height: 400,
//             layout: { background: { color: "#1e1e1e" }, textColor: "#ffffff" },
//             grid: { vertLines: { color: "#444" }, horzLines: { color: "#444" } },
//         });
//
//         chartRef.current = chart;
//
//         const candlestickSeries = chart.addSeries(); // ✅ Исправлено
//         seriesRef.current = candlestickSeries;
//         candlestickSeries.setData(generateRandomCandles(50));
//
//         const handleResize = () => {
//             chart.applyOptions({ width: chartContainerRef.current!.clientWidth });
//         };
//         window.addEventListener("resize", handleResize);
//
//         const handleContextMenu = (event: MouseEvent) => {
//             event.preventDefault();
//             alert("Контекстное меню: Доступны функции увеличения и наведения");
//         };
//         chartContainerRef.current.addEventListener("contextmenu", handleContextMenu);
//
//         return () => {
//             window.removeEventListener("resize", handleResize);
//             chartContainerRef.current?.removeEventListener("contextmenu", handleContextMenu);
//             chart.remove();
//         };
//     }, []);
//
//     return <div className="candlestick-chart" ref={chartContainerRef}></div>;
// };
//
// export default CandlestickChart;
