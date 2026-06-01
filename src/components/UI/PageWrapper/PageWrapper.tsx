import React from "react";
import "./PageWrapper.scss";

interface PageWrapperProps {
    children: React.ReactNode;
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
    return (
        <div className="page-wrapper">
            <div className="content">{children}</div>
        </div>
    );
};

export default PageWrapper;
