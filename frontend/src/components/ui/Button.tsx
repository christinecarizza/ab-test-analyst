import type { ReactNode } from "react";

interface ButtonProps {
    name: string | ReactNode;
    className?: string;
    onClick?: () => void;
}

export default function Button({
    name,
    className,
    onClick}: ButtonProps) {
    return (
        <button 
            className={`rounded-lg px-2 py-1 hover:opacity-75 ${className}`}
            onClick={onClick}
        >
            {name}
        </button>
    )
}