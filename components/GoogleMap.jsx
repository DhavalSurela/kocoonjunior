export default function GoogleMap({ src, title = "Location Map", className = "" }) {
    return (
        <div className={`rounded-xl overflow-hidden shadow-sm border border-gray-100 ${className}`}>
            <iframe
                src={src}
                className="w-full h-64 md:h-80 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={title}
                allowFullScreen
            />
        </div>
    );
}
