"use client";

import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import CTABanner from "@/components/sections/CTABanner";
import Button from "@/components/ui/Button";
import { services } from "@/data/services"; // Needed for related services
import { useTranslation } from "@/i18n/LanguageContext";
import { localBusinessSchema, breadcrumbSchema, serviceSchema, faqSchema, renderSchema } from "@/lib/schema";

export default function ServicePageTemplate({ service }) {
    const { t } = useTranslation();
    // Get 3 related services based on relatedSlugs
    const relatedServices = services.filter((s) =>
        service.relatedSlugs?.includes(s.slug)
    ).slice(0, 3);

    // Fallback if no specific related slugs match
    const displayRelated = relatedServices.length === 3
        ? relatedServices
        : services.filter(s => s.slug !== service.slug).slice(0, 3);

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderSchema(localBusinessSchema()) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderSchema(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services-best-child-development-center-ahmedabad" }, { name: service.name, path: `/services/${service.slug}` }])) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderSchema(serviceSchema(service.name, service.shortDescription, `/services/${service.slug}`)) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderSchema(faqSchema(service.faqs)) }} />
            {/* 1. Hero */}
            <section className="bg-gradient-primary py-16 lg:py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5" />
                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center text-white">
                    <div className="mb-4 flex flex-wrap justify-center items-center gap-2 text-sm md:text-base text-white/80 font-medium">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <Link href="/services-best-child-development-center-ahmedabad" className="hover:text-white transition-colors">{t('nav.services')}</Link>
                        <span>/</span>
                        <span className="text-white">{t(service.nameKey, service.name)}</span>
                    </div>
                    <div className="w-20 h-20 mx-auto bg-white text-primary rounded-2xl flex items-center justify-center text-4xl shadow-lg mb-6">
                        {service.icon}
                    </div>
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-up">
                        {t(service.nameKey, service.name)} {t('common.inAhmedabad', 'in Ahmedabad')}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto animate-fade-up delay-100">
                        {t(service.shortDescKey, service.shortDescription)}
                    </p>
                </div>
            </section>

            {/* 2. Overview & Benefits */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
                        {/* Left: Overview */}
                        <div className="lg:w-3/5">
                            <h2 className="font-heading text-3xl font-bold text-dark mb-6">
                                {t('service.understanding', 'Understanding')} {t(service.nameKey, service.name)}
                            </h2>
                            <div className="flex gap-1.5 mb-8">
                                <span className="w-8 h-1 rounded-full bg-primary" />
                                <span className="w-3 h-1 rounded-full bg-secondary" />
                                <span className="w-3 h-1 rounded-full bg-accent" />
                            </div>
                            <div className="prose prose-lg text-dark-300 max-w-none">
                                {(t(service.descriptionKey) || service.description).split('\n\n').map((paragraph, idx) => (
                                    <p key={idx} className="mb-4 leading-relaxed">{paragraph}</p>
                                ))}
                            </div>
                        </div>

                        {/* Right: Benefits Card */}
                        <div className="lg:w-2/5 w-full">
                            <div className="bg-surface rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-24">
                                <h3 className="font-heading font-bold text-2xl text-dark mb-6">
                                    {t('service.keyBenefits', 'Key Benefits')}
                                </h3>
                                <ul className="space-y-4">
                                    {service.benefits.map((benefit, idx) => (
                                        <li key={idx} className="flex gap-4">
                                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-50 text-accent flex items-center justify-center mt-1">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span className="text-dark-300 leading-relaxed">
                                                {t(service.benefitsKeys?.[idx]) || benefit}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-8 pt-6 border-t border-gray-200">
                                    <Button href="tel:+917600181034" variant="primary" className="w-full justify-center">
                                        {t('nav.cta')}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Therapy Process Steps */}
            <section className="section-padding bg-surface">
                <div className="container mx-auto px-4 lg:px-8">
                    <SectionHeading
                        title={`${t('common.our', 'Our')} ${t(service.nameKey, service.name)} ${t('common.process', 'Process')}`}
                        subtitle={t('service.process.subtitle', "A structured, child-centered approach designed to yield measurable progress.")}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 max-w-5xl mx-auto">
                        {service.steps.map((step, idx) => (
                            <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm flex gap-6 hover:shadow-card transition-shadow">
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-50 text-primary font-heading font-bold text-xl flex items-center justify-center">
                                    {idx + 1}
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-heading font-bold text-xl text-dark mb-2">
                                        {t(step.titleKey) || step.title}
                                    </h4>
                                    <p className="text-dark-300 text-sm leading-relaxed">
                                        {t(step.descKey) || step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. FAQs */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
                    <SectionHeading
                        title={t('common.faqs', 'Common Questions')}
                        subtitle={`${t('service.faqs.subtitle', 'Answers to what parents frequently ask about')} ${t(service.nameKey, service.name)}.`}
                    />
                    <div className="mt-12">
                        <Accordion items={service.faqs} />
                    </div>
                </div>
            </section>


            {/* 5. Related Services */}
            <section className="section-padding bg-surface">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="flex justify-between items-end mb-10">
                        <div>
                            <h2 className="font-heading text-3xl md:text-4xl font-bold text-dark mb-3">
                                {t('service.relatedServices', 'Related Services')}
                            </h2>
                            <p className="text-dark-300 text-lg">
                                {t('service.related.subtitle', 'Explore other therapies that often complement')} {t(service.nameKey, service.name)}.
                            </p>
                        </div>
                        <div className="hidden md:block">
                            <Button href="/services-best-child-development-center-ahmedabad" variant="outline">
                                View All
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {displayRelated.map((relatedService, idx) => (
                            <Link
                                key={idx}
                                href={`/services/${relatedService.slug}`}
                                className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-card transition-all"
                            >
                                <div className="w-14 h-14 bg-primary-50 text-primary rounded-xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all">
                                    {relatedService.icon}
                                </div>
                                <h3 className="font-heading font-bold text-xl text-dark mb-3">
                                    {t(relatedService.nameKey, relatedService.name)}
                                </h3>
                                <p className="text-dark-300 line-clamp-3 mb-4">
                                    {t(relatedService.shortDescKey, relatedService.shortDescription)}
                                </p>
                                <span className="text-primary font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                                    {t('common.learnMore', 'Learn More')} <span>→</span>
                                </span>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-8 text-center md:hidden">
                        <Button href="/services-best-child-development-center-ahmedabad" variant="outline" className="w-full justify-center">
                            {t('common.viewAllServices', 'View All Services')}
                        </Button>
                    </div>
                </div>
            </section>

            {/* 6. CTA Banner */}
            <CTABanner
                title={`${t('common.takeFirstStep', 'Take the First Step in')} ${t(service.nameKey, service.name)}`}
                subtitle={t('service.cta.subtitle', "Give your child the expert support they deserve. Schedule a free consultation with our specialists today.")}
            />
        </>
    );
}
