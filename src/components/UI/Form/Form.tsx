import React from "react";
import "./Form.scss";

interface FormProps {
    title: string;
    text?: string;
    children: React.ReactNode;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    autoComplete?: string;
}

const Form: React.FC<FormProps> = ({ title, text, children, onSubmit, autoComplete }) => {
    return (
        <form onSubmit={onSubmit} className="form" autoComplete={autoComplete}>
            <img src="/oxt.svg" className="form-img" alt="logo" />
            <h2 className="form-title">{title}</h2>
            <p className="form-text">{text}</p>
            {children}
        </form>
    );
};

export default Form;
