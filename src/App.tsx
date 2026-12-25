import { useMemo, useState } from 'react';
import './App.css';
import SensorCard from './components/SensorCard/SensorCard';
import SensorGrid from './components/SensorGrid/SensorGrid';
import { Sensor, SensorStatus, SensorType } from './types';
import Header from './components/Header/Header';
import StatsBar from './components/StatsBar/StatsBar';

const STATUS_CYCLE: Record<SensorStatus, SensorStatus> = {
    active: 'warning',
    warning: 'offline',
    offline: 'active',
};

export default function App() {
    const [sensors, setSensors] = useState<Sensor[]>([
        { id: '1', type: 'temperature', value: 21.5, status: 'active' },
        { id: '2', type: 'humidity',    value: 64,   status: 'active' },
        { id: '3', type: 'wind',        value: 3.2,  status: 'active' },
    ]);

    const handleChange = (id: string, newValue: number) => {
        setSensors(prev => prev.map(s =>
            s.id === id ? { ...s, value: newValue } : s
        ));
    };

    const handleRemove = (id: string) => {
        setSensors(prev => prev.filter(s => s.id !== id));
    };

    const handleStatusToggle = (id: string) => {
        setSensors(prev => prev.map(s =>
            s.id === id ? { ...s, status: STATUS_CYCLE[s.status] } : s
        ));
    };

    const handleAdd = () => {
    const types: SensorType[] = ['temperature', 'humidity', 'wind'];
    const type = types[Math.floor(Math.random() * types.length)];

    const defaultValues: Record<SensorType, number> = {
        temperature: 20,
        humidity: 50,
        wind: 5,
    };

    setSensors(prev => [
        ...prev,
        {
            id: crypto.randomUUID(),
            type,
            value: defaultValues[type],
            status: 'active',
        },
    ]);
};

  const stats = useMemo(() => {
    const activeTemps = sensors.filter(
        s => s.type === 'temperature' && s.status === 'active'
    );
    const avg = activeTemps.length
        ? activeTemps.reduce((sum, s) => sum + s.value, 0) / activeTemps.length
        : null;

    return {
        count: sensors.length,
        avgTemperature: avg,
    };
}, [sensors]);
    return (
        <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
            <Header onAdd={handleAdd} />
            <SensorGrid>
                {sensors.map(s => (
                    <SensorCard
                    key={s.id}
                    sensor={s}
                    onChange={handleChange}
                    onRemove={handleRemove}
                    onStatusToggle={handleStatusToggle}
                    />
                ))}
            </SensorGrid>
            <StatsBar count={stats.count} avgTemperature={stats.avgTemperature} />
                
            </div>
    );
}