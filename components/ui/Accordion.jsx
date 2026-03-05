"use client";

import { useState } from "react";
import { useTranslation } from "@/i18n/LanguageContext";

export default function Accordion({ items = [], className = "" }) {
    const { t } = useTranslation();
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className={`space-y-3 ${className}`}>
            {items.map((item, index) => (
                <div
                    key={index}
                    className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm transition-shadow hover:shadow-card"
                >
                    <button
                        className="w-full flex items-center justify-between p-5 text-left gap-4"
                        onClick={() => toggle(index)}
                        aria-expanded={openIndex === index}
                    >
                        <span className="font-heading font-semibold text-dark text-base md:text-lg pr-4">
                            {item.questionKey ? t(item.questionKey) : item.question}
                        </span>
                        <span
                            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${openIndex === index
                                ? "bg-primary text-white rotate-180"
                                : "bg-primary-50 text-primary"
                                }`}
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </span>
                    </button>
                    <div
                        className={`transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                            } overflow-hidden`}
                    >
                        <div className="px-5 pb-5 text-dark-300 text-sm md:text-base leading-relaxed border-t border-gray-50 pt-4">
                            {item.answerKey ? t(item.answerKey) : item.answer}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
