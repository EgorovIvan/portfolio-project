import React from "react";
import "./Header.scss";
import { NavLink } from "react-router-dom";

const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="header__container">
                {/* Хлебные крошки */}
                <div className="header__breadcrumbs">
                    <span>Главная</span>
                    <span>/</span>
                    <span>Портфель</span>
                </div>

                {/* Правая часть: уведомления, пользователь */}
                <div className="header__actions">
                    {/* Иконка колокольчика */}
                    <div className="header__icon header__icon--bell">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        </svg>
                    </div>

                    {/* Иконка пользователя */}
                    <NavLink to="/profile" className="header__icon header__icon--user">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                    </NavLink>

                    {/* Никнейм пользователя */}
                    <div className="header__username">JohnDoe</div>
                </div>
            </div>
        </header>
    );
};

export default Header;
