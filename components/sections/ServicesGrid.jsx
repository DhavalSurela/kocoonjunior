"use client";
import Link from "next/link";
import Card from "@/components/ui/Card";
import { useTranslation } from "@/i18n/LanguageContext";

export default function ServicesGrid({ services = [], limit, className = "" }) {
    const { t } = useTranslation();
    const displayServices = limit ? services.slice(0, limit) : services;

    return (
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
            {displayServices.map((service, index) => (
                <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group block"
                >
                    <Card className="h-full text-center group-hover:border-primary-100 transition-colors">
                        {/* Icon */}
                        <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-100 transition-colors">
                            <span className="text-3xl">{service.icon}</span>
                        </div>

                        {/* Title */}
                        <h3 className="font-heading font-semibold text-lg text-dark mb-2 group-hover:text-primary transition-colors">
                            {service.nameKey ? t(service.nameKey) : service.name}
                        </h3>

                        {/* Description */}
                        <p className="text-dark-300 text-sm leading-relaxed mb-4">
                            {service.shortDescKey ? t(service.shortDescKey) : service.shortDescription}
                        </p>

                        {/* Learn More */}
                        <span className="inline-flex items-center gap-1 text-primary font-medium text-sm group-hover:gap-2 transition-all">
                            {t("nav.cta")}
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </span>
                    </Card>
                </Link>
            ))}
        </div>
    );
}
