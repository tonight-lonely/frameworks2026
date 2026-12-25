import Button from '../Button/button';
import './Header.css';

interface HeaderProps {
    onAdd: () => void;
}

export default function Header({ onAdd }: HeaderProps) {
    return (
        <header className="header">
            <h1 className="header__title">Погодная станция</h1>
            <Button variant="primary" onClick={onAdd}>
                + Добавить
            </Button>
        </header>
    );
}