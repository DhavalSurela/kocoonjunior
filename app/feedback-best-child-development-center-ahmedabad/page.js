"use client";

import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABanner from "@/components/sections/CTABanner";
import FeedbackForm from "@/components/FeedbackForm";
import { testimonials } from "@/data/testimonials";
import { useTranslation } from "@/i18n/LanguageContext";

export default function FeedbackPage() {
    const { t } = useTranslation();

    return (
        <>
            {/* 1. Hero */}
            <section className="bg-gradient-primary py-20 lg:py-28 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5" />
                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center text-white">
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-up">
                        {t('feedback.hero.title', 'What Parents Say About Us')}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto animate-fade-up delay-100">
                        {t('feedback.hero.subtitle', "Don't just take our word for it. Read the experiences of families who have trusted us with their child's development.")}
                    </p>
                </div>
            </section>

            {/* 2. Review Badge */}
            <section className="py-12 bg-white border-b border-gray-100">
                <div className="container mx-auto px-4 lg:px-8 text-center">
                    <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-6 p-6 rounded-2xl bg-surface border border-gray-100 shadow-sm hover:shadow-card transition-shadow">
                        <div className="flex -space-x-4">
                            <div className="w-12 h-12 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center font-bold text-blue-600">P</div>
                            <div className="w-12 h-12 rounded-full border-2 border-white bg-green-100 flex items-center justify-center font-bold text-green-600">R</div>
                            <div className="w-12 h-12 rounded-full border-2 border-white bg-yellow-100 flex items-center justify-center font-bold text-yellow-600">A</div>
                            <div className="w-12 h-12 rounded-full border-2 border-white bg-purple-100 flex items-center justify-center font-bold text-purple-600 font-heading text-xs">+2k</div>
                        </div>
                        <div className="text-left">
                            <div className="flex text-secondary text-2xl mb-1">
                                ★★★★★
                            </div>
                            <p className="font-heading font-bold text-dark text-lg">
                                {t('feedback.stats.rating', '5.0 Average Rating')}
                            </p>
                            <p className="text-dark-300 text-sm">
                                {t('feedback.stats.basedOn', 'Based on 500+ Google Reviews across 3 centers.')}
                            </p>
                        </div>
                        <div className="hidden sm:block w-px h-16 bg-gray-200 mx-4"></div>
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
                            <span className="text-3xl">G</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Testimonials Grid & Form */}
            <section className="section-padding bg-surface">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
                        {/* Left Col: Testimonials */}
                        <div className="lg:w-2/3">
                            <SectionHeading
                                titleKey="feedback.list.title"
                                subtitleKey="feedback.list.subtitle"
                                align="left"
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                                {testimonials.map((item, index) => (
                                    <div key={index} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-card transition-shadow border border-gray-100 flex flex-col h-full">
                                        <div className="flex text-secondary text-lg mb-4">
                                            {Array.from({ length: item.rating }).map((_, i) => (
                                                <span key={i}>★</span>
                                            ))}
                                        </div>
                                        <p className="text-dark-300 italic flex-grow mb-6 leading-relaxed">
                                            &quot;{t(item.textKey, item.text)}&quot;
                                        </p>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary-50 text-primary flex items-center justify-center font-bold">
                                                {item.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-heading font-bold text-dark text-sm">
                                                    {t(item.nameKey, item.name)}
                                                </h4>
                                                <p className="text-xs text-dark-200">{t(item.roleKey, item.role)}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Col: Feedback Form */}
                        <div className="lg:w-1/3 mt-8 lg:mt-0 sticky top-24 self-start">
                            <FeedbackForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. CTA */}
            <CTABanner
                titleKey="feedback.cta.title"
                subtitleKey="feedback.cta.subtitle"
                ctaTextKey="common.bookConsultation"
            />
        </>
    );
}
