"use client";

import Link from "next/link";
import { useTranslation } from "@/i18n/LanguageContext";

export default function BranchCard({ name, nameKey, address, addressKey, phone, mapEmbedUrl, slug, className = "" }) {
    const { t } = useTranslation();

    return (
        <div className={`bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden hover:shadow-card-hover transition-all duration-300 ${className}`}>
            {/* Map Preview */}
            {mapEmbedUrl && (
                <div className="h-48 bg-gray-100 relative">
                    <iframe
                        src={mapEmbedUrl}
                        className="w-full h-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`Kocoon Junior ${t(nameKey, name)} Location`}
                        allowFullScreen
                    />
                </div>
            )}

            <div className="p-6">
                <h3 className="font-heading font-bold text-xl text-dark mb-3">
                    Kocoon Junior — {t(nameKey, name)}
                </h3>

                {/* Address */}
                <div className="flex items-start gap-3 text-dark-300 text-sm mb-3">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{t(addressKey, address)}</span>
                </div>

                {/* Phone */}
                <a href={`tel:${phone}`} className="flex items-center gap-3 text-dark-300 text-sm mb-4 hover:text-primary transition-colors">
                    <svg className="w-4 h-4 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>{phone}</span>
                </a>

                {/* CTA */}
                <Link
                    href={`/${slug}`}
                    className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm hover:gap-2.5 transition-all"
                >
                    {t('branch.viewLocation', 'View Location')}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>
        </div>
    );
}
