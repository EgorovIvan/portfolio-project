import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";
import axiosInstance from "../../api/axiosInstance";
import { Fill } from "../../types/okxTypes";

interface OrderHistoryState {
    fills: Fill[];
    loading: boolean;
    error: string | null;
}

const initialState: OrderHistoryState = {
    fills: [],
    loading: false,
    error: null,
};

export const fetchOrderHistory = createAsyncThunk<Fill[], void, { rejectValue: string }>(
    "orderHistory/fetchOrderHistory",
    async (_, thunkAPI) => {
        try {
            // baseURL уже /api, поэтому здесь указываем путь БЕЗ повторного /api
            const response = await axiosInstance.get("/assets/order-history");
            return response.data;
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Failed to fetch order history"
            );
        }
    }
);

export const orderHistorySlice = createSlice({
    name: "orderHistory",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchOrderHistory.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchOrderHistory.fulfilled, (state, action) => {
                state.fills = action.payload;
                state.loading = false;
            })
            .addCase(fetchOrderHistory.rejected, (state, action) => {
                state.error = action.payload || "Unknown error";
                state.loading = false;
            });
    },
});

export const selectOrderHistory = (state: RootState) => state.orderHistory.fills;
export const selectOrderHistoryLoading = (state: RootState) => state.orderHistory.loading;
export const selectOrderHistoryError = (state: RootState) => state.orderHistory.error;

export default orderHistorySlice.reducer;
