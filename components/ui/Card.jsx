export default function Card({ children, className = "", hoverable = true }) {
    return (
        <div
            className={`
        glass-card-solid p-6 
        ${hoverable ? "transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1" : ""}
        ${className}
      `}
        >
            {children}
        </div>
    );
}
