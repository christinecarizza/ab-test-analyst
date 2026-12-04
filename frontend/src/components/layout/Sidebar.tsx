import { Link } from 'react-router-dom'
import { HomeIcon, PlusIcon } from '@heroicons/react/24/solid'

const iconClasses= "h-6 w-6 text-purple-500"
const links = [
    { to: '/', label: 'Dashboard', icon: <HomeIcon className={iconClasses} /> },
    { to: '/new-experiment', label: 'New Experiment', icon: <PlusIcon className={iconClasses} /> },
]

export default function Sidebar() {
    const linkClasses = "flex gap-4 rounded-full px-6 py-3 hover:bg-slate-200 hover:text-gray-950"

    return (
        <div className="flex max-w-screen justify-center dark:bg-gray-950 border-r border-gray-600/30 shadow-[inset_-4px_0_6px_-4px_color-mix(in_oklab,var(--color-gray-700)_50%,transparent)]">
            <nav className="flex flex-col w-full max-w-7xl gap-4 px-4 sm:px-6 lg:px-8 py-6">
                {links.map((link) => (
                    <Link
                        key={link.to}
                        to={link.to}
                        className={linkClasses}
                    >
                        {link.icon}
                        {link.label}
                    </Link>
                ))}
            </nav>
        </div>
    )
}