import { useEffect } from "react";
import { useAppDispatch } from "./reduxHooks";
import { refreshAccessToken } from "../store/auth/AuthStore";

export const useTokenRefresh = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        const interval = setInterval(
            () => {
                dispatch(refreshAccessToken());
            },
            1000 * 60 * 4
        ); // обновление каждые 4 минуты

        return () => clearInterval(interval);
    }, [dispatch]);
};
