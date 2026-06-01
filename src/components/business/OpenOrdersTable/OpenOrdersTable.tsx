import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../hooks/reduxHooks";
import {
    selectOpenOrders,
    selectOrdersLoading,
    selectOrdersError,
    fetchOpenOrders,
    cancelOrder,
} from "../../../store/okx/orderSlice";
import "./OpenOrdersTable.scss";
import { OpenOrder } from "../../../types/okxTypes.ts";
import { transformTradeSide } from "../../../utils/transformTradeSide.ts";

const OpenOrdersTable: React.FC = () => {
    const dispatch = useAppDispatch();
    const openOrders = useAppSelector(selectOpenOrders) as OpenOrder[];
    const loading = useAppSelector(selectOrdersLoading);
    const error = useAppSelector(selectOrdersError);

    useEffect(() => {
        dispatch(fetchOpenOrders());
    }, [dispatch]);

    const handleCancelOrder = (ordId: string, instrument: string) => {
        if (window.confirm(`Отменить ордер #${ordId} для ${instrument}?`)) {
            dispatch(cancelOrder(ordId));
        }
    };

    // Состояния загрузки и ошибки
    if (loading) return <div className="loading">Загрузка открытых ордеров...</div>;
    if (error) return <div className="error">Ошибка: {error}</div>;
    if (openOrders.length === 0) return <div className="empty">Нет открытых ордеров</div>;

    if (loading) return <div className="loading">Загрузка открытых ордеров...</div>;
    if (error) return <div className="error">Ошибка: {error}</div>;
    if (openOrders.length === 0) return <div className="empty">Нет открытых ордеров</div>;

    return (
        <div className="open-orders-table">
            <table>
                <thead>
                    <tr>
                        <th>Дата/время</th>
                        <th>Инструмент</th>
                        <th>Тип</th>
                        <th>Цена ордера</th>
                        <th>Всего</th>
                        <th>Сумма ордера</th>
                        <th>Действие</th>
                    </tr>
                </thead>
                <tbody>
                    {openOrders.map((order, index) => (
                        <tr key={order.ordId} className={index % 2 === 0 ? "even" : "odd"}>
                            {/*<td className="order-id">{order.ordId.slice(-6)}</td>*/}
                            <td>{order.dateTime}</td>
                            <td>{order.instrument.replace("-", "/")}</td>
                            <td className={`side ${order.side}`}>
                                {transformTradeSide(order.side)}
                            </td>
                            <td className="price">
                                {order.price} {order.instrument.split("-")[1]}
                            </td>
                            <td>{order.total}</td>
                            <td className="amount">{order.orderAmount}</td>
                            {/*<td className={`status ${order.status}`}>*/}
                            {/*    {order.status === "live" ? "Активен" : order.status}*/}
                            {/*</td>*/}
                            <td>
                                <button
                                    className={`action-button ${order.side}`}
                                    onClick={() => handleCancelOrder(order.ordId, order.instrument)}
                                    disabled={order.status !== "live" || loading}
                                    title={
                                        order.status !== "live" ? "Ордер не может быть отменен" : ""
                                    }
                                >
                                    {order.status === "live" ? "Отменить" : "Недоступно"}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default OpenOrdersTable;
