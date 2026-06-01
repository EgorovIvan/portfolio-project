import React from "react";

interface KeyIconProps {
    className?: string;
}

export const KeyIcon: React.FC<KeyIconProps> = ({ className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M3 12a5 5 0 1 1 9.9 1" />
        <circle cx="7" cy="12" r="2" />
        <path d="M12 13l8 8 1-4-4-4-3 3" />
    </svg>
);

