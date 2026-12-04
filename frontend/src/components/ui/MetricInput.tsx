import Button from './Button'
import { PlusIcon } from '@heroicons/react/24/outline'

interface MetricInputProps {
    id: string;
    name: string;
    type?: string;
    required?: boolean;
    placeholder?: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    onAdd: () => void;
}

export default function MetricInput({
    id,
    name,
    type = "text",
    required = false,
    placeholder,
    label,
    value,
    onChange,
    onAdd,
}: MetricInputProps) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm/8" htmlFor={id}>
                {label} 
                {required && <span className="text-pink-500">*</span>}
            </label>
            <div className="flex flex-row gap-2">
                <input
                    required={required}
                    className="peer w-full px-2 py-1 text-gray-950 border border-gray-300 rounded-md outline-none invalid:border-pink-500 focus:border-purple-500"
                    id={id}
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange?.(e.target.value)}
                />
                <Button
                    name={<PlusIcon className="h-5 w-5 bg-violet-600 text-stone-50" />}
                    onClick={onAdd}
                />
            </div>
            {required && <span className="text-xs text-pink-500 invisible peer-invalid:visible">Please enter {label}</span>}
        </div>
    )
}