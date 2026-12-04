interface TextAreaProps {
    id: string;
    name: string;
    placeholder?: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
}

export default function TextArea({
    id,
    name,
    placeholder,
    label,
    value,
    onChange,
}: TextAreaProps) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm/8" htmlFor={id}>
                {label} 
            </label>
            <textarea
                className={`
                    w-full h-24 px-1 py-1 text-gray-950
                    border border-gray-300 rounded-md outline-none
                    invalid:border-pink-500 focus:border-purple-500
                `}
                id={id}
                name={name}
                placeholder={placeholder}
                value={value}
                maxLength={500}
                onChange={(e) => onChange?.(e.target.value)}
            />
            <span className="text-xs text-gray-500 text-right">{value.length}/500</span>
        </div>
    )
}