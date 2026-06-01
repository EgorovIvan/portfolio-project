import { useAppSelector } from "./reduxHooks";

export const useAuth = () => {
    const { token, loading, error } = useAppSelector((state) => state.auth);
    const isAuthenticated = !!token;

    return { isAuthenticated, loading, error };
};
