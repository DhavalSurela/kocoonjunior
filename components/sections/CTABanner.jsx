"use client";
import Button from "@/components/ui/Button";
import { useTranslation } from "@/i18n/LanguageContext";

export default function CTABanner({
    title = "Your Child Deserves the Best Care",
    titleKey,
    subtitle = "Book a free consultation and take the first step towards your child's brighter future.",
    subtitleKey,
    ctaText = "Book Free Consultation",
    ctaTextKey,
    ctaHref = "tel:+917600181034",
    className = "",
}) {
    const { t } = useTranslation();
    const displayTitle = titleKey ? t(titleKey) : title;
    const displaySubtitle = subtitleKey ? t(subtitleKey) : subtitle;
    const displayCtaText = ctaTextKey ? t(ctaTextKey) : ctaText;

    return (
        <section className={`relative py-16 md:py-20 overflow-hidden ${className}`}>
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-hero" />
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
                <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
                <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
                    {displayTitle}
                </h2>
                <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto mb-8">
                    {displaySubtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button href={ctaHref} variant="accent" size="lg">
                        {displayCtaText}
                    </Button>
                    <Button href="https://wa.me/917600181034" variant="outline" size="lg">
                        💬 Chat on WhatsApp
                    </Button>
                </div>
            </div>
        </section>
    );
}
