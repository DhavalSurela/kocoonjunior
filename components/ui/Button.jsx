import Link from "next/link";

const variants = {
    primary: "bg-gradient-primary text-white hover:shadow-lg hover:shadow-primary-200",
    secondary: "bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white",
    accent: "bg-gradient-cta text-dark hover:shadow-lg hover:shadow-secondary-200",
    white: "bg-white text-primary hover:bg-gray-50 shadow-card",
    outline: "bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary",
};

const sizes = {
    sm: "px-5 py-2 text-sm",
    md: "px-7 py-3 text-base",
    lg: "px-9 py-4 text-lg",
};

export default function Button({
    children,
    href,
    onClick,
    variant = "primary",
    size = "md",
    className = "",
    ...rest
}) {
    const baseClasses =
        "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer";

    const classes = `${baseClasses} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

    if (href) {
        const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
        if (isExternal) {
            return (
                <a
                    href={href}
                    className={classes}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    {...rest}
                >
                    {children}
                </a>
            );
        }
        return (
            <Link href={href} className={classes} {...rest}>
                {children}
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={classes} {...rest}>
            {children}
        </button>
    );
}
