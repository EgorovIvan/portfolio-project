// src/components/AuthForm.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./AuthForm.module.scss";

interface FormData {
    apiKey: string;
    secretKey: string;
    passphrase: string;
}

const AuthForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        apiKey: "",
        secretKey: "",
        passphrase: "",
    });
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        localStorage.setItem("apiKey", formData.apiKey);
        localStorage.setItem("secretKey", formData.secretKey);
        localStorage.setItem("passphrase", formData.passphrase);
        navigate("/profile");
    };

    return (
        <div className={styles.authForm}>
            <h2>Авторизация</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="apiKey"
                    placeholder="API Key"
                    value={formData.apiKey}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="secretKey"
                    placeholder="Secret Key"
                    value={formData.secretKey}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="passphrase"
                    placeholder="Passphrase"
                    value={formData.passphrase}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Войти</button>
            </form>
        </div>
    );
};

export default AuthForm;
