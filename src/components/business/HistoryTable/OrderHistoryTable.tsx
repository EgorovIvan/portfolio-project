import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../hooks/reduxHooks";
import {
    selectOrderHistory,
    selectOrderHistoryLoading,
    selectOrderHistoryError,
    fetchOrderHistory,
} from "../../../store/okx/orderHistorySlice";
import "./OrderHistoryTable.scss";
import { Fill } from "../../../types/okxTypes";
import { formatOkxDate } from "../../../utils/dateUtils";
import { transformTradeSide } from "../../../utils/transformTradeSide.ts";

const OrderHistoryTable: React.FC = () => {
    const dispatch = useAppDispatch();
    const fills = useAppSelector(selectOrderHistory);
    const loading = useAppSelector(selectOrderHistoryLoading);
    const error = useAppSelector(selectOrderHistoryError);

    useEffect(() => {
        dispatch(fetchOrderHistory());
    }, [dispatch]);

    // Форматирование числа с удалением незначащих нулей
    const formatNumber = (value: string): string => {
        const num = parseFloat(value);
        return num.toFixed(8).replace(/\.?0+$/, "");
    };

    // Определение валюты из инструмента
    const getCurrency = (instId: string, type: "base" | "quote"): string => {
        const [base, quote] = instId.split("-");
        return type === "base" ? base : quote;
    };

    // Форматирование суммы ордера
    const formatAmount = (fill: Fill): string => {
        const amount = parseFloat(fill.fillPx) * parseFloat(fill.fillSz);
        return formatNumber(amount.toString());
    };

    // Состояния загрузки и ошибки
    if (loading) return <div className="loading">Загрузка истории ордеров...</div>;
    if (error) return <div className="error">Ошибка: {error}</div>;
    if (fills.length === 0) return <div className="empty">Нет данных по истории ордеров</div>;

    return (
        <div className="order-history-table">
            <table>
                <thead>
                    <tr>
                        <th>Дата/время</th>
                        <th>Инструмент</th>
                        <th>Тип</th>
                        <th>Цена ордера</th>
                        <th>Заполнено</th>
                        <th>Сумма ордера</th>
                        <th>Комиссия</th>
                    </tr>
                </thead>
                <tbody>
                    {fills.map((fill, index) => {
                        // const date = new Date(fill.ts);
                        const formattedDate = formatOkxDate(fill.ts);
                        const [datePart, timePart] = formattedDate.split(" ");

                        return (
                            <tr
                                key={`${fill.tradeId}-${index}`}
                                className={index % 2 === 0 ? "even" : "odd"}
                            >
                                <td className="date-column">
                                    <div>{datePart}</div>
                                    <div>{timePart}</div>
                                </td>
                                <td>{fill.instId.replace("-", "/")}</td>
                                <td className={`side ${fill.side}`}>
                                    {transformTradeSide(fill.side)}
                                </td>
                                <td className="price">
                                    {formatNumber(fill.fillPx)} {getCurrency(fill.instId, "quote")}
                                </td>
                                <td>
                                    {formatNumber(fill.fillSz)} {getCurrency(fill.instId, "base")}
                                </td>
                                <td>
                                    {formatAmount(fill)} {getCurrency(fill.instId, "quote")}
                                </td>
                                <td className={fill.side === "buy" ? "fee-buy" : "fee-sell"}>
                                    {formatNumber(fill.fee)} {fill.feeCcy}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default OrderHistoryTable;

// const HistoryTable: React.FC = () => {
//     const data = generateMockData();
//
//     return (
//         <div className="history-table">
//             <table>
//                 <thead>
//                     <tr>
//                         <th>Дата/время</th>
//                         <th>Инструмент</th>
//                         <th>Тип</th>
//                         <th>Цена ордера</th>
//                         <th>Заполнено</th>
//                         <th>Сумма ордера</th>
//                         <th>Комиссия</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {data.map((record, index) => (
//                         <tr key={index} className={index % 2 === 0 ? "even" : "odd"}>
//                             <td>{record.dateTime}</td>
//                             <td>{record.instrument}</td>
//                             <td
//                                 style={{
//                                     color: record.type === "Продать" ? "#FF4D4F" : "#1db954",
//                                 }}
//                             >
//                                 {record.type}
//                             </td>
//                             <td>{record.orderPrice}</td>
//                             <td>{record.filled}</td>
//                             <td>{record.orderAmount}</td>
//                             <td>{record.fee}</td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// };
//
// export default HistoryTable;
