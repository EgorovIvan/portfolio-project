export const transformTradeSide = (side: "buy" | "sell" | undefined): string => {
    if (!side) return "-";
    return side === "buy" ? "Покупка" : "Продажа";
};
