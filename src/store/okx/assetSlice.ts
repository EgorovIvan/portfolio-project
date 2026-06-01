import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { AssetMetric, fetchAssetsDetails } from "../../services/apiService";

interface AssetState {
    data: AssetMetric[]; // Данные о средних ценах (массив объектов)
    loading: boolean; // Состояние загрузки
    error: string | null; // Ошибка
    lastUpdated: number | null; // Метка времени обновления
}

const initialState: AssetState = {
    data: [],
    loading: false,
    error: null,
    lastUpdated: null,
};

// Асинхронный thunk для получения средних цен
// Принимает необязательный exchangeId, чтобы привязать метрики к конкретной бирже
export const getAssetsDetails = createAsyncThunk<
    AssetMetric[], // Тип успешного результата
    string | undefined, // exchangeId
    { rejectValue: string } // Тип ошибки
>("assets/getAssetsDetails", async (exchangeId, thunkAPI) => {
    try {
        const data = await fetchAssetsDetails(exchangeId);
        // console.log(data);
        return data;
    } catch (err: unknown) {
        if (typeof err === "object" && err !== null && "response" in err) {
            const error = err as { response?: { data?: { message?: string } } };
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Failed to fetch average prices"
            );
        }
        return thunkAPI.rejectWithValue("Failed to fetch average prices");
    }
});

export const assetSlice = createSlice({
    name: "assets",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getAssetsDetails.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAssetsDetails.fulfilled, (state, action) => {
                state.data = action.payload; // Сохраняем массив объектов
                state.loading = false;
                state.error = null;
            })
            .addCase(getAssetsDetails.rejected, (state, action) => {
                state.error = action.payload || "Unknown error";
                state.loading = false;
            });
    },
});

export const selectAssets = (state: RootState) => state.assets;

// Мемоизированный селектор для PnL summary
export const selectPnLSummary = createSelector(
    [selectAssets],
    (assetsState) => {
        const assets = assetsState.data;

        const totalPnL = assets.reduce((sum, asset) => sum + asset.pnlAllTime, 0);
        const dailyPnL = assets.reduce((sum, asset) => sum + asset.pnlToday, 0);
        const monthlyPnL = assets.reduce((sum, asset) => sum + asset.pnlThisMonth, 0);

        return {
            totalPnL,
            dailyPnL,
            monthlyPnL,
        };
    }
);

export default assetSlice.reducer;
