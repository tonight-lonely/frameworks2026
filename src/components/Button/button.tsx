import React from 'react';

export type ButtonVariant = 'primary' | 'ghost' | 'danger';

export interface ButtonProps {
    variant?: ButtonVariant;
    onClick?: () => void;
    children: React.ReactNode;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
}

export default function Button({
    variant = 'primary',
    onClick,
    children,
    disabled = false,
    type = 'button',
    className = '',
}: ButtonProps) {
    const buttonClassName = [
        'button',
        `button--${variant}`,
        disabled ? 'button--disabled' : '',
        className,
    ]
    .filter(Boolean)
    .join(' ');
    
    return (
        <button
        type={type}
        className = {buttonClassName}
        onClick = {onClick}
        disabled = {disabled}
        >
        {children}
        </button>
    )
}