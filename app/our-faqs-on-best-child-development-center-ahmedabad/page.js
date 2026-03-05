"use client";

import { faqCategories } from "@/data/faqs";
import FAQTabs from "@/components/sections/FAQTabs";
import CTABanner from "@/components/sections/CTABanner";
import SectionHeading from "@/components/ui/SectionHeading";
import { useTranslation } from "@/i18n/LanguageContext";

export default function FAQPage() {
    const { t } = useTranslation();

    return (
        <>
            {/* 1. Hero Banner */}
            <section className="bg-gradient-primary py-20 lg:py-28 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5" />
                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center text-white">
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-up">
                        {t('faq.hero.title', 'Frequently Asked Questions')}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto animate-fade-up delay-100">
                        {t('faq.hero.subtitle', 'Find answers to common questions about our therapies, assessments, and the consultation process.')}
                    </p>
                </div>
            </section>

            {/* 2. FAQ section with Tabs */}
            <section className="section-padding bg-surface min-h-[600px]">
                <div className="container mx-auto px-4 lg:px-8">
                    <SectionHeading
                        titleKey="faq.section.title"
                        subtitleKey="faq.section.subtitle"
                    />
                    <div className="mt-12">
                        <FAQTabs categories={faqCategories} />
                    </div>
                </div>
            </section>

            {/* 3. CTA Banner */}
            <CTABanner
                titleKey="faq.cta.title"
                subtitleKey="faq.cta.subtitle"
            />
        </>
    );
}
