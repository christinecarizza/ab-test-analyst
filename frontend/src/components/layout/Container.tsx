import type { ReactNode } from "react"

interface ContainerProps {
    children: ReactNode;
}

export default function Container({children}: ContainerProps) {
    return (
        <section className="grid mx-auto w-full max-w-7xl px-2 sm:px-10 lg:px-2 py-12">
            {children}
        </section>
    )
}