"use client";
import Button from "@/components/ui/Button";
import { useTranslation } from "@/i18n/LanguageContext";

export default function Hero({
    title,
    titleKey,
    subtitle,
    subtitleKey,
    ctaText = "Book Free Consultation",
    ctaTextKey,
    ctaHref = "tel:+917600181034",
    stats = [],
    children,
}) {
    const { t } = useTranslation();
    const displayTitle = titleKey ? t(titleKey) : title;
    const displaySubtitle = subtitleKey ? t(subtitleKey) : subtitle;
    const displayCtaText = ctaTextKey ? t(ctaTextKey) : ctaText;

    return (
        <section className="relative bg-gradient-hero text-white py-24 md:py-32 lg:py-40 overflow-hidden">
            {/* Decorative shapes */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
                <div className="absolute top-1/2 -left-32 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-20 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
                {/* Floating dots */}
                <div className="absolute top-20 right-1/3 w-3 h-3 bg-secondary rounded-full animate-float" />
                <div className="absolute top-40 left-1/4 w-2 h-2 bg-accent rounded-full animate-float delay-300" />
                <div className="absolute bottom-32 right-1/5 w-4 h-4 bg-white/20 rounded-full animate-bounce-soft" />
            </div>

            <div className="container mx-auto px-4 lg:px-8 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-fade-up">
                        {displayTitle}
                    </h1>

                    {displaySubtitle && (
                        <p className="text-base sm:text-lg md:text-xl text-white/85 leading-relaxed mb-8 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.15s" }}>
                            {displaySubtitle}
                        </p>
                    )}

                    <div className="animate-fade-up" style={{ animationDelay: "0.3s" }}>
                        <Button href={ctaHref} variant="accent" size="lg">
                            {displayCtaText}
                        </Button>
                    </div>

                    {children}
                </div>

                {/* Stats Bar */}
                {stats.length > 0 && (
                    <div className="mt-16 animate-fade-up" style={{ animationDelay: "0.45s" }}>
                        <div className="glass-card !bg-white/10 !border-white/20 max-w-2xl mx-auto">
                            <div className="grid grid-cols-3 divide-x divide-white/20 py-6">
                                {stats.map((stat, index) => (
                                    <div key={index} className="text-center px-4">
                                        <div className="font-heading font-bold text-2xl md:text-3xl text-white">
                                            {stat.value}
                                        </div>
                                        <div className="text-white/70 text-xs md:text-sm mt-1">
                                            {stat.labelKey ? t(stat.labelKey) : stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
