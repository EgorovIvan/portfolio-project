import React from "react";
import "./Tabs.scss";

export interface Tab {
    id: string;
    label: string;
}

interface TabProps {
    tabs: Tab[];
    activeTab?: string;
    setActiveTab?: (value: ((prevState: string) => string) | string) => void;
}

const Tabs: React.FC<TabProps> = ({ tabs, activeTab, setActiveTab }) => {
    const handleTabClick = (tabId: string) => {
        if (setActiveTab) {
            setActiveTab(tabId);
        }
    };

    return (
        <div className="tabs-container">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    className={`tab-button ${activeTab === tab.id ? "active" : ""}`}
                    onClick={() => handleTabClick(tab.id)}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
};

export default Tabs;
