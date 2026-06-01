import React, { useState } from "react";
import "./CustomCheckbox.scss";

interface CustomCheckboxProps {
    label?: string;
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({ label }) => {
    const [isChecked, setIsChecked] = useState(false);

    const toggleCheckbox = (): void => {
        setIsChecked(!isChecked);
    };

    const handleKeyDown = (event: { key: string; preventDefault: () => void }): void => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault(); // Предотвращаем прокрутку страницы при нажатии пробела
            toggleCheckbox();
        }
    };

    return (
        <div
            className="custom-checkbox-container"
            role="checkbox" // Указывает, что это чекбокс
            aria-checked={isChecked} // Состояние чекбокса для скринридеров
            tabIndex={0} // Делает элемент фокусируемым
            onClick={toggleCheckbox}
            onKeyDown={handleKeyDown} // Обработка клавиатурных событий
        >
            <div className={`custom-checkbox ${isChecked ? "checked" : ""}`}>
                <div className="circle"></div>
            </div>
            <span className="label">{label}</span>
        </div>
    );
};

export default CustomCheckbox;
