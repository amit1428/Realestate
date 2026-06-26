export default function PrimaryButton({
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            className={
                `inline-flex items-center rounded-xl border border-transparent bg-[#0F172A] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 ease-in-out hover:bg-[#D4B26F] hover:text-[#0F172A] hover:shadow-md focus:bg-[#D4B26F] focus:text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C59B27] focus:ring-offset-2 active:bg-[#0F172A] active:text-white ${
                    disabled && 'opacity-25'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
