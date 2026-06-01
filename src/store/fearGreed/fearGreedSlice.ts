import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "../store";
import {
    FearGreedEntry,
    getFearAndGreedData,
} from "../../services/fearGreed/alternativeMe/getFearAndGreedData.ts";

interface FearGreedState {
    data: FearGreedEntry[];
    loading: boolean;
    error: string | null;
    lastUpdated: number | null;
}

const initialState: FearGreedState = {
    data: [],
    loading: false,
    error: null,
    lastUpdated: null,
};

// Асинхронный thunk для получения данных
export const fetchFearGreedData = createAsyncThunk<
    FearGreedEntry[],
    number,
    { rejectValue: string }
>("fearGreed/fetchData", async (days, thunkAPI) => {
    try {
        return await getFearAndGreedData(days); // <-- вызываем внешнюю функцию
    } catch (error) {
        return thunkAPI.rejectWithValue("Failed to fetch Fear & Greed Index");
    }
});

const fearGreedSlice = createSlice({
    name: "fearGreed",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchFearGreedData.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchFearGreedData.fulfilled, (state, action) => {
                state.data = action.payload;
                state.loading = false;
                state.lastUpdated = Date.now();
            })
            .addCase(fetchFearGreedData.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Unknown error";
            });
    },
});

export default fearGreedSlice.reducer;

// Селекторы
export const selectFearGreed = (state: RootState) => state.fearGreed;

// Мемоизированный селектор для данных за конкретное кол-во дней
export const selectFearGreedByDays = (days: number) => 
    createSelector(
        [selectFearGreed],
        (fearGreedState) => fearGreedState.data.slice(0, days)
    );

// Мемоизированный селектор для сегодняшнего индекса
export const selectTodayFearGreed = createSelector(
    [selectFearGreed],
    (fearGreedState) => fearGreedState.data[0] || null
);

// Мемоизированный селектор для вчерашнего индекса
export const selectYesterdayFearGreed = createSelector(
    [selectFearGreed],
    (fearGreedState) => fearGreedState.data[1] || null
);
