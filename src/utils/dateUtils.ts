/**
 * Форматирует дату в строку в формате "DD.MM.YYYY HH:MM:SS"
 * @param date Объект Date или timestamp
 * @param includeSeconds Включать ли секунды в результат
 * @returns Отформатированная строка с датой и временем
 */
export const formatDate = (
    date: Date | number | string,
    includeSeconds: boolean = true
): string => {
    // Приводим входное значение к Date
    const d = new Date(date);

    // Извлекаем компоненты даты
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0"); // Месяцы 0-11
    const year = d.getFullYear();
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");
    const seconds = String(d.getSeconds()).padStart(2, "0");

    // Формируем результат
    if (includeSeconds) {
        return `${day}.${month}.${year} ${hours}:${minutes}:${seconds}`;
    }
    return `${day}.${month}.${year} ${hours}:${minutes}`;
};

/**
 * Форматирует timestamp из OKX API (в миллисекундах)
 * @param timestamp Время в формате OKX (строка или число)
 * @returns Отформатированная строка с датой и временем
 */
export const formatOkxDate = (timestamp: string | number): string => {
    // OKX использует timestamp в миллисекундах как строку
    const numericTimestamp = typeof timestamp === "string" ? parseInt(timestamp, 10) : timestamp;
    return formatDate(numericTimestamp);
};

// Дополнительные функции для разных форматов даты
export const formatDateForFileName = (date: Date = new Date()): string => {
    const d = new Date(date);
    return [
        d.getFullYear(),
        String(d.getMonth() + 1).padStart(2, "0"),
        String(d.getDate()).padStart(2, "0"),
        "-",
        String(d.getHours()).padStart(2, "0"),
        String(d.getMinutes()).padStart(2, "0"),
        String(d.getSeconds()).padStart(2, "0"),
    ].join("");
};

// Пример использования:
// const now = new Date();
// console.log(formatDate(now)); // "14.06.2023 15:30:45"
// console.log(formatOkxDate("1686753045000")); // "14.06.2023 15:30:45"
// console.log(formatDate(now, false)); // "14.06.2023 15:30"
