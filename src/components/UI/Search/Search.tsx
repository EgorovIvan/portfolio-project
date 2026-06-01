import React, { useState } from "react";
import "./Search.scss";

interface SearchProps {
    placeholder?: string;
    onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ placeholder = "Поиск...", onSearch }) => {
    const [query, setQuery] = useState("");

    const handleSearch = () => {
        if (query.trim()) {
            onSearch(query);
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <div className="search-container">
            <input
                type="text"
                className="search-input"
                placeholder={placeholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
            />
            <button className="search-button" onClick={handleSearch} aria-label="Поиск">
                <img src="/images/btns/search.svg" alt="search-icon" className="search-icon" />
            </button>
        </div>
    );
};

export default Search;
