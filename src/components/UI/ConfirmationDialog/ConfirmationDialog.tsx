import React from "react";
import "./ConfirmationDialog.scss";

interface ConfirmationDialogProps {
    isOpen: boolean;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    onCancel: () => void;
    type?: "danger" | "warning" | "info";
}

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
    isOpen,
    title,
    message,
    confirmText = "Подтвердить",
    cancelText = "Отмена",
    onConfirm,
    onCancel,
    type = "info",
}) => {
    if (!isOpen) return null;

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onCancel();
        }
    };

    return (
        <div className="confirmation-dialog__backdrop" onClick={handleBackdropClick}>
            <div className={`confirmation-dialog__content confirmation-dialog__content--${type}`}>
                <h3 className="confirmation-dialog__title">{title}</h3>
                <p className="confirmation-dialog__message">{message}</p>
                <div className="confirmation-dialog__actions">
                    <button
                        className="confirmation-dialog__button confirmation-dialog__button--cancel"
                        onClick={onCancel}
                    >
                        {cancelText}
                    </button>
                    <button
                        className={`confirmation-dialog__button confirmation-dialog__button--confirm confirmation-dialog__button--${type}`}
                        onClick={onConfirm}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationDialog;
