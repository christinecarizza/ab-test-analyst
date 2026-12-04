import { ChartBarIcon } from '@heroicons/react/24/solid'

export default function Header() {
    return (
        <header className="flex gap-2 px-10 sm:px-12 lg:px-14 py-6 border-b border-stone-50/20">
            <ChartBarIcon className="h-6 w-6 text-purple-500" />
            <h1 className="font-bold">A/B Test Analysis</h1>
        </header>
    )
}