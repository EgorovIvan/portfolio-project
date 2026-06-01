import React, { useState } from "react";
import { register } from "../../store/auth/AuthStore";
import { useAppDispatch } from "../../hooks/reduxHooks.ts";
import Form from "../../components/UI/Form/Form.tsx";
import Input from "../../components/UI/Input/Input.tsx";
import Button from "../../components/UI/Button/Button.tsx";
import { EmailIcon } from "../../components/UI/Icons/EmailIcon.tsx";
import { PasswordIcon } from "../../components/UI/Icons/PasswordIcon.tsx";
import { EyeOpenIcon, EyeClosedIcon } from "../../components/UI/Icons/EyeIcon.tsx";
import "../LoginPage/LoginPage.scss";
import { consumePendingAuthPath } from "../../utils/authRedirect";
import { useLocation, useNavigate } from "react-router-dom";

interface RegisterPageProps {
    isModal?: boolean;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ isModal = false }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await dispatch(register({ email, password })).unwrap();
            const pendingPath = consumePendingAuthPath();

            if (pendingPath) {
                navigate(pendingPath, { replace: true });
            } else if (!isModal) {
                const from = (location.state as { from?: { pathname?: string } } | null)
                    ?.from?.pathname;
                navigate(from || "/", { replace: true });
            }
        } catch (error) {
            console.error("Registration failed:", error);
        }
    };

    return (
        <Form title="Регистрация" text="Создайте аккаунт, чтобы продолжить" onSubmit={handleSubmit}>
            <div className="inputs-container">
                <Input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    name="email"
                    leftIcon={<EmailIcon className="icon-black" />}
                />
                <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    name="password"
                    leftIcon={<PasswordIcon className="icon-black" />}
                    rightIcon={
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                        >
                            {showPassword ? (
                                <EyeOpenIcon className="icon-black" />
                            ) : (
                                <EyeClosedIcon className="icon-black" />
                            )}
                        </button>
                    }
                />
                <Input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Повторите пароль"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    name="confirmPassword"
                    leftIcon={<PasswordIcon className="icon-black" />}
                    rightIcon={
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            aria-label={
                                showConfirmPassword
                                    ? "Скрыть подтверждение пароля"
                                    : "Показать подтверждение пароля"
                            }
                        >
                            {showConfirmPassword ? (
                                <EyeOpenIcon className="icon-black" />
                            ) : (
                                <EyeClosedIcon className="icon-black" />
                            )}
                        </button>
                    }
                />
            </div>
            <Button text="Зарегистрироваться" type="submit" />
        </Form>
    );
};

export default RegisterPage;
