import React from "react";
import "./SupportedExchanges.scss";

interface SupportedExchange {
    id: string;
    name: string;
    logo: string;
}

interface SupportedExchangesProps {
    onExchangeClick?: (exchangeName: string) => void;
}

const supportedExchanges: SupportedExchange[] = [
    {
        id: "okx",
        name: "OKX",
        logo: "/images/exchanges/okx.png",
    },
    {
        id: "binance",
        name: "Binance",
        logo: "/images/exchanges/binance.svg",
    },
    {
        id: "bybit",
        name: "Bybit",
        logo: "/images/exchanges/bybit.png",
    },
    {
        id: "kucoin",
        name: "KuCoin",
        logo: "/images/exchanges/kcs.svg",
    },
];

const SupportedExchanges: React.FC<SupportedExchangesProps> = ({ onExchangeClick }) => {
    return (
        <div className="supported-exchanges">
            <h2 className="supported-exchanges__title">Поддерживаемые биржи</h2>
            <div className="supported-exchanges__list">
                {supportedExchanges.map((exchange) => (
                    <div
                        key={exchange.id}
                        className="supported-exchange-card"
                        onClick={() => onExchangeClick?.(exchange.name)}
                    >
                        <div className="supported-exchange-card__logo-wrapper">
                            <img
                                src={exchange.logo}
                                alt={`${exchange.name} logo`}
                                className="supported-exchange-card__logo"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = "/images/exchanges/default.png";
                                }}
                            />
                        </div>
                        <span className="supported-exchange-card__name">{exchange.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SupportedExchanges;
