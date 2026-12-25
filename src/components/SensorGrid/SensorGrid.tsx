import type { ReactNode } from 'react';
import './SensorGrid.css';

interface SensorGridProps {
    children: ReactNode;
}

export default function SensorGrid({ children }: SensorGridProps) {
    return (
        <div className="sensor-grid">
            {children}
        </div>
    );
}