"use client";

import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Counter from "@/components/ui/Counter";
import CTABanner from "@/components/sections/CTABanner";
import { useTranslation } from "@/i18n/LanguageContext";

import { successStories } from "@/data/stories";


export default function StudentsPage() {
    const { t } = useTranslation();
    const stats = [
        { target: 2000, suffix: "+", labelKey: "stats.parents" },
        { target: 95, suffix: "%", labelKey: "stats.successRate" },
        { target: 50, suffix: "+", labelKey: "stats.experts" },
        { target: 10, suffix: "+", labelKey: "stats.yearsImpact" },
    ];

    return (
        <>
            {/* 1. Hero */}
            <section className="bg-gradient-secondary py-20 lg:py-28 relative overflow-hidden">
                <div className="absolute inset-0 bg-secondary/5" />
                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center text-white">
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-up">
                        {t('students.hero.title', 'Our Students & Success Stories')}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto animate-fade-up delay-100">
                        {t('students.hero.subtitle', 'Real stories of resilience, growth, and transformation. See how early intervention changes lives.')}
                    </p>
                </div>
            </section>

            {/* 2. Stats */}
            <section className="py-16 bg-white border-b border-gray-100 relative -mt-6 rounded-t-[3rem] z-20 shadow-sm">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-gray-100">
                        {stats.map((stat, index) => (
                            <Counter
                                key={index}
                                end={stat.target}
                                suffix={stat.suffix}
                                labelKey={stat.labelKey}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Success Stories Grid */}
            <section className="section-padding bg-surface">
                <div className="container mx-auto px-4 lg:px-8">
                    <SectionHeading
                        titleKey="students.stories.title"
                        subtitleKey="students.stories.subtitle"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                        {successStories.map((item, index) => (
                            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-card transition-shadow border border-gray-100 flex flex-col h-full relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-0 group-hover:scale-110 transition-transform duration-500"></div>

                                <div className="flex items-center gap-4 mb-6 relative z-10">
                                    <div className="w-14 h-14 bg-surface rounded-full flex items-center justify-center text-3xl shadow-sm border border-gray-50">
                                        {item.image}
                                    </div>
                                    <div>
                                        <h3 className="font-heading font-bold text-xl text-dark">
                                            {t(item.nameKey, item.name)}
                                        </h3>
                                        <p className="text-sm text-dark-300">{t('common.age', 'Age')}: {t(item.ageKey, item.age)}</p>
                                    </div>
                                </div>

                                <div className="mb-6 space-y-2 relative z-10">
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold text-sm min-w-[80px]">{t('common.challenge', 'Challenge')}:</span>
                                        <span className="text-dark border-l-2 border-primary/20 pl-2 text-sm">{t(item.challengeKey, item.challenge)}</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-secondary font-bold text-sm min-w-[80px]">{t('common.duration', 'Duration')}:</span>
                                        <span className="text-dark border-l-2 border-secondary/20 pl-2 text-sm">{t(item.durationKey, item.duration)}</span>
                                    </div>
                                </div>

                                <div className="relative z-10">
                                    <span className="text-4xl text-gray-200 absolute -top-4 -left-2 tracking-tighter mix-blend-multiply font-serif leading-none">&quot;</span>
                                    <p className="text-dark-300 leading-relaxed italic relative z-10 pt-2 text-sm md:text-base">
                                        {t(item.storyKey, item.story)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. CTA */}
            <CTABanner
                titleKey="students.cta.title"
                subtitleKey="students.cta.subtitle"
                ctaTextKey="common.bookConsultation"
            />
        </>
    );
}

