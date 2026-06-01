import React, { useState, useEffect, useMemo } from "react";
import "./Dashboard.scss";
import Sidebar from "../../components/Sidebar/Sidebar.tsx";
import Select from "../../components/UI/Select/Select.tsx";
import { Option } from "../../components/UI/Select/Select.tsx";
import Search from "../../components/UI/Search/Search.tsx";
import Tabs, { Tab } from "../../components/UI/Tabs/Tabs.tsx";
import AccountGeneraInfo from "../../components/business/AccountGeneraInfo/AccountGeneraInfo.tsx";
import FearAndGreedIndex from "../../components/business/FearAndGreedIndex/FearAndGreedIndex.tsx";
import CandleStickChart from "../../components/CandlestickChart/CandlestickChart.tsx";
import MainTable from "../../components/business/MainTable/MainTable.tsx";
import OpenOrdersTable from "../../components/business/OpenOrdersTable/OpenOrdersTable.tsx";
import HistoryTable from "../../components/business/HistoryTable/OrderHistoryTable.tsx";

import { subscribeToWebSocket } from "../../services/wsService.ts";
import { useDispatch } from "react-redux";
import { mergeAccountData, WsAccountBalanceResponse, setSelectedExchange } from "../../store/okx/accountSlice";
import apiClient from "../../api/axiosInstance.ts";
import { getAssetsDetails } from "../../store/okx/assetSlice";
import { useAppDispatch } from "../../hooks/reduxHooks.ts";

const tabs: Tab[] = [
    { id: "overview", label: "Обзор" },
    { id: "open-orders", label: "Открытые ордера" },
    { id: "history", label: "История" },
];

interface ExchangeKey {
    id: string;
    exchangeName: string;
    label?: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

interface ExchangeBalance {
    exchangeId: string;
    totalEq: string;
    hasBalance: boolean;
}

const exchangeLogos: Record<string, string> = {
    OKX: "/images/exchanges/okx.png",
    Binance: "/images/exchanges/binance.svg",
    Bybit: "/images/exchanges/bybit.png",
    Kucoin: "/images/exchanges/kcs.svg",
    KuCoin: "/images/exchanges/kcs.svg",
};

const exchangeColors: Record<string, string> = {
    OKX: "#000",
    Binance: "#f9b736",
    Bybit: "#f7a600",
    Kucoin: "rgb(65, 230, 175)",
    KuCoin: "rgb(65, 230, 175)",
};

const Dashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<string>(tabs[0].id);
    const [exchanges, setExchanges] = useState<ExchangeKey[]>([]);
    const [exchangeBalances, setExchangeBalances] = useState<Record<string, ExchangeBalance>>({});
    const [selectedExchangeId, setSelectedExchangeId] = useState<string | null>(null);
    const [wsUnsubscribe, setWsUnsubscribe] = useState<(() => void) | null>(null);
    const dispatch = useDispatch();
    const appDispatch = useAppDispatch();

    // Загружаем список бирж и их балансы при монтировании
    useEffect(() => {
        const fetchExchanges = async () => {
            try {
                const response = await apiClient.get<ExchangeKey[]>("/exchange-keys");
                // Показываем все биржи (не только активные), так как у них может быть баланс
                setExchanges(response.data);
                
                // Загружаем балансы для всех бирж
                const balances: Record<string, ExchangeBalance> = {};
                for (const exchange of response.data) {
                    try {
                        const balanceResponse = await apiClient.get<{ totalEq: string; hasBalance: boolean }>(`/exchange-keys/${exchange.id}/balance`);
                        balances[exchange.id] = {
                            exchangeId: exchange.id,
                            totalEq: balanceResponse.data.totalEq,
                            hasBalance: balanceResponse.data.hasBalance
                        };
                    } catch (err) {
                        console.warn(`Failed to fetch balance for exchange ${exchange.id}:`, err);
                        balances[exchange.id] = {
                            exchangeId: exchange.id,
                            totalEq: '0',
                            hasBalance: false
                        };
                    }
                }
                setExchangeBalances(balances);
                
                // Пытаемся восстановить выбранную биржу из localStorage
                const storedId = localStorage.getItem("dashboardSelectedExchangeId");
                if (storedId && response.data.some((ex) => ex.id === storedId)) {
                    setSelectedExchangeId(storedId);
                    dispatch(setSelectedExchange(storedId));
                } else {
                    // По умолчанию ничего не выбрано, пока пользователь сам не выберет
                    setSelectedExchangeId(null);
                    dispatch(setSelectedExchange(null));
                }
            } catch (err) {
                console.error("Error fetching exchanges:", err);
            }
        };

        fetchExchanges();
    }, []);

    // Формируем опции для Select - показываем ВСЕ биржи
    const exchangeOptions: Option[] = useMemo(() => {
        return exchanges.map((exchange) => {
            // Используем баланс из exchangeBalances для каждой биржи
            const balanceData = exchangeBalances[exchange.id];
            const balance = balanceData ? Number(balanceData.totalEq || 0) : undefined;

            return {
                value: exchange.id,
                label: exchange.label || exchange.exchangeName,
                icon: exchangeLogos[exchange.exchangeName] || "/images/exchanges/default.png",
                color: exchangeColors[exchange.exchangeName] || "#fff",
                balance,
                id: exchange.id,
            };
        });
    }, [exchanges, exchangeBalances]);

    // Находим выбранную биржу для отображения в Select
    const selectedExchange = useMemo(() => {
        return exchanges.find((ex) => ex.id === selectedExchangeId);
    }, [exchanges, selectedExchangeId]);

    const handleChange = async (exchangeId: string): Promise<void> => {
        try {
            // Отключаем предыдущий WebSocket перед сменой биржи
            if (wsUnsubscribe) {
                wsUnsubscribe();
                setWsUnsubscribe(null);
            }
            
            // Устанавливаем выбранную биржу как активную (опционально, для совместимости)
            // Но WebSocket будет использовать exchangeId напрямую
            await apiClient.put(`/exchange-keys/${exchangeId}/activate`);
            
            // Устанавливаем выбранную биржу в Redux
            dispatch(setSelectedExchange(exchangeId));
            setSelectedExchangeId(exchangeId);
            // Сохраняем выбор в localStorage
            localStorage.setItem("dashboardSelectedExchangeId", exchangeId);
            
            // Обновляем список бирж
            const response = await apiClient.get<ExchangeKey[]>("/exchange-keys");
            setExchanges(response.data);
            
            // Обновляем баланс выбранной биржи
            try {
                const balanceResponse = await apiClient.get<{ totalEq: string; hasBalance: boolean }>(`/exchange-keys/${exchangeId}/balance`);
                setExchangeBalances(prev => ({
                    ...prev,
                    [exchangeId]: {
                        exchangeId,
                        totalEq: balanceResponse.data.totalEq,
                        hasBalance: balanceResponse.data.hasBalance
                    }
                }));
            } catch (err) {
                console.warn(`Failed to fetch balance for exchange ${exchangeId}:`, err);
                // Если баланс не получен, помечаем как нерабочую
                setExchangeBalances(prev => ({
                    ...prev,
                    [exchangeId]: {
                        exchangeId,
                        totalEq: '0',
                        hasBalance: false
                    }
                }));
            }
        } catch (err) {
            console.error("Error activating exchange:", err);
        }
    };

    // Подключаемся к WebSocket и загружаем данные только при выборе РАБОТАЮЩЕЙ биржи
    useEffect(() => {
        // ВАЖНО: WebSocket запускается ТОЛЬКО когда выбрана биржа
        if (!selectedExchangeId) {
            // Если биржа не выбрана, отключаем WebSocket и очищаем данные
            if (wsUnsubscribe) {
                wsUnsubscribe();
                setWsUnsubscribe(null);
            }
            return;
        }

        // Если для выбранной биржи нет баланса (hasBalance === false),
        // не запускаем WebSocket, так как ключ нерабочий или пустой
        const balanceInfo = exchangeBalances[selectedExchangeId];
        if (!balanceInfo || !balanceInfo.hasBalance) {
            console.warn("[Dashboard] Selected exchange has no balance or is invalid, skipping WebSocket connection");
            if (wsUnsubscribe) {
                wsUnsubscribe();
                setWsUnsubscribe(null);
            }
            return;
        }

        const token = localStorage.getItem("accessToken");
        if (!token) {
            console.warn("[Dashboard] No token found, skipping WebSocket connection");
            return;
        }

        // В dev режиме используем относительный путь через Vite proxy
        let wsUrl: string;
        if (import.meta.env.DEV) {
            // Добавляем exchangeId в URL как query параметр
            wsUrl = `/ws?exchangeId=${selectedExchangeId}`;
        } else {
            const baseUrl = import.meta.env.VITE_WS_URL || "/ws";
            wsUrl = `${baseUrl}?exchangeId=${selectedExchangeId}`;
        }
        console.log(`[Dashboard] WebSocket URL: ${wsUrl}, exchangeId: ${selectedExchangeId}`);
        
        // Загружаем метрики активов при выборе конкретной биржи
        appDispatch(getAssetsDetails(selectedExchangeId));

        // Отключаем предыдущее подключение перед созданием нового
        if (wsUnsubscribe) {
            wsUnsubscribe();
        }

        // Устанавливаем выбранную биржу в Redux
        dispatch(setSelectedExchange(selectedExchangeId));

        const unsubscribe = subscribeToWebSocket(
            wsUrl,
            (newData: WsAccountBalanceResponse): void => {
                // Обновляем баланс только для выбранной биржи, передавая exchangeId
                dispatch(mergeAccountData({ ...newData, exchangeId: selectedExchangeId }));
                
                // Обновляем баланс выбранной биржи в локальном состоянии
                if (selectedExchangeId && newData.totalEq) {
                    setExchangeBalances(prev => ({
                        ...prev,
                        [selectedExchangeId]: {
                            exchangeId: selectedExchangeId,
                            totalEq: String(newData.totalEq || '0'),
                            hasBalance: parseFloat(String(newData.totalEq || '0')) > 0
                        }
                    }));
                }
            }
        );

        setWsUnsubscribe(() => unsubscribe);

        // Cleanup function
        return () => {
            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, [selectedExchangeId, dispatch, appDispatch]);

    const handleSearch = (query: string): void => {
        console.log("Выполняется поиск:", query);
    };

    const title = "Индекс страха и жадности";

    // Определяем выбранную опцию для Select
    const selectedOption: Option | undefined = useMemo(() => {
        if (!selectedExchange) return undefined;
        
        // Используем баланс из exchangeBalances для выбранной биржи
        const balanceData = exchangeBalances[selectedExchange.id];
        const balance = balanceData ? Number(balanceData.totalEq || 0) : undefined;

        return {
            value: selectedExchange.id,
            label: selectedExchange.label || selectedExchange.exchangeName,
            icon: exchangeLogos[selectedExchange.exchangeName] || "/images/exchanges/default.png",
            color: exchangeColors[selectedExchange.exchangeName] || "#fff",
            balance,
            id: selectedExchange.id,
        };
    }, [selectedExchange, exchangeBalances]);

    return (
        <div className="container">
            <Sidebar />

            <main className="main-content">
                <section className="dashboard-info">
                    <Select
                        options={exchangeOptions}
                        placeholder="Выбрать биржу"
                        onChange={handleChange}
                        selectedOption={selectedOption}
                    />
                    <Search placeholder="Поиск монеты" onSearch={handleSearch} />
                    {selectedExchangeId ? (
                        <>
                            <AccountGeneraInfo />
                            <FearAndGreedIndex title={title} />
                            <Tabs tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
                        </>
                    ) : (
                        <div className="dashboard-empty">
                            <p>Выберите биржу для отображения данных</p>
                        </div>
                    )}
                </section>
                {selectedExchangeId && (
                    <>
                        <CandleStickChart />
                        <section className="table-wrapper">
                            {activeTab === "overview" && <MainTable />}
                            {activeTab === "open-orders" && <OpenOrdersTable />}
                            {activeTab === "history" && <HistoryTable />}
                        </section>
                    </>
                )}
            </main>
        </div>
    );
};

export default Dashboard;
