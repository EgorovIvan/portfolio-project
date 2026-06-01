import React from "react";

export const OAuthButton: React.FC = () => {
    const handleOAuthLogin = () => {
        window.location.href = "/api/auth/google";
    };

    return (
        <button onClick={handleOAuthLogin} className="px-4 py-2 bg-blue-600 text-white rounded">
            Войти через Google
        </button>
    );
};
