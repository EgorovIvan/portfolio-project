export interface OrderBookData {
    asks: [string, string][];
    bids: [string, string][];
}

export interface PriceData {
    timestamp: number;
    price: number;
}

export interface BalanceData {
    totalEquity: string;
}

export interface PnlData {
    dailyPnl: string;
    monthlyPnl: string;
    totalPnl: string;
}

export interface FearAndGreedIndex {
    today: number;
    yesterday: number;
    week: number;
    month: number;
}

// Не используемые

export interface BalanceDetails {
    price: number | null;
    /** Средняя цена покупки по позиции (может быть массивом значений по разным ордерам) */
    accAvgPx: string[] | string;

    /** Доступный для торговли баланс */
    availBal: string;

    /** Доступный эквивалент средств (с учётом залогов и обязательств) */
    availEq: string;

    /** Наличные средства (баланс без учёта замороженных средств) */
    cashBal: string;

    /** Валюта актива (например: BTC, ETH, USDT) */
    ccy: string;

    /** Обязательства в режиме кросс-маржи */
    crossLiab: string;

    /** Дисконтированная стоимость актива (используется для залога) */
    disEq: string;

    /** Общая стоимость актива */
    eq: string;

    /** Общая стоимость актива в долларах США */
    eqUsd: string;

    /** Замороженные средства (например, по открытым ордерам) */
    frozenBal: string;

    /** Начисленные проценты (по займам или инвестициям) */
    interest: string;

    /** Изолированная стоимость эквивалента */
    isoEq: string;

    /** Изолированные обязательства */
    isoLiab: string;

    /** Нереализованная прибыль/убыток по изолированной позиции */
    isoUpl: string;

    /** Общие обязательства */
    liab: string;

    /** Максимально доступная сумма займа по активу */
    maxLoan: string;

    /** Коэффициент маржи */
    mgnRatio: string;

    /** Кредитное плечо (номинальное) */
    notionalLever: string;

    /** Замороженные средства по активным ордерам */
    ordFrozen: string;

    /** Средневзвешенная цена актива */
    twap: string;

    /** Время последнего обновления данных (timestamp в миллисекундах) */
    uTime: string;

    /** Нереализованная прибыль/убыток */
    upl: string;

    /** Обязательства по нереализованной прибыли/убытку */
    uplLiab: string;

    /** Эквивалент, используемый в стратегиях (например, автотрейдинг) */
    stgyEq: string;

    /** Баланс на спотовом аккаунте */
    spotBal: string;

    /** Средняя цена открытия позиции (массив — возможно, разные цены по частям позиции) */
    openAvgPx: string[];

    /** Нереализованная прибыль/убыток по спотовой позиции */
    spotUpl: string;

    /** Отношение прибыли/убытка по спотовой позиции */
    spotUplRatio: string;

    /** Общий P&L по активу */
    totalPnl: string;

    /** Общее соотношение прибыли/убытка по активу */
    totalPnlRatio: string;
}

export interface PnlData {
    /** Ежедневный P&L (примерный расчет) */
    daily: number;
    /** Ежемесячный P&L */
    monthly: number;
    /** Общий P&L */
    total: number;
}

export interface Asset {
    balance: {
        adjEq: string;
        borrowFroz: string;
        details: string[];
        imr: string;
        isoEq: string;
        mgnRatio: string;
        mmr: string;
        notionalUsd: string;
        notionalUsdForBorrow: string;
        notionalUsdForFutures: string;
        notionalUsdForOption: string;
        notionalUsdForSwap: string;
        ordFroz: string;
        totalEq: number;
        uTime: number;
        upl: string;
    };
    pnl: {
        daily: number;
        monthly: number;
        total: number;
    };
}

export interface OkxInstrument {
    alias: string;
    /** Время окончания аукциона */
    auctionEndTime: string;
    /** Базовая валюта торговой пары */
    baseCcy: string;
    /** Категория инструмента. Значение "1" обычно указывает на стандартные инструменты. */
    category: string;
    /** Множитель контракта. Используется для деривативов (фьючерсов, опционов). Для спотовых инструментов это поле пустое */
    ctMult: string;
    /** Тип контракта (например, линейный или обратный). Для спотовых инструментов это поле пустое */
    ctType: string;
    /** Номинальная стоимость контракта. Для спотовых инструментов это поле пустое */
    ctVal: string;
    /** Валюта номинальной стоимости контракта. Для спотовых инструментов это поле пустое */
    ctValCcy: string;
    /** Время истечения срока действия контракта. Для спотовых инструментов это поле пустое */
    expTime: string;
    /** Семейство инструментов. Для спотовых инструментов это поле false */
    instFamily: string;
    /** Идентификатор инструмента. Например, "BTC-USD" */
    instId: string;
    /** Тип инструмента. "SPOT" — спотовая торговля. "FUTURES" — фьючерсы. "OPTION" — опционы. "SWAP" — свопы.*/
    instType: string;
    /** Доступное плечо для маржинальной торговли. Для спотовых инструментов это поле пустое */
    lever: string;
    /** Время листинга инструмента в формате Unix timestamp (в миллисекундах) */
    listTime: string;
    /** Размер лота. Минимальный размер заказа для одной сделки. Например, "0.00000001" */
    lotSz: string;
    /** Максимальный размер "айсберг"-заказа (скрытый объем) */
    maxIcebergSz: string;
    /** Максимальная сумма для лимитных ордеров */
    maxLmtAmt: string;
    /** Максимальный размер лимитного ордера */
    maxLmtSz: string;
    /** Максимальная сумма для рыночных ордеров */
    maxMktAmt: string;
    /** Максимальный размер рыночного ордера */
    maxMktSz: string;
    /** Максимальный размер стоп-ордера */
    maxStopSz: string;
    /** Максимальный размер триггерного ордера */
    maxTriggerSz: string;
    /** Максимальный размер TWAP-ордера (ордер с временным взвешиванием) */
    maxTwapSz: string;
    /** Минимальный размер заказа. Например, "0.0001" */
    minSz: string;
    /** Тип опциона (например, колл или пут). Для спотовых инструментов это поле пустое. */
    optType: string;
    /** Котируемая валюта торговой пары. Например, для пары BTC-USD котируемая валюта — это USD. */
    quoteCcy: string;
    /** Тип правил торговли. Например, "normal" означает стандартные правила. */
    ruleType: string;
    /** Валюта расчетов. Используется для деривативов. Для спотовых инструментов это поле пустое. */
    settleCcy: string;
    /** Состояние инструмента. Возможные значения: "live" — активен. "suspend" — приостановлен. "preopen" — предварительно открыт. */
    state: string;
    /** Цена исполнения опциона. Для спотовых инструментов это поле пустое. */
    stk: string;
    /** Минимальный шаг цены. Например, "0.1". */
    tickSz: string;
    /** Базовый актив для деривативов. Для спотовых инструментов это поле пустое. */
    uly: string;
}

export interface OpenOrder {
    ordId: string; // ID ордера
    dateTime: string; // Форматированная дата/время
    instrument: string; // Инструмент
    side: "buy" | "sell"; // Тип
    price: string; // Цена ордера
    total: string; // Всего
    orderAmount: string; // Сумма ордера
    status: string; // Статус
}

export interface Fill {
    instId: string; // Пара торговли (например "AXS-USDT")
    tradeId: string; // ID сделки
    billId?: string; // Идентификатор счета (опционально)
    ordId: string; // ID ордера
    side: "buy" | "sell"; // Направление сделки
    fillSz: string; // Размер сделки
    fillPx: string; // Цена сделки
    fee: string; // Комиссия
    feeCcy: string; // Валюта комиссии
    ts: string; // Время сделки (timestamp в формате "2023-02-15T20:05:00.000Z")
    execType: "T" | "M"; // Тип исполнения (T = taker, M = maker)
    feeRate: string; // Ставка комиссии
    fillTime: string; // Время заполнения
    fillVol?: string; // Объем (для фьючерсов)
    posSide?: string; // Направление позиции
}

export interface FormattedFill {
    dateTime: string; // Форматированная дата/время
    instrument: string; // Инструмент (BTC/USDT)
    side: "buy" | "sell"; // Направление
    price: string; // Цена (9,39 USDT)
    filled: string; // Заполнено (1,0638 AXS)
    amount: string; // Сумма ордера (10 USDT)
    fee: string; // Комиссия (-0,001063 AXS)
}
