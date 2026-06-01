import axios from "../api/axiosInstance.ts";

export interface AuthResponse {
    token: string;
    refreshToken: string;
}

export const registerUser = async (email: string, password: string): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse>("/auth/register", { email, password });
    return response.data;
};

export const loginUser = async (email: string, password: string): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse>("/auth/login", { email, password });
    return response.data;
};
