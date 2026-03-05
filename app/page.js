import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/sections/Hero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import BranchCard from "@/components/sections/BranchCard";
import CTABanner from "@/components/sections/CTABanner";
import TestimonialSlider from "@/components/ui/TestimonialSlider";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import TransText from "@/components/ui/TransText";

// Data
import { services } from "@/data/services";
import { branches } from "@/data/branches";
import { testimonials } from "@/data/testimonials";

import { generatePageMeta } from "@/lib/seo";
import { localBusinessSchema, breadcrumbSchema, renderSchema } from "@/lib/schema";

export const metadata = generatePageMeta({
    title: "Expert Child Development Services in Ahmedabad | Kocoon Junior",
    description: "Kocoon Junior offers Speech Therapy, ABA Therapy, Autism support & child development services in Ahmedabad. 2000+ parents trust us. Book a free consultation.",
    path: "/",
});

export default function Home() {
    const heroStats = [
        { value: "2000+", label: "Benefited Parents", labelKey: "stats.parents" },
        { value: "3", label: "Centers in Ahmedabad", labelKey: "stats.centers" },
        { value: "5.0★", label: "Google Rating", labelKey: "stats.rating" },
    ];

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderSchema(localBusinessSchema()) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderSchema(breadcrumbSchema([{ name: "Home", path: "/" }])) }} />

            {/* 1. Hero Section */}
            <Hero
                title="Expert Child Development Services in Ahmedabad"
                titleKey="hero.title"
                subtitle="Speech Therapy, ABA Therapy & comprehensive child development support. Trusted by 2000+ parents across 3 centers to help children reach their full potential."
                subtitleKey="hero.subtitle"
                ctaText="Book a Free Consultation"
                ctaTextKey="hero.cta"
                ctaHref="tel:+917600181034"
                stats={heroStats}
            />

            {/* 2. Early Intervention Highlight */}
            <section className="py-12 bg-white -mt-10 relative z-20">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="glass-card-solid p-6 md:p-8 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-6 md:gap-10">
                        <div className="flex-shrink-0 bg-accent-50 text-accent w-16 h-16 rounded-2xl flex items-center justify-center">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="font-heading font-bold text-xl text-dark mb-2">
                                <TransText textKey="home.early.title" fallback="Why Early Intervention Matters" />
                            </h3>
                            <p className="text-dark-300 text-sm md:text-base leading-relaxed">
                                <TransText textKey="home.early.desc" fallback="The first 5 years of life are critical for brain development. Early identification and targeted therapy can significantly improve your child's communication, learning, and social skills for a lifetime." />
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. About Snippet */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        {/* Image placeholder - normally use next/image */}
                        <div className="lg:w-1/2 relative">
                            <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-card relative">
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary-100 to-accent-100" />
                                {/* Fallback pattern since we don't have an image yet */}
                                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                                <div className="absolute inset-0 flex items-center justify-center text-primary-700 font-heading font-bold text-2xl text-center px-8">
                                    <TransText textKey="home.about.badge" fallback="Nurturing Growth, Fostering Independence" />
                                </div>
                            </div>
                            {/* Decorative elements */}
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary rounded-full blur-3xl opacity-30 -z-10" />
                            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary rounded-full blur-3xl opacity-20 -z-10" />
                        </div>

                        <div className="lg:w-1/2">
                            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-6">
                                <TransText textKey="home.about.title" fallback="Welcome to Kocoon Junior" />
                            </h2>
                            <div className="flex gap-1.5 mb-6">
                                <span className="w-8 h-1 rounded-full bg-primary" />
                                <span className="w-3 h-1 rounded-full bg-secondary" />
                                <span className="w-3 h-1 rounded-full bg-accent" />
                            </div>
                            <p className="text-dark-300 text-base md:text-lg leading-relaxed mb-6">
                                <TransText textKey="home.about.p1" fallback="At Kocoon Junior, we believe every child has unique potential waiting to be unlocked. We are Ahmedabad's premier child development center, dedicated to providing evidence-based therapies in a warm, supportive, and playful environment." />
                            </p>
                            <p className="text-dark-300 text-base md:text-lg leading-relaxed mb-8">
                                <TransText textKey="home.about.p2" fallback="Our multi-disciplinary team of certified speech therapists, behavior analysts, and special educators work collaboratively with parents to create a holistic developmental path tailored specifically for your child." />
                            </p>
                            <Button href="/about-best-child-development-center-ahmedabad" variant="primary">
                                <TransText textKey="home.about.cta" fallback="Discover Our Story" />
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Services Grid (Top 6) */}
            <section className="section-padding bg-surface">
                <div className="container mx-auto px-4 lg:px-8">
                    <SectionHeading
                        title="Our Specialized Therapies"
                        titleKey="home.services.title"
                        subtitle="Comprehensive care tailored to your child's unique developmental needs, delivered by certified experts."
                        subtitleKey="home.services.subtitle"
                    />

                    <ServicesGrid services={services} limit={6} className="mb-10" />

                    <div className="text-center mt-12">
                        <Button href="/services-best-child-development-center-ahmedabad" variant="outline" className="!border-primary !text-primary hover:!bg-primary hover:!text-white">
                            <TransText textKey="home.services.cta" fallback="View All 12 Services" />
                        </Button>
                    </div>
                </div>
            </section>

            {/* 5. Why Choose Us (Trust Signals) */}
            <WhyChooseUs />

            {/* 6. Testimonials Slider */}
            <section className="section-padding bg-white overflow-hidden">
                <div className="container mx-auto px-4 lg:px-8">
                    <SectionHeading
                        title="Stories of Progress"
                        titleKey="home.testimonials.title"
                        subtitle="Read what over 2000+ parents have to say about their child's journey at Kocoon Junior."
                        subtitleKey="home.testimonials.subtitle"
                    />
                    <TestimonialSlider testimonials={testimonials} />
                </div>
            </section>

            {/* 7. Branches / Locations */}
            <section className="section-padding bg-surface">
                <div className="container mx-auto px-4 lg:px-8">
                    <SectionHeading
                        title="3 Convenient Locations in Ahmedabad"
                        titleKey="home.branches.title"
                        subtitle="Find exceptional care close to home. State-of-the-art facilities designed for pediatric therapy."
                        subtitleKey="home.branches.subtitle"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {branches.map((branch, index) => (
                            <BranchCard
                                key={index}
                                name={branch.name}
                                nameKey={branch.nameKey}
                                address={branch.address}
                                addressKey={branch.addressKey}
                                phone={branch.phone}
                                slug={branch.slug}
                                mapEmbedUrl={branch.mapEmbed}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. CTA Banner */}
            <CTABanner
                titleKey="cta.banner.title"
                subtitleKey="cta.banner.subtitle"
                ctaTextKey="cta.banner.btn1"
            />
        </>
    );
}
