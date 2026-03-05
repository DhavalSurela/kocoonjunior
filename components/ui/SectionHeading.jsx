"use client";
import { useTranslation } from "@/i18n/LanguageContext";

export default function SectionHeading({
    title,
    titleKey,
    subtitle,
    subtitleKey,
    align = "center",
    light = false,
    className = "",
}) {
    const { t } = useTranslation();
    const alignment = align === "center" ? "text-center" : "text-left";
    const displayTitle = titleKey ? t(titleKey) : title;
    const displaySubtitle = subtitleKey ? t(subtitleKey) : subtitle;

    return (
        <div className={`mb-10 md:mb-14 ${alignment} ${className}`}>
            <h2
                className={`font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${light ? "text-white" : "text-dark"
                    }`}
            >
                {displayTitle}
            </h2>

            {/* Decorative Underline */}
            <div className={`flex gap-1.5 mb-4 ${align === "center" ? "justify-center" : ""}`}>
                <span className="w-8 h-1 rounded-full bg-primary" />
                <span className="w-3 h-1 rounded-full bg-secondary" />
                <span className="w-3 h-1 rounded-full bg-accent" />
            </div>

            {displaySubtitle && (
                <p
                    className={`text-base md:text-lg max-w-2xl leading-relaxed ${align === "center" ? "mx-auto" : ""
                        } ${light ? "text-white/80" : "text-dark-300"}`}
                >
                    {displaySubtitle}
                </p>
            )}
        </div>
    );
}
