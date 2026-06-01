import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../../hooks/useAuth.ts";
import AuthModal, { AuthMode } from "../../UI/Modal/AuthModal";

const PrivateRoute: React.FC = () => {
    const { isAuthenticated } = useAuth();
    const location = useLocation();
    const [authMode, setAuthMode] = useState<AuthMode>("login");

    if (!isAuthenticated) {
        return (
            <>
                {/* Рендерим ничего под приватным маршрутом, но показываем модалку авторизации */}
                <AuthModal
                    isOpen={true}
                    mode={authMode}
                    onClose={() => {
                        // При закрытии модалки отправляем пользователя на главную
                        if (location.pathname !== "/") {
                            window.location.href = "/";
                        }
                    }}
                    onSwitchMode={setAuthMode}
                />
            </>
        );
    }

    // Если токен есть, рендерим дочерние компоненты
    return <Outlet />;
};

export default PrivateRoute;
