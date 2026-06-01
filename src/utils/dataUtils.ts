import { AssetMetric } from "../services/apiService.ts";
import { WsAccountBalanceDetail } from "../store/okx/accountSlice.ts";
import { CombinedAccountDetails } from "../components/business/MainTable/MainTable.tsx";

export const mapAccountBalanceWithAssetMetric = (
    details: WsAccountBalanceDetail[],
    metrics: AssetMetric[] | null | undefined
): CombinedAccountDetails[] => {
    // Добавляем проверку и значение по умолчанию
    const safeMetrics = Array.isArray(metrics) ? metrics : [];

    const metricMap = new Map(safeMetrics.map((m) => [m.ccy, m]));

    return details.map((detail) => ({
        ...detail,
        avgPrice: metricMap.get(detail.ccy)?.avgPrice ?? null,
        investedUSD: metricMap.get(detail.ccy)?.investedUSD ?? null,
        lastFill: metricMap.get(detail.ccy)?.lastFill ?? null,
    }));
};
