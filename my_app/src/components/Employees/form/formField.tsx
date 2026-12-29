interface FormFieldProps {
    label : string;
    htmlFor?: string;
    error?: string
    required?: boolean;
    className?: string
    children : React.ReactNode;
}

export function inputCLs(error?: string){
    return `w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 disabled:bg-gray-100 disabled:text-gray-500 ${
        error ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-gray-300"
    }`;
}

export default function FormField({
    label,
    htmlFor,
    error,
    required,
    className,
    children,
}: FormFieldProps) {
    return (
        <div className={className}>
            <label htmlFor={htmlFor} className="mb-1 block text-sm text-gray-700">
                {label}
                {required && <span className="text-red-500"> *</span>}
            </label>
            {children}
            {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </div>
    );
}
