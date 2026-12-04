interface InputProps {
    id: string;
    name: string;
    type?: string;
    required?: boolean;
    placeholder?: string;
    label?: string;
    value?: string | number;
    onChange?: (value: string) => void;
}

export default function Input({
    id,
    name,
    type = "text",
    required = false,
    placeholder,
    label,
    value,
    onChange,
}: InputProps) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm/8" htmlFor={id}>
                {label} 
                {required && <span className="text-pink-500">*</span>}
            </label>
            <input
                required={required}
                className={`
                    peer w-full px-1 py-1 text-gray-950
                    border border-gray-300 rounded-md outline-none
                    invalid:border-pink-500 focus:border-purple-500
                `}
                id={id}
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
            />
            {required && <span className="text-xs text-pink-500 invisible peer-invalid:visible">Please enter {label}</span>}
        </div>
    )
}