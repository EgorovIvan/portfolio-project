import React, { useState } from "react";
import "./Select.scss";
import classNames from "classnames";

export interface Option {
    value: string;
    label: string;
    icon?: string;
    color?: string;
    balance?: number;
    id?: string;
}

interface SelectProps {
    options: Option[];
    placeholder?: string;
    onChange?: (value: string) => void;
    selectedOption?: Option | null;
}

const Select: React.FC<SelectProps> = ({ options, placeholder, onChange, selectedOption: externalSelectedOption }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [internalSelectedOption, setInternalSelectedOption] = useState<Option | null>(null);
    
    // Используем внешний selectedOption если он передан, иначе внутренний
    const selectedOption = externalSelectedOption !== undefined ? externalSelectedOption : internalSelectedOption;

    const toggleDropdown = () => setIsOpen(!isOpen);

    const handleOptionClick = (option: Option): void => {
        if (externalSelectedOption === undefined) {
            setInternalSelectedOption(option);
        }
        setIsOpen(false);
        if (onChange) {
            onChange(option.value);
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent, action: () => void): void => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault(); // Предотвращаем прокрутку страницы при нажатии Space
            action();
        }
    };

    return (
        <div className="select-container">
            <div
                className={classNames("select-header", {
                    open: isOpen,
                })}
                onClick={toggleDropdown}
                onKeyDown={(e) => handleKeyDown(e, toggleDropdown)}
                role="button"
                tabIndex={0}
            >
                <div className="select-inner">
                    {selectedOption && (
                        <img
                            src={selectedOption?.icon}
                            alt={`${selectedOption?.label} icon`}
                            className="option-icon"
                        />
                    )}
                    <div className="select-inner-content">
                        <span style={{ color: selectedOption?.color }} className="select-label">
                            {selectedOption ? selectedOption.label : placeholder}
                        </span>
                        {selectedOption && (selectedOption.balance !== undefined || selectedOption.id) && (
                            <div className="select-meta">
                                {selectedOption.balance !== undefined && (
                                    <span className="select-balance">
                                        ${selectedOption.balance.toFixed(2)}
                                    </span>
                                )}
                                {selectedOption.id && (
                                    <span className="select-id">ID: {selectedOption.id.slice(0, 8)}</span>
                                )}
                            </div>
                        )}
                    </div>
                </div>
                <div className="arrow-wrapper">
                    <img
                        src="/images/btns/arrow.svg"
                        className={classNames("arrow", {
                            rotated: isOpen,
                        })}
                        alt="select-arrow"
                    />
                </div>
            </div>
            <ul className={`options-list ${isOpen ? "open" : ""}`}>
                {options.map((option) => (
                    <li key={option.value}>
                        <button className="option-item" onClick={() => handleOptionClick(option)}>
                            {option.icon && (
                                <img
                                    src={option.icon}
                                    alt={`${option.label} icon`}
                                    className="option-icon"
                                />
                            )}
                            <div className="option-content">
                                <span style={{ color: option.color }} className="option-label">
                                    {option.label}
                                </span>
                                <div className="option-meta">
                                    {option.balance !== undefined && (
                                        <span className="option-balance">
                                            ${option.balance.toFixed(2)}
                                        </span>
                                    )}
                                    {option.id && (
                                        <span className="option-id">ID: {option.id.slice(0, 8)}</span>
                                    )}
                                </div>
                            </div>
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Select;
