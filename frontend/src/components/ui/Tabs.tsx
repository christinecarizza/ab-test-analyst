import { useState, type ReactNode } from "react";
import Button from './Button'

interface Tab {
    id: string;
    label: string;
    content: ReactNode;
}

interface TabsProps {
    tabs: Tab[];
    defaultTab?: string;
}

export default function Tabs({
    tabs,
    defaultTab
}: TabsProps) {

    const [activeTab, setActiveTab] = useState(
        defaultTab ?? tabs[0]?.id
    );

    const activeContent = tabs.find(
        tab => tab.id === activeTab
    )?.content;

    return (
        <div className="flex flex-col gap-10">
            <div className="flex gap-2">
                {tabs.map((tab) => (
                    <Button
                        key={tab.id}
                        name={tab.label}
                        className={`
                            bg-violet-600
                            text-stone-50 
                            flex-1 h-15 
                            ${activeTab === tab.id && `opacity-75`}`}
                        onClick={() => setActiveTab(tab.id)}
                    />
                ))}
            </div>
            <div className="border border-dashed border-gray-300 rounded-md px-5 py-5 text-center leading-10">
                {activeContent}
            </div>
        </div>
    )
}