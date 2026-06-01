import React from "react";
import { useAppDispatch } from "../../../hooks/reduxHooks";
import { logout } from "../../../store/auth/AuthStore";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import "./LogoutButton.scss";
// import { toast } from "react-toastify";

const LogoutButton: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        // Вызываем действие logout
        dispatch(logout());
        // toast.success("Вы успешно вышли из системы");
        // Перенаправляем пользователя на страницу входа
        navigate("/");
    };

    return (
        <button onClick={handleLogout} className="logout-btn">
            <FaSignOutAlt /> Выйти
        </button>
    );
};

export default LogoutButton;
