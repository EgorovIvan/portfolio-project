import React from "react";
import "./AuthModal.scss";
import LoginPage from "../../../pages/LoginPage/LoginPage";
import RegisterPage from "../../../pages/RegisterPage/RegisterPage";

export type AuthMode = "login" | "register";

interface AuthModalProps {
  isOpen: boolean;
  mode: AuthMode;
  onClose: () => void;
  onSwitchMode: (mode: AuthMode) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, mode, onClose, onSwitchMode }) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="auth-modal__backdrop" onClick={handleBackdropClick}>
      <div className="auth-modal__content">
        <button className="auth-modal__close" onClick={onClose} aria-label="Закрыть">
          ✕
        </button>
        <div className="auth-modal__tabs">
          <button
            className={`auth-modal__tab ${mode === "login" ? "auth-modal__tab--active" : ""}`}
            onClick={() => onSwitchMode("login")}
          >
            Вход
          </button>
          <button
            className={`auth-modal__tab ${mode === "register" ? "auth-modal__tab--active" : ""}`}
            onClick={() => onSwitchMode("register")}
          >
            Регистрация
          </button>
        </div>
        <div className="auth-modal__body">
          {mode === "login" ? <LoginPage isModal /> : <RegisterPage isModal />}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;

