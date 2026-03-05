"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useTranslation } from "@/i18n/LanguageContext";

export default function TestimonialSlider({ testimonials = [], autoPlayInterval = 5000 }) {
    const { t } = useTranslation();
    const [current, setCurrent] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const touchStartX = useRef(null);
    const intervalRef = useRef(null);

    const total = testimonials.length;

    const goTo = useCallback((index) => {
        setCurrent(((index % total) + total) % total);
    }, [total]);

    const next = useCallback(() => goTo(current + 1), [current, goTo]);
    const prev = useCallback(() => goTo(current - 1), [current, goTo]);

    // Auto-play
    useEffect(() => {
        if (!isAutoPlaying || total <= 1) return;
        intervalRef.current = setInterval(next, autoPlayInterval);
        return () => clearInterval(intervalRef.current);
    }, [isAutoPlaying, next, autoPlayInterval, total]);

    const pauseAutoPlay = () => {
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    // Touch handlers
    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
        if (touchStartX.current === null) return;
        const diff = touchStartX.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            pauseAutoPlay();
            diff > 0 ? next() : prev();
        }
        touchStartX.current = null;
    };

    if (total === 0) return null;

    const renderStars = (rating) => {
        return (
            <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                        key={i}
                        className={`w-4 h-4 ${i < rating ? "text-secondary" : "text-gray-200"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                    >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                ))}
            </div>
        );
    };

    return (
        <div
            className="relative overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            <div className="max-w-3xl mx-auto">
                <div
                    className="flex transition-transform duration-500 ease-out"
                    style={{ transform: `translateX(-${current * 100}%)` }}
                >
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="w-full flex-shrink-0 px-4">
                            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-card text-center">
                                {/* Quote Icon */}
                                <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
                                    </svg>
                                </div>

                                {/* Rating */}
                                <div className="flex justify-center mb-4">
                                    {renderStars(testimonial.rating || 5)}
                                </div>

                                {/* Text */}
                                <p className="text-dark-300 text-base md:text-lg leading-relaxed mb-6 italic">
                                    &ldquo;{t(testimonial.textKey, testimonial.text)}&rdquo;
                                </p>

                                {/* Author */}
                                <div>
                                    <p className="font-heading font-semibold text-dark">
                                        {t(testimonial.nameKey, testimonial.name)}
                                    </p>
                                    {(testimonial.role || testimonial.roleKey) && (
                                        <p className="text-dark-300 text-sm">{t(testimonial.roleKey, testimonial.role)}</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation Arrows */}
            {total > 1 && (
                <>
                    <button
                        onClick={() => { pauseAutoPlay(); prev(); }}
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center text-dark-300 hover:text-primary transition-colors hidden md:flex"
                        aria-label="Previous testimonial"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={() => { pauseAutoPlay(); next(); }}
                        className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center text-dark-300 hover:text-primary transition-colors hidden md:flex"
                        aria-label="Next testimonial"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </>
            )}

            {/* Dots */}
            {total > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => { pauseAutoPlay(); goTo(index); }}
                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === current
                                ? "bg-primary w-8"
                                : "bg-gray-300 hover:bg-primary-200"
                                }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
