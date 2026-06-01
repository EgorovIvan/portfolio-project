import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "../api/apiSlice";
import authReducer from "./auth/AuthStore";
import accountReducer from "./okx/accountSlice";
import assetReducer from "./okx/assetSlice";
import orderReducer from "./okx/orderSlice";
import fearGreedReducer from "./fearGreed/fearGreedSlice";
import orderHistoryReducer from "./okx/orderHistorySlice";

export const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer,
        account: accountReducer,
        auth: authReducer,
        assets: assetReducer,
        orders: orderReducer,
        fearGreed: fearGreedReducer,
        orderHistory: orderHistoryReducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
