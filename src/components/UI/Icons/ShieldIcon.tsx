import React from "react";

interface ShieldIconProps {
    className?: string;
}

export const ShieldIcon: React.FC<ShieldIconProps> = ({ className }) => (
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
        <path d="M12 2l7 4v5c0 5-3.5 9-7 11-3.5-2-7-6-7-11V6z" />
        <path d="M9.5 12.5l1.5 1.5 3.5-3.5" />
    </svg>
);

