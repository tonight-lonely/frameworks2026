import Button from '../Button/button'
import './stepper.css';

interface StepperProps {
    value: number;
    onChange: (val: number) => void;
    min?: number;
    max?: number;
    step?: number;
}


export default function Stepper({ 
    value, 
    onChange, 
    min = 0, 
    max = 100, 
    step = 1}: StepperProps){
    const round = (n: number) => Number(n.toFixed(2));
    
    const handleMinus = () => {
        const next = round(value - step);
        if (next >= min){
            onChange(next);
        }
    }
    
    const handlePlus = () => {
        const next = round(value + step);
        if (next <= max ){
            onChange(next)
        }
    }

    return (
        <div className="stepper">
            <Button variant='ghost' onClick={handleMinus} disabled={value <= min}>-</Button>
            <span className="stepper__value">{value}</span>
            <Button variant='ghost' onClick={handlePlus} disabled={value >= max}>+</Button>
        </div>
    )
}
