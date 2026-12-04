import type { ReactNode } from "react"

interface CardsProps {
    step: number;
    title: string;
    subtitle: string;
    children: ReactNode;
}

export default function Cards({
    step,
    title,
    subtitle,
    children
}: CardsProps) {
    return (
        <div className="flex flex-col gap-8 text-gray-950 bg-olive-50 rounded-lg border border-solid border-purple-700 shadow-lg shadow-purple-700/50 px-10 py-8">
            <div className="flex flex-row gap-6">
                <div className="bg-purple-700 text-stone-50 text-center w-10 h-10 px-2 py-2 rounded-full">{step}</div>
                <div>
                    <h3 className="text-xl font-bold">{title}</h3>
                    <p className="text-sm/8 text-gray-500">{subtitle}</p>
                </div>
            </div>
            <div>
                {children}
            </div> 
        </div>
    )
}