export const calculatePercentageChange = (
    currentPrice: number | null,
    entryPrice: number | null | undefined
): number | null => {
    // Проверка на валидность входных данных
    if (
        currentPrice == null ||
        entryPrice == null ||
        isNaN(currentPrice) ||
        isNaN(entryPrice) ||
        entryPrice === 0
    ) {
        return null;
    }

    // Вычисление изменения в процентах
    const change = (currentPrice * 100) / entryPrice - 100;

    // Округление до двух знаков после запятой
    return Number(change.toFixed(2));
};
