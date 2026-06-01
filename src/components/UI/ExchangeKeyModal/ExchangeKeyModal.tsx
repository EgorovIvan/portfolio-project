import React, { useState, useEffect } from "react";
import "./ExchangeKeyModal.scss";
import Input from "../Input/Input.tsx";
import Button from "../Button/Button.tsx";
import Form from "../Form/Form.tsx";
import { KeyIcon } from "../Icons/KeyIcon.tsx";
import { ShieldIcon } from "../Icons/ShieldIcon.tsx";
import { PasswordIcon } from "../Icons/PasswordIcon.tsx";
import { EmailIcon } from "../Icons/EmailIcon.tsx";

interface ExchangeKeyModalProps {
    isOpen: boolean;
    exchangeName: string;
    exchangeId?: string;
    existingData?: {
        apiKey: string;
        apiSecret: string;
        passphrase: string;
        label?: string;
    };
    onClose: () => void;
    onSave: (data: {
        exchangeName: string;
        apiKey: string;
        apiSecret: string;
        passphrase: string;
        label?: string;
    }) => Promise<void>;
}

const ExchangeKeyModal: React.FC<ExchangeKeyModalProps> = ({
    isOpen,
    exchangeName,
    exchangeId,
    existingData,
    onClose,
    onSave,
}) => {
    const [apiKey, setApiKey] = useState("");
    const [apiSecret, setApiSecret] = useState("");
    const [passphrase, setPassphrase] = useState("");
    const [label, setLabel] = useState("");
    const [showApiSecret, setShowApiSecret] = useState(false);
    const [showPassphrase, setShowPassphrase] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (existingData) {
            setApiKey(existingData.apiKey || "");
            setApiSecret(existingData.apiSecret || "");
            setPassphrase(existingData.passphrase || "");
            setLabel(existingData.label || "");
        } else {
            setApiKey("");
            setApiSecret("");
            setPassphrase("");
            setLabel("");
        }
        setError(null);
    }, [existingData, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        
        // Валидация на клиенте
        if (!apiKey.trim()) {
            setError("API Key обязателен для заполнения");
            return;
        }
        if (!apiSecret.trim()) {
            setError("API Secret обязателен для заполнения");
            return;
        }
        if (!passphrase.trim()) {
            setError("Passphrase обязателен для заполнения");
            return;
        }

        setIsLoading(true);

        try {
            await onSave({
                exchangeName,
                apiKey: apiKey.trim(),
                apiSecret: apiSecret.trim(),
                passphrase: passphrase.trim(),
                label: label.trim() || undefined,
            });
            // Модальное окно закроется после подтверждения в диалоге и успешного сохранения
            // Не закрываем здесь, чтобы пользователь мог увидеть результат
        } catch (err: any) {
            console.error("Error saving exchange key:", err);
            // Улучшенная обработка ошибок
            let errorMessage = "Ошибка при сохранении API ключей";
            
            if (err.response?.data) {
                const errorData = err.response.data;
                if (errorData.error) {
                    errorMessage = errorData.error;
                }
                // Если есть детали валидации, показываем их
                if (errorData.details) {
                    const details = typeof errorData.details === 'object' 
                        ? Object.values(errorData.details).filter(Boolean).join(', ')
                        : errorData.details;
                    if (details) {
                        errorMessage += `: ${details}`;
                    }
                }
            } else if (err.message) {
                errorMessage = err.message;
            }
            
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="exchange-key-modal__backdrop" onClick={handleBackdropClick}>
            <div className="exchange-key-modal__content">
                <Form
                    title={existingData ? "Заменить API ключ" : "Добавить API ключ"}
                    text={`Для биржи ${exchangeName}`}
                    onSubmit={handleSubmit}
                    autoComplete="off"
                >
                    <button
                        className="exchange-key-modal__close"
                        onClick={onClose}
                        type="button"
                        aria-label="Закрыть"
                    >
                        ✕
                    </button>
                    {error && <p className="exchange-key-modal__error">{error}</p>}
                    <div className="exchange-key-modal__inputs">
                        <Input
                            type="text"
                            placeholder="API Key"
                            name="api-key"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            leftIcon={<KeyIcon className="icon-accent-green" />}
                            autoComplete="off"
                            required
                        />
                        <Input
                            type={showApiSecret ? "text" : "password"}
                            placeholder="API Secret"
                            name="api-secret"
                            value={apiSecret}
                            onChange={(e) => setApiSecret(e.target.value)}
                            leftIcon={<ShieldIcon className="icon-accent-blue" />}
                            autoComplete="new-password"
                            rightIcon={
                                <button
                                    type="button"
                                    onClick={() => setShowApiSecret(!showApiSecret)}
                                    aria-label={
                                        showApiSecret ? "Скрыть пароль" : "Показать пароль"
                                    }
                                >
                                    {showApiSecret ? (
                                        <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                                            <line x1="1" y1="1" x2="23" y2="23" />
                                        </svg>
                                    ) : (
                                        <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                    )}
                                </button>
                            }
                            required
                        />
                        <Input
                            type={showPassphrase ? "text" : "password"}
                            placeholder="Passphrase"
                            name="api-passphrase"
                            value={passphrase}
                            onChange={(e) => setPassphrase(e.target.value)}
                            leftIcon={<PasswordIcon className="icon-accent-green" />}
                            autoComplete="new-password"
                            rightIcon={
                                <button
                                    type="button"
                                    onClick={() => setShowPassphrase(!showPassphrase)}
                                    aria-label={
                                        showPassphrase ? "Скрыть пароль" : "Показать пароль"
                                    }
                                >
                                    {showPassphrase ? (
                                        <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                                            <line x1="1" y1="1" x2="23" y2="23" />
                                        </svg>
                                    ) : (
                                        <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                    )}
                                </button>
                            }
                            required
                        />
                        <Input
                            type="text"
                            placeholder="Label (optional)"
                            name="label"
                            value={label}
                            onChange={(e) => setLabel(e.target.value)}
                            leftIcon={<EmailIcon className="icon-accent-blue" />}
                        />
                    </div>
                    <div className="exchange-key-modal__actions">
                        <Button
                            text="Отмена"
                            type="button"
                            onClick={onClose}
                            className="exchange-key-modal__cancel-btn"
                        />
                        <Button
                            text={isLoading ? "Сохранение..." : "Сохранить"}
                            type="submit"
                            disabled={isLoading}
                            className="exchange-key-modal__save-btn"
                        />
                    </div>
                </Form>
            </div>
        </div>
    );
};

export default ExchangeKeyModal;
