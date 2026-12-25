import { SensorStatus } from '../../types'
import "./badge.css"


interface BadgeProps {
    status: SensorStatus;
}

const statusConfig: Record<SensorStatus, string> = {
    active: 'Активен',
    warning: 'Внимание',
    offline: 'Оффлайн',
}

export default function Badge({ status }: BadgeProps) {
    return (
        <span className={`badge badge--${status}`}>
            {statusConfig[status]}
        </span>
    )
}