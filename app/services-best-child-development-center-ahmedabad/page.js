"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ServicesGrid from "@/components/sections/ServicesGrid";
import CTABanner from "@/components/sections/CTABanner";
import { services } from "@/data/services";
import { useTranslation } from "@/i18n/LanguageContext";

import { generatePageMeta } from "@/lib/seo";
import { localBusinessSchema, breadcrumbSchema, renderSchema } from "@/lib/schema";

export default function ServicesHubPage() {
    const { t } = useTranslation();

    const processSteps = [
        { title: t('about.approach.step1.title', "Consultation"), desc: t('about.approach.step1.desc', "Share your concerns and medical history in a free initial meeting.") },
        { title: t('about.approach.step2.title', "Assessment"), desc: t('about.approach.step2.desc', "Comprehensive clinical evaluation by our specialized therapists.") },
        { title: t('about.approach.step3.title', "Therapy Plan"), desc: t('about.approach.step3.desc', "A customized, multi-disciplinary approach tailored to your child.") },
        { title: t('about.approach.step4.title', "Regular Therapy"), desc: t('about.approach.step4.desc', "Engaging 45-minute sessions with continuous progress monitoring.") },
    ];

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderSchema(localBusinessSchema()) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderSchema(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services-best-child-development-center-ahmedabad" }])) }} />
            {/* 1. Hero Banner */}
            <section className="bg-gradient-secondary py-20 lg:py-28 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/hero-pattern.svg')] opacity-10" />
                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center text-white">
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-up">
                        {t('home.services.title')}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto animate-fade-up delay-100">
                        {t('home.services.subtitle')}
                    </p>
                </div>
            </section>

            {/* 2. Full Services Grid */}
            <section className="section-padding bg-surface">
                <div className="container mx-auto px-4 lg:px-8">
                    <SectionHeading
                        title={t('faq.section.title')}
                        subtitle={t('faq.section.subtitle')}
                    />

                    <ServicesGrid services={services} />
                </div>
            </section>

            {/* 3. How We Work */}
            <section className="section-padding bg-white border-t border-gray-100">
                <div className="container mx-auto px-4 lg:px-8 text-center">
                    <h2 className="font-heading text-3xl md:text-4xl font-bold text-dark mb-4">
                        {t('common.our')} {t('common.process')}
                    </h2>
                    <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                        {/* Desktop connecting line */}
                        <div className="hidden lg:block absolute top-[40px] left-[12.5%] right-[12.5%] h-0.5 bg-gray-200 -z-10" />

                        {processSteps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center">
                                <div className="w-20 h-20 rounded-full bg-white border-4 border-primary-100 flex items-center justify-center text-primary font-heading font-bold text-2xl shadow-sm mb-6 bg-clip-padding relative z-10">
                                    {index + 1}
                                </div>
                                <h3 className="font-heading font-bold text-lg text-dark mb-2">
                                    {step.title}
                                </h3>
                                <p className="text-dark-300 text-sm leading-relaxed max-w-[250px]">
                                    {step.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. CTA Banner */}
            <CTABanner
                titleKey="cta.banner.title"
                subtitleKey="cta.banner.subtitle"
            />
        </>
    );
}
