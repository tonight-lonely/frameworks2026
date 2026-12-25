

import { Sensor } from '../../types';
import Badge from '../Badge/badge';
import Stepper from '../Stepper/stepper';
import Button from '../Button/button';
import './SensorCard.css';

interface SensorCardProps {
    sensor: Sensor;
    onChange: (id: string, newValue: number) => void;
    onRemove: (id: string) => void;
    onStatusToggle: (id: string) => void;
}

const SENSOR_CONFIG: Record<Sensor['type'], {
    label: string;
    unit: string;
    min: number;
    max: number;
    step: number;
}> = {
    temperature: { label: 'Температура', unit: '°C',  min: -50, max: 50,  step: 0.5 },
    humidity:    { label: 'Влажность',   unit: '%',   min: 0,   max: 100, step: 1   },
    wind:        { label: 'Ветер',       unit: 'м/с', min: 0,   max: 30,  step: 0.1 },
};

export default function SensorCard({
    sensor,
    onChange,
    onRemove,
    onStatusToggle,
}: SensorCardProps) {
    const config = SENSOR_CONFIG[sensor.type];

    return (
        <div className="sensor-card">

            <div className="sensor-card__header">
                <span className="sensor-card__title">Датчик</span>

                <button
                    type="button"
                    className="sensor-card__status"
                    onClick={() => onStatusToggle(sensor.id)}
                >
                    <Badge status={sensor.status} />
                </button>
            </div>

            <hr className="sensor-card__divider" />

            <div className="sensor-card__type">
                {config.label}
            </div>

            <div className="sensor-card__controls">
                <Stepper
                    value={sensor.value}
                    onChange={(val) => onChange(sensor.id, val)}
                    min={config.min}
                    max={config.max}
                    step={config.step}
                />
                <span className="sensor-card__unit">{config.unit}</span>
            </div>

            <Button variant="danger" onClick={() => onRemove(sensor.id)}>
                Удалить
            </Button>

        </div>
    );
}