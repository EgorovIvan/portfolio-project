// src/components/OrderBook.tsx
import React, { useEffect, useState } from "react";
import { OrderBookData } from "../../types/okxTypes";
import { subscribeToOrderBook } from "../services/okxWebSocket.ts";
import styles from "./OrderBook.module.scss";

const OrderBook: React.FC = () => {
    const [orderBook, setOrderBook] = useState<OrderBookData | null>(null);

    useEffect(() => {
        const ws = subscribeToOrderBook((data) => {
            setOrderBook(data);
        });

        return () => {
            ws.close();
        };
    }, []);

    return (
        <div className={styles.orderBook}>
            <h2>Стакан заявок</h2>
            {orderBook && (
                <>
                    <div className={styles.section}>
                        <h3>Asks</h3>
                        <ul>
                            {orderBook.asks.map(([price, size], index) => (
                                <li key={index}>
                                    <span>{price}</span>
                                    <span>{size}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className={styles.section}>
                        <h3>Bids</h3>
                        <ul>
                            {orderBook.bids.map(([price, size], index) => (
                                <li key={index}>
                                    <span>{price}</span>
                                    <span>{size}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </>
            )}
        </div>
    );
};

export default OrderBook;
