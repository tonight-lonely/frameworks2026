import './StatsBar.css';

interface StatsBarProps {
    count: number;
    avgTemperature: number | null;
}

export default function StatsBar({ count, avgTemperature }: StatsBarProps) {
    return (
        <footer className="stats-bar">
            <span className="stats-bar__item">
                Всего датчиков: <strong>{count}</strong>
            </span>
            <span className="stats-bar__item">
                Средняя температура:{' '}
                <strong>
                    {avgTemperature === null ? '—' : `${avgTemperature.toFixed(1)}°C`}
                </strong>
            </span>
        </footer>
    );
}