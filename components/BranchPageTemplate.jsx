"use client";

import Link from "next/link";
import { branches } from "@/data/branches";
import ContactForm from "@/components/ContactForm";
import SectionHeading from "@/components/ui/SectionHeading";
import { useTranslation } from "@/i18n/LanguageContext";

export default function BranchPageTemplate({ currentBranch }) {
    const { t } = useTranslation();
    const otherBranches = branches.filter((b) => b.slug !== currentBranch.slug);

    return (
        <>
            {/* 1. Hero Banner */}
            <section className="bg-gradient-secondary py-20 lg:py-28 relative overflow-hidden">
                <div className="absolute inset-0 bg-secondary/5" />
                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center text-white">
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-up">
                        Kocoon Junior {t(currentBranch.nameKey, currentBranch.name)}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto animate-fade-up delay-100">
                        {t('branch.hero.subtitle.prefix', 'Expert child development services accessible at our dedicated center in')} {t(currentBranch.nameKey, currentBranch.name)}.
                    </p>
                </div>
            </section>

            {/* 2. Contact section with details + form */}
            <section className="section-padding bg-surface">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
                        {/* Left Col: Info & Map */}
                        <div className="lg:w-1/2 flex flex-col gap-8">
                            <div>
                                <h2 className="font-heading text-3xl font-bold text-dark mb-6">
                                    {t('branch.visit.title.prefix', 'Visit Us in')} {t(currentBranch.nameKey, currentBranch.name)}
                                </h2>
                                <div className="space-y-6">
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 rounded-full bg-primary-50 text-primary flex items-center justify-center flex-shrink-0 text-xl">
                                            📍
                                        </div>
                                        <div>
                                            <h4 className="font-heading font-bold text-dark text-lg mb-1">{t('branch.location.label', 'Our Location')}</h4>
                                            <p className="text-dark-300">{t(currentBranch.addressKey, currentBranch.address)}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 rounded-full bg-secondary-50 text-secondary flex items-center justify-center flex-shrink-0 text-xl">
                                            📞
                                        </div>
                                        <div>
                                            <h4 className="font-heading font-bold text-dark text-lg mb-1">{t('branch.call.label', 'Call Us')}</h4>
                                            <p className="text-dark-300">{currentBranch.phone}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 rounded-full bg-accent-50 text-accent flex items-center justify-center flex-shrink-0 text-xl">
                                            🕒
                                        </div>
                                        <div>
                                            <h4 className="font-heading font-bold text-dark text-lg mb-1">{t('branch.hours.label', 'Working Hours')}</h4>
                                            <p className="text-dark-300">{t(currentBranch.hoursKey, currentBranch.hours)}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Map Embed */}
                            <div className="rounded-2xl overflow-hidden shadow-card h-[350px] w-full border border-gray-100">
                                <iframe
                                    src={currentBranch.mapEmbed}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title={`Map showing Kocoon Junior ${t(currentBranch.nameKey, currentBranch.name)}`}
                                    className="w-full h-full"
                                ></iframe>
                            </div>
                        </div>

                        {/* Right Col: Contact Form */}
                        <div className="lg:w-1/2">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Other Branches */}
            <section className="py-16 bg-white border-t border-gray-100">
                <div className="container mx-auto px-4 lg:px-8 text-center">
                    <SectionHeading
                        titleKey="branch.other.title"
                        subtitleKey="branch.other.subtitle"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-10">
                        {otherBranches.map((branch, index) => (
                            <Link
                                href={`/${branch.slug}`}
                                key={index}
                                className="group p-6 bg-surface rounded-2xl border border-gray-100 hover:border-primary/30 transition-all hover:shadow-card flex flex-col items-center justify-center text-center gap-3"
                            >
                                <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-primary text-xl mb-2 group-hover:scale-110 transition-transform">
                                    🏢
                                </div>
                                <h3 className="font-heading font-bold text-xl text-dark">
                                    {t(branch.nameKey, branch.name)} {t('branch.center', 'Center')}
                                </h3>
                                <span className="text-primary font-medium text-sm flex items-center gap-2">
                                    {t('branch.viewLocation', 'View Location')} <span>→</span>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
