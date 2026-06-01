import React, { useEffect, useState, useMemo } from "react";
import "./MainTable.scss";
import { AssetMetric } from "../../../services/apiService.ts";
import { WsAccountBalanceDetail } from "../../../store/okx/accountSlice.ts";
import { useSelector } from "react-redux";
import { selectAssets } from "../../../store/okx/assetSlice";
import { mapAccountBalanceWithAssetMetric } from "../../../utils/dataUtils";
import { selectAccountDetails, selectTotalBalance } from "../../../store/okx/accountSlice";
import { formatCryptoValue } from "../../../utils/formatCryptoValue.ts";
import { calculatePercentageChange } from "../../../utils/calculatePercentageChange.ts";
import { transformTradeSide } from "../../../utils/transformTradeSide.ts";
import { getFearAndGreedData } from "../../../services/fearGreed/alternativeMe/getFearAndGreedData.ts";

export type CombinedAccountDetails = WsAccountBalanceDetail &
    Omit<AssetMetric, "pnlAllTime" | "pnlToday" | "pnlThisMonth"> & {
        tier?: number;
    };

const InitialProps: CombinedAccountDetails[] = [
    {
        ccy: "",
        availBal: "0",
        eqUsd: 0,
        price: 0,
        avgPrice: null,
        investedUSD: 0,
        lastFill: null,
    },
];

type SortKey =
    | keyof CombinedAccountDetails
    | "changeFromAvg"
    | "changeFromLast"
    | "portfolioPercentage";

const MainTable: React.FC = () => {
    const { data: assets } = useSelector(selectAssets);
    // Используем данные из WebSocket через селекторы
    const accountDetails = useSelector(selectAccountDetails);
    const totalBalance = useSelector(selectTotalBalance);
    const [sortConfig, setSortConfig] = useState<{
        key: SortKey;
        direction: "asc" | "desc";
    } | null>(null);
    const [tiers, setTiers] = useState<{ [key: string]: number }>({});

    const handleTierChange = (ccy: string, value: number) => {
        setTiers((prev) => ({ ...prev, [ccy]: value }));
    };

    // Маппинг данных с использованием useMemo - используем данные из WebSocket
    const mappedData = useMemo(() => {
        if (!accountDetails || accountDetails.length === 0) return InitialProps;

        const data = mapAccountBalanceWithAssetMetric(accountDetails, assets);
        return data.map((item) => ({
            ...item,
            tier: tiers[item.ccy] || 1,
        }));
    }, [accountDetails, assets, tiers]);

    const handleSort = (key: SortKey): void => {
        let direction: "asc" | "desc" = "asc";
        if (sortConfig?.key === key && sortConfig.direction === "asc") {
            direction = "desc";
        }
        setSortConfig({ key, direction });
        // setData((prevData) =>
        //     [...prevData].sort((a, b) => {
        //         // Для числовых значений
        //         if (typeof a[key] === "number" && typeof b[key] === "number") {
        //             return direction === "asc"
        //                 ? (a[key] as number) - (b[key] as number)
        //                 : (b[key] as number) - (a[key] as number);
        //         }
        //
        //         // Для строк (если понадобится в будущем)
        //         return direction === "asc"
        //             ? String(a[key]).localeCompare(String(b[key]))
        //             : String(b[key]).localeCompare(String(a[key]));
        //     })
        // );
    };

    // Функция для получения значения для сортировки
    const getSortValue = (asset: CombinedAccountDetails, key: SortKey): number => {
        switch (key) {
            case "tier":
                return asset.tier || 1;

            case "eqUsd":
                return Number(asset.eqUsd) || 0;

            case "investedUSD":
                return Number(asset.investedUSD) || 0;

            case "changeFromAvg":
                return calculatePercentageChange(asset.price, asset.avgPrice) || 0;

            case "changeFromLast":
                return calculatePercentageChange(asset.price, asset.lastFill?.fillPx) || 0;

            case "portfolioPercentage":
                return totalBalance ? (Number(asset.eqUsd) * 100) / Number(totalBalance) : 0;

            default: {
                const value = asset[key as keyof CombinedAccountDetails];
                return typeof value === "number" ? value : 0;
            }
        }
    };

    const getColorForAveragePrice = (
        currentPrice: number | null,
        averagePrice: number | null
    ): string => {
        if (currentPrice === null || averagePrice === null || averagePrice === 0) {
            return "#fff";
        }
        const diff = ((currentPrice - averagePrice) / averagePrice) * 100;
        if (diff >= 0) return "#fff";
        if (diff > -50) return "#1db954";
        return "#FFA500";
    };

    const getColorForPercentageChange = (value: number | null): string => {
        if (value == null) return "white"; // или любой цвет по умолчанию

        const numValue = Number(value);

        if (isNaN(numValue)) return "gray"; // если не число

        if (numValue >= 0) {
            // Зеленоватый оттенок для положительных значений
            return `rgb(${255 - numValue * 2}, 255, ${255 - numValue * 2})`;
        } else {
            // Красноватый оттенок для отрицательных значений
            return `rgb(255, ${255 + numValue * 2}, ${255 + numValue * 2})`;
        }
    };

    // const isTargetReached = (currentPrice: number, averagePrice: number, targetProfit: number) => {
    //     return (currentPrice / averagePrice) * 100 > targetProfit;
    // };

    // Рендер содержимого
    // const renderContent = () => {
    //     if (error) return <ErrorAlert message={error} />;
    //     if (loading) return <LoadingSpinner />;
    //     return <Table data={sortedData} onSort={handleSort} />;
    // };

    // Реализация сортировки
    const sortedData = useMemo(() => {
        if (!sortConfig) return mappedData;

        return [...mappedData].sort((a, b) => {
            const aValue = getSortValue(a, sortConfig.key);
            const bValue = getSortValue(b, sortConfig.key);

            return sortConfig.direction === "asc" ? aValue - bValue : bValue - aValue;
        });
    }, [mappedData, sortConfig, totalBalance]);

    const calculateResult = (asset: CombinedAccountDetails) => {
        const fillPx = asset.lastFill?.fillPx ?? 0;
        const fillSz = asset.lastFill?.fillSz ?? 0;

        return fillPx * fillSz;
    };

    useEffect(() => {
        // Дополнительный запрос индекса страха и жадности (не влияет на таблицу)
        getFearAndGreedData(1)
            .then((today) => {
                console.log("Fear & Greed today:", today);
            })
            .catch((err) => console.error("Fear & Greed error:", err));
    }, []);

    return (
        <div className="portfolio-table">
            <table>
                <thead>
                    <tr>
                        <th rowSpan={2} onClick={() => handleSort("tier")}>
                            TIER
                            {sortConfig?.key === "tier" &&
                                (sortConfig.direction === "asc" ? " ▲" : " ▼")}
                        </th>
                        <th rowSpan={2}>Монета</th>
                        <th onClick={() => handleSort("availBal")}>
                            Кол-во
                            {sortConfig?.key === "availBal" &&
                                (sortConfig.direction === "asc" ? " ▲" : " ▼")}
                        </th>
                        <th onClick={() => handleSort("eqUsd")}>
                            Ст-ть, USD
                            {sortConfig?.key === "eqUsd" &&
                                (sortConfig.direction === "asc" ? " ▲" : " ▼")}
                        </th>
                        <th>
                            Текущая цена <br />
                            Средняя цена
                            <span
                                className="tooltip-icon"
                                title="Текущая цена — это последняя рыночная цена актива. Средняя цена — средневзвешенная цена всех покупок актива."
                            >
                                ?
                            </span>
                        </th>
                        <th rowSpan={2} onClick={() => handleSort("eqUsd")}>
                            Объём <br />
                            (вложено)
                            {sortConfig?.key === "eqUsd" &&
                                (sortConfig.direction === "asc" ? " ▲" : " ▼")}
                            <span
                                className="tooltip-icon"
                                title="Объём (вложено) — общая сумма средств, вложенная в актив."
                            >
                                ?
                            </span>
                        </th>
                        <th
                            onClick={() => handleSort("eqUsd")}
                            title="% изм. от Средней — процентное изменение текущей цены относительно средней цены."
                        >
                            % изм. <br />
                            от Средней
                            {sortConfig?.key === "eqUsd" &&
                                (sortConfig.direction === "asc" ? " ▲" : " ▼")}
                            <span
                                className="tooltip-icon"
                                title="% изм. от Средней — процентное изменение текущей цены относительно средней цены."
                            >
                                ?
                            </span>
                        </th>
                        <th
                            onClick={() => handleSort("eqUsd")}
                            title="% изм. от Последней — процентное изменение текущей цены относительно цены последней"
                        >
                            % изм. <br />
                            от Последней
                            {sortConfig?.key === "eqUsd" &&
                                (sortConfig.direction === "asc" ? " ▲" : " ▼")}
                            <span
                                className="tooltip-icon"
                                title="% изм. от Последней — процентное изменение текущей цены относительно цены последней сделки."
                            >
                                ?
                            </span>
                        </th>
                        <th title="Последнее действие — тип последней операции (покупка/продажа) и её сумма.">
                            Последнее действие <br />
                            Сумма
                            <span
                                className="tooltip-icon"
                                title="Последнее действие — тип последней операции (покупка/продажа) и её сумма."
                            >
                                ?
                            </span>
                        </th>
                        <th rowSpan={2} onClick={() => handleSort("eqUsd")}>
                            % от портфеля
                            {sortConfig?.key === "eqUsd" &&
                                (sortConfig.direction === "asc" ? " ▲" : " ▼")}
                        </th>
                        <th rowSpan={2}>Цель</th>
                    </tr>
                </thead>
                <tbody>
                    {sortedData?.map((asset: CombinedAccountDetails, index: number) => (
                        <tr key={index} className={index % 2 === 0 ? "even" : "odd"}>
                            <td>
                                <select
                                    value={asset.tier || 1}
                                    onChange={(e) =>
                                        handleTierChange(asset.ccy, parseInt(e.target.value))
                                    }
                                    className="custom-select"
                                >
                                    {[1, 2, 3, 4, 5, 6].map((tier) => (
                                        <option key={tier} value={tier}>
                                            {tier}
                                        </option>
                                    ))}
                                </select>
                            </td>
                            <td>
                                {/*<div>{asset.name}</div>*/}
                                <div>{asset.ccy}</div>
                            </td>
                            <td>
                                <div>{asset.availBal}</div>
                            </td>
                            <td>
                                <div>{formatCryptoValue(asset.eqUsd, "$", 10)}</div>
                            </td>
                            <td>
                                <div>{formatCryptoValue(asset.price, "$", 10)}</div>
                                <div
                                    style={{
                                        color: getColorForAveragePrice(asset.price, asset.avgPrice),
                                    }}
                                >
                                    {formatCryptoValue(asset.avgPrice, "$", 4)}
                                </div>
                            </td>
                            <td>
                                <div>{formatCryptoValue(asset.investedUSD, "$")}</div>
                            </td>
                            <td>
                                <div
                                    style={{
                                        color: getColorForPercentageChange(
                                            calculatePercentageChange(asset.price, asset.avgPrice)
                                        ),
                                    }}
                                >
                                    {(() => {
                                        const percentage = calculatePercentageChange(
                                            asset.price,
                                            asset.avgPrice
                                        );
                                        return percentage !== null ? `${percentage}%` : "-";
                                    })()}
                                </div>
                            </td>
                            <td>
                                <div
                                    style={{
                                        color: getColorForPercentageChange(
                                            calculatePercentageChange(
                                                asset.price,
                                                asset.lastFill?.fillPx
                                            )
                                        ),
                                    }}
                                >
                                    {(() => {
                                        const percentage = calculatePercentageChange(
                                            asset.price,
                                            asset.lastFill?.fillPx
                                        );
                                        return percentage !== null ? `${percentage}%` : "-";
                                    })()}
                                </div>
                            </td>
                            <td>
                                <div
                                // style={{
                                //     color:
                                //         asset.lastAction === "Продажа" ? "#007BFF" : "#d1d4dc",
                                // }}
                                >
                                    <p>{transformTradeSide(asset.lastFill?.side)}</p>
                                    <p>{formatCryptoValue(calculateResult(asset), "$")}</p>
                                </div>
                            </td>
                            <td>
                                {((Number(asset.eqUsd) * 100) / Number(totalBalance)).toFixed(2)} %
                            </td>
                            <td>
                                <div
                                    className="target"
                                    // style={{
                                    //     backgroundColor: isTargetReached(
                                    //         asset.currentPrice,
                                    //         asset.averagePrice,
                                    //         asset.targetProfit
                                    //     )
                                    //         ? "#007BFF"
                                    //         : "fff",
                                    // }}
                                >
                                    {/*{asset.ccy}%*/}0%
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default MainTable;
