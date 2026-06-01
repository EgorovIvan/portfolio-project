type CryptoValue = string | number | null | undefined;
type CurrencySymbol = string | undefined;

export const formatCryptoValue = (
    value: CryptoValue,
    currencySymbol?: CurrencySymbol,
    decimalPlaces: number = 2
): string => {
    // Обработка отсутствующего значения
    if (value == null) return "-";

    // Преобразование в число
    const numericValue = Number(value);
    if (isNaN(numericValue)) return "-";

    // Определение знака
    const isNegative = numericValue < 0;
    const absoluteValue = Math.abs(numericValue);

    // Форматирование до нужного количества знаков без "округления в строке"
    let formatted = absoluteValue.toFixed(decimalPlaces);

    // Удаление незначащих нулей и точки
    formatted = formatted.replace(/(\.\d*?[1-9])0+$/, "$1"); // убрать хвостовые нули
    formatted = formatted.replace(/\.$/, ""); // убрать точку, если дробная часть пустая

    // Сборка результата: минус в начале, потом символ и число
    const withCurrency = currencySymbol ? `${currencySymbol}${formatted}` : formatted;
    return isNegative ? `-${withCurrency}` : withCurrency;
};
