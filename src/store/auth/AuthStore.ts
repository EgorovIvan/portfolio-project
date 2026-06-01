import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { loginUser, registerUser } from "../../services/authService";
import axios from "../../api/axiosInstance.ts";

interface AuthState {
    token: string | null;
    refreshToken: string | null;
    loading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    token: localStorage.getItem("accessToken") || null,
    refreshToken: localStorage.getItem("refreshToken") || null,
    loading: false,
    error: null,
};

export const login = createAsyncThunk<
    { token: string; refreshToken: string },
    { email: string; password: string },
    { rejectValue: string }
>("/login", async (credentials, thunkAPI) => {
    try {
        const data = await loginUser(credentials.email, credentials.password);

        // Сохраняем токены в localStorage
        localStorage.setItem("accessToken", data.token);
        localStorage.setItem("refreshToken", data.refreshToken);

        return data;
    } catch (err: unknown) {
        // Проверяем, что err — это объект с свойством response
        if (typeof err === "object" && err !== null && "response" in err) {
            const error = err as { response?: { data?: { message?: string } } };
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Login failed");
        }

        // Если err не соответствует ожидаемому формату
        return thunkAPI.rejectWithValue("Login failed");
    }
});

export const register = createAsyncThunk<
    { token: string; refreshToken: string },
    { email: string; password: string },
    { rejectValue: string }
>("auth/register", async (credentials, thunkAPI) => {
    try {
        const data = await registerUser(credentials.email, credentials.password);

        // Сохраняем токены в localStorage
        localStorage.setItem("accessToken", data.token);
        localStorage.setItem("refreshToken", data.refreshToken);

        return data;
    } catch (err: unknown) {
        {
            // Проверяем, что err — это объект с свойством response
            if (typeof err === "object" && err !== null && "response" in err) {
                const error = err as { response?: { data?: { message?: string } } };
                return thunkAPI.rejectWithValue(error.response?.data?.message || "Login failed");
            }

            // Если err не соответствует ожидаемому формату
            return thunkAPI.rejectWithValue("Login failed");
        }
    }
});

export const refreshAccessToken = createAsyncThunk<
    { accessToken: string; token?: string },
    void,
    { rejectValue: string }
>("auth/refreshToken", async (_, thunkAPI) => {
    try {
        const refreshToken = localStorage.getItem("refreshToken");
        if (!refreshToken) {
            throw new Error("No refresh token available");
        }

        const { data } = await axios.post<{ token: string; accessToken?: string }>("/auth/refresh", { refreshToken });

        // Обновляем access token в localStorage
        const token = data.token || data.accessToken || "";
        localStorage.setItem("accessToken", token);
        return { accessToken: token, token };
    } catch (err: unknown) {
        // Проверяем, что err — это объект с свойством response
        if (typeof err === "object" && err !== null && "response" in err) {
            const error = err as { response?: { data?: { message?: string } } };
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Login failed");
        }

        // Если err не соответствует ожидаемому формату
        return thunkAPI.rejectWithValue("Login failed");
    }
});

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.token = null;
            state.refreshToken = null;
            state.loading = false;
            state.error = null;

            // Очищаем localStorage
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            // localStorage.removeItem("userProfile"); // Очистка дополнительных данных
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.token = action.payload.token;
                state.refreshToken = action.payload.refreshToken;
                state.loading = false;
                state.error = null;
            })
            .addCase(login.rejected, (state, action) => {
                state.error = action.payload || "Unknown error";
                state.loading = false;
            })
            .addCase(register.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(register.fulfilled, (state, action) => {
                state.token = action.payload.token;
                state.refreshToken = action.payload.refreshToken;
                state.loading = false;
                state.error = null;
            })
            .addCase(register.rejected, (state, action) => {
                state.error = action.payload || "Unknown error";
                state.loading = false;
            })
            .addCase(refreshAccessToken.fulfilled, (state, action) => {
                state.token = action.payload.accessToken || action.payload.token || null;
                state.loading = false;
                state.error = null;
            })
            .addCase(refreshAccessToken.rejected, (state) => {
                state.token = null;
                state.refreshToken = null;
                state.loading = false;
                state.error = "Token refresh failed";
            });
    },
});

export const { logout } = authSlice.actions;
export const selectAuth = (state: RootState) => state.auth;

export default authSlice.reducer;
