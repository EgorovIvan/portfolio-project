// Функция для определения цвета на основе значения
export const getColorForValue = (value: number): string => {
    if (value >= 0 && value < 20) return "#FF0000"; // Красный
    if (value >= 20 && value < 40) return "#FF4500"; // Светло-красный
    if (value >= 40 && value < 60) return "#FFFFFF"; // Белый
    if (value >= 60 && value < 80) return "#90EE90"; // Светло-зеленый
    if (value >= 80 && value <= 100) return "#008000"; // Зеленый
    return "#000000"; // По умолчанию черный (если значение вне диапазона)
};
