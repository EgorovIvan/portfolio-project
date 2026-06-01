import React, { useEffect } from "react";
import "./FearAndGreedIndex.scss";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../../../hooks/reduxHooks.ts";
import { fetchFearGreedData } from "../../../store/fearGreed/fearGreedSlice";
import { getColorForValue } from "../../../utils/getColorForValue.ts";
import {
    selectTodayFearGreed,
    selectYesterdayFearGreed,
    selectFearGreedByDays,
} from "../../../store/fearGreed/fearGreedSlice";

interface FearAndGreedIndexProps {
    title: string;
}

const FearAndGreedIndex: React.FC<FearAndGreedIndexProps> = ({ title }) => {
    const dispatch = useAppDispatch();

    const today = useSelector(selectTodayFearGreed);
    const yesterday = useSelector(selectYesterdayFearGreed);
    const week = useSelector(selectFearGreedByDays(7));
    const month = useSelector(selectFearGreedByDays(30));

    useEffect(() => {
        dispatch(fetchFearGreedData(30)); // загружаем сразу 30 дней
    }, [dispatch]);

    return (
        <div className="fear-and-greed-index">
            {/* Заголовок */}
            <h6 className="fear-and-greed-index__title">{title}</h6>

            {/* Таблица */}
            <table className="fear-and-greed-index__table">
                <tbody>
                    <tr className="fear-and-greed-index__row">
                        <td className="fear-and-greed-index__label">Сегодня</td>
                        <td
                            className="fear-and-greed-index__value"
                            style={{
                                color: getColorForValue(Number(today?.value)),
                            }}
                        >
                            {today?.value}%
                        </td>
                    </tr>
                    <tr className="fear-and-greed-index__row">
                        <td className="fear-and-greed-index__label">Вчера</td>
                        <td
                            className="fear-and-greed-index__value"
                            style={{
                                color: getColorForValue(Number(yesterday?.value)),
                            }}
                        >
                            {yesterday?.value}%
                        </td>
                    </tr>
                    <tr className="fear-and-greed-index__row">
                        <td className="fear-and-greed-index__label">Неделя</td>
                        <td
                            className="fear-and-greed-index__value"
                            style={{
                                color: getColorForValue(Number(week[6]?.value)),
                            }}
                        >
                            {week[6]?.value}%
                        </td>
                    </tr>
                    <tr className="fear-and-greed-index__row">
                        <td className="fear-and-greed-index__label">Месяц</td>
                        <td
                            className="fear-and-greed-index__value"
                            style={{
                                color: getColorForValue(Number(month[29]?.value)),
                            }}
                        >
                            {month[29]?.value}%
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default FearAndGreedIndex;
