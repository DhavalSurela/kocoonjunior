"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslation } from "@/i18n/LanguageContext";

export default function Counter({
    end,
    suffix = "",
    prefix = "",
    label,
    labelKey,
    duration = 2000,
    className = "",
}) {
    const { t } = useTranslation();
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !isVisible) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.3 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [isVisible]);

    useEffect(() => {
        if (!isVisible) return;

        let startTime;
        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        requestAnimationFrame(animate);
    }, [isVisible, end, duration]);

    return (
        <div ref={ref} className={`text-center ${className}`}>
            <div className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-primary mb-2">
                {prefix}
                {count}
                {suffix}
            </div>
            {(label || labelKey) && (
                <p className="text-dark-300 text-sm md:text-base font-medium">
                    {labelKey ? t(labelKey) : label}
                </p>
            )}
        </div>
    );
}
