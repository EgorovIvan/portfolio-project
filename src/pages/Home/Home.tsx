import React from "react";
import Sidebar from "../../components/Sidebar/Sidebar.tsx";
import "./Home.scss";
// import OrderBook from "../../test/OrderBook/OrderBook.tsx";
// import PriceChart from "../../test/PriceChart/PriceChart.tsx";
// import AuthForm from "../../test/AuthForm/AuthForm.tsx";

const exchanges = [
    { name: "OKX", icon: "/images/exchanges/okx.png" },
    { name: "Binance", icon: "/images/exchanges/binance.svg" },
    { name: "Bybit", icon: "/images/exchanges/bybit.png" },
    { name: "Kucoin", icon: "/images/exchanges/kcs.svg" },
];

const Home: React.FC = () => {
    return (
        <div className="container">
            <Sidebar />
            <main className="home-content">
                <div className="home-content__container">
                    {/* Заголовок */}
                    <h1 className="home-content__title">
                        Актуальная информация о ваших криптоактивах
                    </h1>

                    {/* Описание */}
                    <p className="home-content__description">
                        Мы отслеживаем изменения курса монет в реальном времени на популярных
                        биржах, чтобы вы всегда были в курсе состояния вашего портфеля.
                    </p>

                    {/* Блок с биржами */}
                    <div className="home-content__exchanges">
                        {exchanges.map((exchange, index) => (
                            <div key={index} className="home-content__exchange">
                                <img
                                    src={exchange.icon}
                                    alt={`${exchange.name} logo`}
                                    className="home-content__exchange-icon"
                                />
                                <span className="home-content__exchange-name">{exchange.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/*<OrderBook />*/}
            {/*<PriceChart />*/}
            {/*<AuthForm />*/}
        </div>
    );
};

export default Home;
