import React, { useState } from "react";
import Form from "../../components/UI/Form/Form.tsx";
import Input from "../../components/UI/Input/Input.tsx";
import Button from "../../components/UI/Button/Button.tsx";
import PageWrapper from "../../components/UI/PageWrapper/PageWrapper.tsx";

const ResetPasswordPage: React.FC = () => {
    const [email, setEmail] = useState("");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log({ email });
    };

    return (
        <PageWrapper>
            <Form title="Reset Password" onSubmit={handleSubmit}>
                <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    name="email"
                />
                <Button text="Send Reset Link" type="submit" />
            </Form>
        </PageWrapper>
    );
};

export default ResetPasswordPage;
