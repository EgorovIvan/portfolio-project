import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";
import axiosInstance from "../../api/axiosInstance";
import { OpenOrder } from "../../types/okxTypes.ts";

interface OrderState {
    openOrders: OpenOrder[];
    loading: boolean;
    error: string | null;
    lastCancelledId: string | null;
}

const initialState: OrderState = {
    openOrders: [],
    loading: false,
    error: null,
    lastCancelledId: null,
};

export const fetchOpenOrders = createAsyncThunk<OpenOrder[], void, { rejectValue: string }>(
    "orders/fetchOpenOrders",
    async (_, thunkAPI) => {
        try {
            const url = "/assets/open-orders";
            console.log("[fetchOpenOrders] Requesting:", url);
            const response = await axiosInstance.get(url);
            console.log("[fetchOpenOrders] Success:", { count: response.data?.length || 0, data: response.data });
            return response.data;
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string; error?: string }; status?: number } };
            const errorMessage = error.response?.data?.message || error.response?.data?.error || "Failed to fetch open orders";
            console.error("[fetchOpenOrders] Error:", {
                status: error.response?.status,
                message: errorMessage,
                url: error.response?.config?.url,
                fullError: err
            });
            return thunkAPI.rejectWithValue(errorMessage);
        }
    }
);

export const cancelOrder = createAsyncThunk<
    string, // ordId отмененного ордера
    string, // ordId для отмены
    { rejectValue: string }
>("orders/cancelOrder", async (ordId, thunkAPI) => {
    try {
        const url = "/assets/cancel-order";
        console.log("[cancelOrder] Requesting:", url, { ordId });
        await axiosInstance.post(url, { ordId });
        console.log("[cancelOrder] Success:", ordId);
        return ordId;
    } catch (err: unknown) {
        const error = err as { response?: { data?: { message?: string; error?: string }; status?: number } };
        const errorMessage = error.response?.data?.message || error.response?.data?.error || "Failed to cancel order";
        console.error("[cancelOrder] Error:", {
            status: error.response?.status,
            message: errorMessage,
            ordId,
            fullError: err
        });
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const orderSlice = createSlice({
    name: "orders",
    initialState,
    reducers: {
        clearLastCancelled: (state) => {
            state.lastCancelledId = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchOpenOrders.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchOpenOrders.fulfilled, (state, action) => {
                state.openOrders = action.payload;
                state.loading = false;
            })
            .addCase(fetchOpenOrders.rejected, (state, action) => {
                state.error = action.payload || "Unknown error";
                state.loading = false;
            })
            .addCase(cancelOrder.fulfilled, (state, action) => {
                state.openOrders = state.openOrders.filter(
                    (order) => order.ordId !== action.payload
                );
                state.lastCancelledId = action.payload;
            });
    },
});

export const { clearLastCancelled } = orderSlice.actions;

export const selectOpenOrders = (state: RootState) => state.orders.openOrders;
export const selectOrdersLoading = (state: RootState) => state.orders.loading;
export const selectOrdersError = (state: RootState) => state.orders.error;
export const selectLastCancelledId = (state: RootState) => state.orders.lastCancelledId;

export default orderSlice.reducer;
