import React from "react";
import "./AccountGeneraInfo.scss";
import { formatCurrency } from "../../../helpers/formatCurrency.ts";
import { useSelector } from "react-redux";
import { selectPnLSummary } from "../../../store/okx/assetSlice.ts";
import { selectTotalBalance } from "../../../store/okx/accountSlice.ts";

const AccountGeneraInfo: React.FC = () => {
    const { totalPnL, dailyPnL, monthlyPnL } = useSelector(selectPnLSummary);
    const totalBalance = useSelector(selectTotalBalance);
    // Форматируем значения
    const formatValue = (value: number) => formatCurrency(value, "$", value >= 0);

    const getPercentage = (value: number, balance: number): string => {
        if (balance <= 0) return "0%";
        const percent = ((value / balance) * 100).toFixed(2);
        return `${percent}%`;
    };

    return (
        <div className="account-info">
            {/* Заголовок */}
            <div className="account-info__header">
                <h6 className="account-info__title">Общий баланс</h6>
                <p className="account-info__balance">
                    {formatCurrency(Number(totalBalance), "$", null)}
                </p>
            </div>

            {/* Строки с P&L */}
            <div className="account-info__rows">
                {/* P&L за сутки */}
                <div className="account-info__row">
                    <div className="account-info__label">P&L в сутки</div>
                    <span className="account-info__amount">{formatValue(dailyPnL)}</span>
                    <span
                        className={`account-info__percentage ${
                            dailyPnL >= 0 ? "profit" : "loss"
                        }`}
                    >
                        {getPercentage(dailyPnL, totalBalance)}{" "}
                        {dailyPnL >= 0 ? (
                            <span className="arrow up">↑</span>
                        ) : (
                            <span className="arrow down">↓</span>
                        )}
                    </span>
                </div>

                {/* P&L за месяц */}
                <div className="account-info__row">
                    <div className="account-info__label">P&L в месяц</div>
                    <span className="account-info__amount">{formatValue(monthlyPnL)}</span>
                    <span
                        className={`account-info__percentage ${
                            monthlyPnL >= 0 ? "profit" : "loss"
                        }`}
                    >
                        {getPercentage(monthlyPnL, totalBalance)}{" "}
                        {monthlyPnL >= 0 ? (
                            <span className="arrow up">↑</span>
                        ) : (
                            <span className="arrow down">↓</span>
                        )}
                    </span>
                </div>

                {/* P&L за всё время */}
                <div className="account-info__row">
                    <div className="account-info__label">P&L за всё время</div>
                    <span className="account-info__amount">{formatValue(totalPnL)}</span>
                    <div
                        className={`account-info__percentage ${
                            totalPnL >= 0 ? "profit" : "loss"
                        }`}
                    >
                        {getPercentage(totalPnL, totalBalance)}{" "}
                        {totalPnL >= 0 ? (
                            <div className="arrow up">↑</div>
                        ) : (
                            <div className="arrow down">↓</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountGeneraInfo;
