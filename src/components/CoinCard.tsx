import React from "react";

interface CoinCardProps {
    balance: number | undefined;
    pnlDaily: number | undefined;
    pnlMonthly: number | undefined;
    pnlTotal: number | undefined;
}

const CoinCard: React.FC<CoinCardProps> = ({ balance, pnlDaily, pnlMonthly, pnlTotal }) => {
    return (
        <div className="coin-card">
            <h3>Account Summary</h3>
            {pnlDaily}
            <p>Total Balance: ${balance ?? 2}</p>
            <p>Daily P&L: ${pnlDaily ?? 2}</p>
            <p>Monthly P&L: ${pnlMonthly ?? 2}</p>
            <p>Total P&L: ${pnlTotal ?? 2}</p>
        </div>
    );
};

export default CoinCard;
