interface SelectProps {
    id: string;
    name: string;
    type?: string;
    required?: boolean;
    placeholder?: string;
    label: string;
    options: Array<string>;
}

export default function Select({
    id,
    name,
    required = false,
    label,
    options,
}: SelectProps) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm/8" htmlFor={id}>
                {label} 
                {required && <span className="text-pink-500">*</span>}
            </label>
            <select
                required={required}
                className="peer w-full px-2 py-1 text-gray-950 border border-gray-300 rounded-md outline-none invalid:border-pink-500 focus:border-purple-500"
                id={id}
                name={name}
            >
                {options.map((option) => (
                    <option>{option}</option>
                ))}
            </select>
            {required && <span className="text-xs text-pink-500 invisible peer-invalid:visible">Please enter {label}</span>}
        </div>
    )
}