import React, { useState } from "react";
import { login } from "../../store/auth/AuthStore";
import { useAppDispatch } from "../../hooks/reduxHooks";
import Form from "../../components/UI/Form/Form.tsx";
import Input from "../../components/UI/Input/Input.tsx";
import Button from "../../components/UI/Button/Button.tsx";
import { EmailIcon } from "../../components/UI/Icons/EmailIcon.tsx";
import { PasswordIcon } from "../../components/UI/Icons/PasswordIcon.tsx";
import { EyeOpenIcon, EyeClosedIcon } from "../../components/UI/Icons/EyeIcon.tsx";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import "./LoginPage.scss";
import CustomCheckbox from "../../components/UI/CustomCheckbox/CustomCheckbox.tsx";
import { consumePendingAuthPath } from "../../utils/authRedirect";

interface LoginPageProps {
    isModal?: boolean;
}

const LoginPage: React.FC<LoginPageProps> = ({ isModal = false }) => {
    const [error, setError] = useState<string | null>(null); // Состояние для ошибок
    const [showPassword, setShowPassword] = useState<boolean>(false); // Состояние для показа/скрытия пароля
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useAppDispatch();

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Получаем данные из формы
        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        // Проверка на пустые значения
        if (!email || !password) {
            setError("Пожалуйста, заполните все поля.");
            return;
        }

        try {
            // Выполняем авторизацию
            await dispatch(login({ email, password })).unwrap();

            const pendingPath = consumePendingAuthPath();

            if (pendingPath) {
                navigate(pendingPath, { replace: true });
            } else if (!isModal) {
                const from = location.state?.from?.pathname || "/";
                navigate(from, { replace: true });
            }
        } catch (err) {
            console.error("Ошибка авторизации:", err);
            setError("Неверный email или пароль.");
        }
    };

    const formContent = (
        <Form title="Добро пожаловать!" text="Войдите, чтобы продолжить" onSubmit={handleLogin}>
            {/* Блок для отображения ошибок */}
            {error && <p className="error-message">{error}</p>}

            <div className="inputs-container">
                <Input
                    type="email"
                    placeholder="Email"
                    name="email"
                    leftIcon={<EmailIcon className="icon-black" />}
                    required
                />
                <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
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
                    required
                />
            </div>
            <div className="login-settings">
                <CustomCheckbox label="Сохранить пароль" />

                <NavLink to={"/"} className="login-settings__link">
                    Забыли пароль?
                </NavLink>
            </div>
            <Button text="Войти" type="submit" className="login-btn" />
            <span className="login-question">У вас нет учетной записи?</span>
            {!isModal && (
                <NavLink to={"/register"} className="login-link">
                    СОЗДАТЬ СЕЙЧАС
                </NavLink>
            )}
        </Form>
    );

    return formContent;
};

export default LoginPage;
