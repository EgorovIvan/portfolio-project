import React from "react";
import "./Button.scss";

interface ButtonProps {
    text: string;
    className?: string;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
    text,
    className,
    onClick,
    type = "button",
    disabled = false,
}) => {
    return (
        <button type={type} onClick={onClick} disabled={disabled} className={`btn ${className}`}>
            {text}
        </button>
    );
};

export default Button;
