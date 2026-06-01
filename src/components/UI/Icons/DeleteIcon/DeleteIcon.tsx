import React from "react";
import "./DeleteIcon.scss";

interface DeleteIconProps {
    size?: number; // Размер иконки (в пикселях)
    color?: string; // Цвет обводки
    onClick?: () => void; // Обработчик клика
}

const DeleteIcon: React.FC<DeleteIconProps> = ({ size = 24, color = "#f97373", onClick }) => {
    return (
        <button className="delete-icon" onClick={onClick} style={{ width: size, height: size }}>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke={color}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="12" cy="12" r="9" />
                <line x1="9" y1="9" x2="15" y2="15" />
                <line x1="15" y1="9" x2="9" y2="15" />
            </svg>
        </button>
    );
};

export default DeleteIcon;
