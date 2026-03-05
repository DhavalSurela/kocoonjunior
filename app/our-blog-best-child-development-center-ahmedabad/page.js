"use client";

import Image from "next/image";
import Link from "next/link";
import CTABanner from "@/components/sections/CTABanner";
import { useTranslation } from "@/i18n/LanguageContext";

import { blogPosts, blogCategories as categories } from "@/data/blog";


export default function BlogLandingPage() {
    const { t } = useTranslation();

    return (
        <>
            {/* 1. Hero */}
            <section className="bg-gradient-secondary py-20 lg:py-28 relative overflow-hidden">
                <div className="absolute inset-0 bg-secondary/5" />
                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center text-white">
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-up">
                        {t('blog.hero.title', 'Our Blog & Resources')}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto animate-fade-up delay-100">
                        {t('blog.hero.subtitle', 'Expert insights, practical tips, and comprehensive guides for parents navigating their child\'s developmental journey.')}
                    </p>
                </div>
            </section>

            {/* 2. Blog Content Area */}
            <section className="section-padding bg-surface">
                <div className="container mx-auto px-4 lg:px-8">

                    {/* Categories Filter */}
                    <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-12">
                        {categories.map((cat, index) => (
                            <button
                                key={index}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${index === 0
                                    ? "bg-dark text-white shadow-sm"
                                    : "bg-white text-dark-300 border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                                    }`}
                            >
                                {t(cat.key, cat.name)}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts.map((post, index) => (
                            <article
                                key={index}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-card transition-all border border-gray-100 flex flex-col group cursor-pointer"
                            >
                                {/* Image Placeholder */}
                                <div className="h-48 bg-gray-100 relative overflow-hidden w-full">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-gray-200 to-gray-100 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                                        <span className="text-4xl opacity-20">📸</span>
                                    </div>
                                    {/* Category Badge */}
                                    <div className="absolute top-4 left-4 z-10">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${post.color}`}>
                                            {t(post.categoryKey, post.category)}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex items-center gap-2 text-xs text-dark-200 mb-3">
                                        <span>📅</span>
                                        <time>{t(post.dateKey, post.date)}</time>
                                    </div>

                                    <h3 className="font-heading font-bold text-xl text-dark mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                        {t(post.titleKey, post.title)}
                                    </h3>

                                    <p className="text-dark-300 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                                        {t(post.excerptKey, post.excerpt)}
                                    </p>

                                    <div className="mt-auto border-t border-gray-50 pt-4 flex items-center justify-between">
                                        <span className="text-primary font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                                            {t('blog.readArticle', 'Read Article')} <span>→</span>
                                        </span>
                                        <span className="text-xs text-dark-200 font-medium bg-surface px-2 py-1 rounded">5 {t('blog.minRead', 'min read')}</span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="mt-16 text-center">
                        <button className="px-8 py-3 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary-50 transition-colors">
                            {t('blog.loadMore', 'Load More Articles')}
                        </button>
                    </div>
                </div>
            </section>

            {/* 3. CTA Banner */}
            <CTABanner
                titleKey="blog.cta.title"
                subtitleKey="blog.cta.subtitle"
                ctaTextKey="common.consultExpert"
            />
        </>
    );
}
