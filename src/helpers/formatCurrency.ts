type CurrencySymbol = "$" | "€" | "₽" | "¥"; // Расширяемый тип для валют

/**
 * Функция форматирования числа с учетом валюты и знака
 * @param amount - Число для форматирования (может быть undefined)
 * @param currency - Символ валюты (например, '$', '€', '₽', '¥')
 * @param isPositive - Булево значение для определения знака (+ или -)
 * @returns Отформатированная строка (например, "+$2000.00", "-€500.00" или "₽0.00")
 */
export const formatCurrency = (
    amount: number | undefined,
    currency: CurrencySymbol,
    isPositive: boolean | null
): string => {
    // Если amount === undefined, используем 0
    const value = amount ?? 0;

    // Форматируем число с двумя знаками после запятой
    const formatter = new Intl.NumberFormat("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
    const formattedAmount = formatter.format(Math.abs(value));

    // Если amount === undefined, возвращаем только валюту и число без знака
    if (value === 0 || isPositive === null) {
        return `${currency}${formattedAmount}`;
    }

    // В остальных случаях добавляем знак (+ или -)
    const sign = isPositive ? "+" : "-";
    return `${sign}${currency}${formattedAmount}`;
};
