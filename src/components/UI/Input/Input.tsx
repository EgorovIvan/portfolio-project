import React from "react";
import "./Input.scss";
interface InputProps {
    type: string;
    placeholder: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    name: string;
    error?: string;
    leftIcon?: React.ReactNode; // SVG-иконка слева
    rightIcon?: React.ReactNode; // SVG-иконка справа
    required?: boolean;
    autoComplete?: string;
}

const Input: React.FC<InputProps> = ({
    type,
    placeholder,
    value,
    onChange,
    name,
    error,
    leftIcon,
    rightIcon,
    autoComplete,
}) => {
    return (
        <div className="input-container">
            {leftIcon && <div className="icon-left">{leftIcon}</div>}
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                name={name}
                autoComplete={autoComplete}
                className="input"
            />
            {rightIcon && <div className="icon-right">{rightIcon}</div>}
            {error && <span className="error">{error}</span>}
        </div>
    );
};

export default Input;
