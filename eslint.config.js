import js from "@eslint/js";
import tseslint from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxAccessibility from "eslint-plugin-jsx-a11y";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default [
    // Базовые правила ESLint
    js.configs.recommended,

    // Настройки для TypeScript
    {
        files: ["**/*.ts", "**/*.tsx"], // Указываем файлы, к которым применяется эта конфигурация
        languageOptions: {
            parser: tsParser, // Указываем парсер для TypeScript
            parserOptions: {
                projectService: true, // Используем projectService вместо project
                sourceType: "module",
                ecmaVersion: "latest",
                ecmaFeatures: {
                    jsx: true,
                },
            },
            globals: {
                localStorage: "readonly",
                alert: "readonly",
                console: "readonly",
                browser: true, // Включает поддержку браузерных глобальных переменных
                es2021: true, // Поддержка современных стандартов JavaScript
                node: true, // Добавьте это, чтобы ESLint знал о глобальных переменных Node.js
                es6: true,
                NodeJS: "readonly",
                // Явно объявляем setInterval и clearInterval
                setInterval: "readonly",
                clearInterval: "readonly",
            },
        },
        plugins: {
            react,
            "@typescript-eslint": tseslint, // Подключаем плагин TypeScript
        },
        settings: {
            react: {
                version: "detect", // Автоматически определяет версию React
            },
        },
        rules: {
            ...tseslint.configs.recommended.rules,
            "@typescript-eslint/no-unused-vars": "warn",
            "@typescript-eslint/explicit-function-return-type": "off",
            "react/react-in-jsx-scope": "off", // Если вы используете React 17+ без импорта React
        },
    },

    // Настройки для React
    {
        files: ["**/*.jsx", "**/*.tsx"],
        plugins: {
            react: react,
            "react-hooks": reactHooks,
            "jsx-a11y": jsxAccessibility,
        },
        settings: {
            react: {
                version: "detect", // Автоматическое определение версии React
            },
        },
        rules: {
            ...react.configs.recommended.rules,
            ...reactHooks.configs.recommended.rules,
            ...jsxAccessibility.configs.recommended.rules,
            "react/react-in-jsx-scope": "off", // Не требуется в React 17+
        },
    },

    // Интеграция Prettier
    {
        plugins: {
            prettier: prettierPlugin,
        },
        rules: {
            ...prettierConfig.rules,
            "prettier/prettier": "error",
        },
    },
];
