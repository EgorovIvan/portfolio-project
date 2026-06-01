import React, { useState, useEffect, useMemo } from "react";
import "./MyExchanges.scss";
import Sidebar from "../../components/Sidebar/Sidebar.tsx";
import SupportedExchanges from "../../components/SupportedExchanges/SupportedExchanges.tsx";
import ExchangeKeyModal from "../../components/UI/ExchangeKeyModal/ExchangeKeyModal.tsx";
import ConfirmationDialog from "../../components/UI/ConfirmationDialog/ConfirmationDialog.tsx";
import apiClient from "../../api/axiosInstance.ts";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store.ts";
import DeleteIcon from "../../components/UI/Icons/DeleteIcon/DeleteIcon.tsx";

interface ExchangeKey {
    id: string;
    exchangeName: string;
    label?: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

interface ExchangeWithBalance extends ExchangeKey {
    balance?: number;
    isConnected: boolean;
    logo: string;
}

const exchangeLogos: Record<string, string> = {
    OKX: "/images/exchanges/okx.png",
    Binance: "/images/exchanges/binance.svg",
    Bybit: "/images/exchanges/bybit.png",
    Kucoin: "/images/exchanges/kcs.svg",
    KuCoin: "/images/exchanges/kcs.svg",
};

const MyExchanges: React.FC = () => {
    const [dbExchanges, setDbExchanges] = useState<ExchangeKey[]>([]);
    const [exchangeBalances, setExchangeBalances] = useState<Record<string, { totalEq: string; hasBalance: boolean }>>({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedExchange, setSelectedExchange] = useState<{
        exchangeName: string;
        exchangeId?: string;
        existingData?: {
            apiKey: string;
            apiSecret: string;
            passphrase: string;
            label?: string;
        };
    } | null>(null);
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
    const [saveConfirmOpen, setSaveConfirmOpen] = useState(false);
    const [exchangeToDelete, setExchangeToDelete] = useState<string | null>(null);
    const [pendingSaveData, setPendingSaveData] = useState<any>(null);

    useEffect(() => {
        fetchExchanges();
    }, []);

    const fetchExchanges = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await apiClient.get<ExchangeKey[]>("/exchange-keys");
            setDbExchanges(response.data);
            
            // Загружаем балансы для всех бирж
            const balances: Record<string, { totalEq: string; hasBalance: boolean }> = {};
            for (const exchange of response.data) {
                try {
                    const balanceResponse = await apiClient.get<{ totalEq: string; hasBalance: boolean }>(`/exchange-keys/${exchange.id}/balance`);
                    balances[exchange.id] = {
                        totalEq: balanceResponse.data.totalEq,
                        hasBalance: balanceResponse.data.hasBalance
                    };
                } catch (err) {
                    console.warn(`Failed to fetch balance for exchange ${exchange.id}:`, err);
                    balances[exchange.id] = {
                        totalEq: '0',
                        hasBalance: false
                    };
                }
            }
            setExchangeBalances(balances);
        } catch (err: any) {
            console.error("Error fetching exchanges:", err);
            setError(err.response?.data?.error || "Ошибка при загрузке бирж");
        } finally {
            setLoading(false);
        }
    };

    const exchanges: ExchangeWithBalance[] = useMemo(
        () =>
            dbExchanges.map((exchange) => {
                // Используем баланс конкретной биржи из exchangeBalances
                const balanceData = exchangeBalances[exchange.id];
                const balance = balanceData ? Number(balanceData.totalEq || 0) : undefined;
                // Биржа подключена только если у неё есть баланс
                const isConnected = balanceData?.hasBalance || false;

                return {
                    ...exchange,
                    balance,
                    isConnected,
                    logo: exchangeLogos[exchange.exchangeName] || "/images/exchanges/default.png",
                };
            }),
        [dbExchanges, exchangeBalances]
    );

    const handleAddExchange = (exchangeName: string) => {
        // Явно очищаем exchangeId при добавлении новой биржи
        console.log("Adding new exchange:", exchangeName);
        setSelectedExchange({
            exchangeName,
            exchangeId: undefined, // Явно убираем exchangeId для нового ключа
        });
        setModalOpen(true);
    };

    const handleEditExchange = (exchange: ExchangeWithBalance) => {
        setSelectedExchange({
            exchangeName: exchange.exchangeName,
            exchangeId: exchange.id,
            existingData: {
                // Не показываем существующие ключи из соображений безопасности
                apiKey: "",
                apiSecret: "",
                passphrase: "",
                label: exchange.label,
            },
        });
        setModalOpen(true);
    };

    const handleSaveExchange = async (data: {
        exchangeName: string;
        apiKey: string;
        apiSecret: string;
        passphrase: string;
        label?: string;
    }) => {
        setPendingSaveData(data);
        setSaveConfirmOpen(true);
    };

    const confirmSave = async () => {
        if (!pendingSaveData || !selectedExchange) return;

        try {
            console.log("Saving exchange key:", { 
                exchangeId: selectedExchange.exchangeId, 
                exchangeName: pendingSaveData.exchangeName,
                hasExchangeId: !!selectedExchange.exchangeId,
                selectedExchange: selectedExchange
            });
            
            let response;
            // ВАЖНО: Если exchangeId есть, это обновление существующего ключа
            // Если exchangeId НЕТ, это добавление нового ключа (даже для той же биржи)
            if (selectedExchange.exchangeId) {
                // Обновление существующего ключа
                console.log("Updating existing exchange key:", selectedExchange.exchangeId);
                response = await apiClient.put(`/exchange-keys/${selectedExchange.exchangeId}`, pendingSaveData);
            } else {
                // Добавление нового ключа (может быть несколько ключей для одной биржи)
                console.log("Creating new exchange key (POST)");
                response = await apiClient.post("/exchange-keys", pendingSaveData);
            }
            
            console.log("Exchange key saved successfully:", response.data);
            
            // Закрываем диалог подтверждения и модальное окно только после успешного сохранения
            setSaveConfirmOpen(false);
            setModalOpen(false);
            setSelectedExchange(null);
            setPendingSaveData(null);
            setError(null); // Очищаем ошибки при успешном сохранении
            // Обновляем список бирж и балансы
            await fetchExchanges();
        } catch (err: any) {
            console.error("Error saving exchange:", err);
            const errorData = err.response?.data || {};
            let errorMessage = errorData.error || err.message || "Ошибка при сохранении биржи";
            
            // Добавляем детали ошибки, если они есть
            if (errorData.details) {
                const details = typeof errorData.details === 'object' 
                    ? Object.values(errorData.details).filter(Boolean).join(', ')
                    : errorData.details;
                if (details) {
                    errorMessage += `: ${details}`;
                }
            }
            
            setError(errorMessage);
            // Закрываем диалог подтверждения, но оставляем модальное окно открытым, чтобы показать ошибку
            setSaveConfirmOpen(false);
            // Не закрываем модальное окно при ошибке, чтобы пользователь мог увидеть ошибку и попробовать снова
        }
    };

    const handleDeleteExchange = (exchangeId: string) => {
        setExchangeToDelete(exchangeId);
        setDeleteConfirmOpen(true);
    };

    const confirmDelete = async () => {
        if (!exchangeToDelete) return;

        try {
            await apiClient.delete(`/exchange-keys/${exchangeToDelete}`);
            setDeleteConfirmOpen(false);
            setExchangeToDelete(null);
            await fetchExchanges();
        } catch (err: any) {
            console.error("Error deleting exchange:", err);
            setError(err.response?.data?.error || "Ошибка при удалении биржи");
        }
    };

    // const handleReloadAPI = async (exchangeId: string) => {
    //     try {
    //         await fetchExchanges();
    //     } catch (err) {
    //         console.error("Error reloading exchange:", err);
    //     }
    // };

    if (loading) {
        return (
            <div className="container">
                <Sidebar />
                <main className="main-exchanges">
                    <div className="my-exchanges">
                        <div className="loading">Загрузка бирж...</div>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="container">
            <Sidebar />
            <main className="main-exchanges">
                <div className="my-exchanges">
                    <h1 className="my-exchanges__title">Мои биржи</h1>
                    {error && <div className="my-exchanges__error">{error}</div>}

                    <SupportedExchanges onExchangeClick={handleAddExchange} />

                    {exchanges.length > 0 && (
                        <div className="my-exchanges__added-section">
                            <h2 className="my-exchanges__added-title">Добавленные биржи</h2>
                            <div className="my-exchanges__container">
                                {exchanges.map((exchange) => (
                                    <div
                                        key={exchange.id}
                                        className={`exchange-card ${
                                            exchange.isConnected
                                                ? "exchange-card--connected"
                                                : "exchange-card--disconnected"
                                        }`}
                                    >
                                        <div className="exchange-card__header">
                                            <div className="exchange-card__logo-title">
                                                <div className="exchange-card__logo-wrapper">
                                                    <img
                                                        src={exchange.logo}
                                                        alt={`${exchange.exchangeName} logo`}
                                                        className="exchange-card__logo"
                                                        onError={(e) => {
                                                            const target = e.target as HTMLImageElement;
                                                            target.src = "/images/exchanges/default.png";
                                                        }}
                                                    />
                                                </div>
                                                <div className="exchange-card__title-wrapper">
                                                    <div className="exchange-card__title-row">
                                                        <h2 className="exchange-card__title">
                                                            {exchange.exchangeName}
                                                        </h2>
                                                        <button
                                                            className={`exchange-card__status-indicator ${
                                                                exchange.isConnected
                                                                    ? "exchange-card__status-indicator--connected"
                                                                    : "exchange-card__status-indicator--disconnected"
                                                            }`}
                                                            type="button"
                                                            title={
                                                                exchange.isConnected
                                                                    ? "Подключено к бирже"
                                                                    : "Нет подключения к бирже"
                                                            }
                                                        >
                                                            <span className="exchange-card__status-dot" />
                                                        </button>
                                                    </div>
                                                    {exchange.label && (
                                                        <span className="exchange-card__label">
                                                            {exchange.label}
                                                        </span>
                                                    )}
                                                    <span className="exchange-card__id">ID: {exchange.id.slice(0, 8)}</span>
                                                </div>
                                            </div>
                                            <div className="exchange-card__delete-wrapper">
                                                <DeleteIcon
                                                    size={24}
                                                    color="#ef4444"
                                                    onClick={() => handleDeleteExchange(exchange.id)}
                                                />
                                            </div>
                                        </div>

                                        <div className="exchange-card__info">
                                            <div className="exchange-card__balance">
                                                <span className="exchange-card__balance-label">Баланс:</span>
                                                <span className="exchange-card__balance-value">
                                                    {exchange.balance !== null && exchange.balance !== undefined
                                                        ? `$${exchange.balance.toFixed(2)}`
                                                        : "—"}
                                                </span>
                                            </div>

                                            <div className="exchange-card__status" />
                                        </div>

                                        <div className="exchange-card__actions">
                                            <button
                                                className="exchange-card__api-button"
                                                onClick={() => handleEditExchange(exchange)}
                                            >
                                                Заменить API ключ
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {exchanges.length === 0 && !loading && (
                        <div className="my-exchanges__empty">
                            <p>У вас пока нет добавленных бирж</p>
                            <p className="my-exchanges__empty-hint">
                                Добавьте API ключи для биржи из списка поддерживаемых выше
                            </p>
                        </div>
                    )}
                </div>

                {selectedExchange && (
                    <ExchangeKeyModal
                        isOpen={modalOpen}
                        exchangeName={selectedExchange.exchangeName}
                        exchangeId={selectedExchange.exchangeId}
                        existingData={selectedExchange.existingData || undefined}
                        onClose={() => {
                            setModalOpen(false);
                            setSelectedExchange(null);
                        }}
                        onSave={handleSaveExchange}
                    />
                )}

                <ConfirmationDialog
                    isOpen={saveConfirmOpen}
                    title="Подтверждение сохранения"
                    message="Вы уверены, что хотите сохранить API ключи для этой биржи?"
                    confirmText="Сохранить"
                    cancelText="Отмена"
                    type="info"
                    onConfirm={confirmSave}
                    onCancel={() => {
                        setSaveConfirmOpen(false);
                        setPendingSaveData(null);
                    }}
                />

                <ConfirmationDialog
                    isOpen={deleteConfirmOpen}
                    title="Подтверждение удаления"
                    message="Вы уверены, что хотите удалить эту биржу? Это действие нельзя отменить."
                    confirmText="Удалить"
                    cancelText="Отмена"
                    type="danger"
                    onConfirm={confirmDelete}
                    onCancel={() => {
                        setDeleteConfirmOpen(false);
                        setExchangeToDelete(null);
                    }}
                />
            </main>
        </div>
    );
};

export default MyExchanges;
