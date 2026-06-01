import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface WsAccountBalanceDetail {
    ccy: string;
    availBal: string;
    eqUsd: number;
    price: number | null;
}

export interface WsAccountBalanceResponse {
    totalEq: number | string;
    details: WsAccountBalanceDetail[];
}

// Храним балансы отдельно для каждой биржи
interface AccountState {
    balancesByExchange: Record<string, WsAccountBalanceResponse>;
    selectedExchangeId: string | null;
}

const initialState: AccountState = {
    balancesByExchange: {},
    selectedExchangeId: null,
};

const accountSlice = createSlice({
    name: "account",
    initialState,
    reducers: {
        mergeAccountData: (state, action: PayloadAction<WsAccountBalanceResponse & { exchangeId?: string }>): void => {
            const exchangeId = action.payload.exchangeId || state.selectedExchangeId;
            if (!exchangeId) return;

            if (!state.balancesByExchange[exchangeId]) {
                state.balancesByExchange[exchangeId] = {
                    totalEq: 0,
                    details: [],
                };
            }

            const currentBalance = state.balancesByExchange[exchangeId];
            const detailMap = new Map<string, WsAccountBalanceDetail>();

            // Текущие детали
            currentBalance.details.forEach((detail): void => {
                detailMap.set(detail.ccy, detail);
            });

            // Новые детали (обновляем или добавляем)
            action.payload.details.forEach((detail): void => {
                detailMap.set(detail.ccy, detail);
            });

            currentBalance.details = Array.from(detailMap.values());
            currentBalance.totalEq = action.payload.totalEq;
        },
        setSelectedExchange: (state, action: PayloadAction<string | null>): void => {
            state.selectedExchangeId = action.payload;
        },
        clearAccountData: (state): void => {
            state.balancesByExchange = {};
            state.selectedExchangeId = null;
        },
    },
});

export const { mergeAccountData, setSelectedExchange, clearAccountData } = accountSlice.actions;

// Селекторы для обратной совместимости
export const selectTotalBalance = (state: { account: AccountState }): number => {
    const exchangeId = state.account.selectedExchangeId;
    if (!exchangeId) return 0;
    const balance = state.account.balancesByExchange[exchangeId];
    return balance ? Number(balance.totalEq || 0) : 0;
};

export const selectAccountDetails = (state: { account: AccountState }): WsAccountBalanceDetail[] => {
    const exchangeId = state.account.selectedExchangeId;
    if (!exchangeId) return [];
    const balance = state.account.balancesByExchange[exchangeId];
    return balance?.details || [];
};

export default accountSlice.reducer;
