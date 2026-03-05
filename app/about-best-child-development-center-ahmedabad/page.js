import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Counter from "@/components/ui/Counter";
import CTABanner from "@/components/sections/CTABanner";
import TransText from "@/components/ui/TransText";

import { generatePageMeta } from "@/lib/seo";
import { localBusinessSchema, breadcrumbSchema, renderSchema } from "@/lib/schema";

export const metadata = generatePageMeta({
    title: "About Kocoon Junior - Best Child Development Center in Ahmedabad",
    description: "Learn about Kocoon Junior's mission, experienced team & evidence-based approach to child development in Ahmedabad. 10+ years of transforming children's lives.",
    path: "/about-best-child-development-center-ahmedabad",
});

export default function AboutPage() {
    const jsonLd = localBusinessSchema();
    const breadcrumbLd = breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about-best-child-development-center-ahmedabad" },
    ]);
    const stats = [
        { target: 10, suffix: "+", label: "Years Experience", labelKey: "about.stats.experience" },
        { target: 2000, suffix: "+", label: "Children Helped", labelKey: "about.stats.children" },
        { target: 3, suffix: "", label: "Centers in Ahmedabad", labelKey: "about.stats.centers" },
        { target: 50, suffix: "+", label: "Professionals", labelKey: "about.stats.professionals" },
    ];

    const approaches = [
        {
            title: "Comprehensive Assessment",
            titleKey: "about.approach.step1.title",
            desc: "We begin with a thorough evaluation of your child's developmental needs using standardized tools and clinical observation.",
            descKey: "about.approach.step1.desc",
        },
        {
            title: "Individualized Plan",
            titleKey: "about.approach.step2.title",
            desc: "Based on the assessment, our multidisciplinary team creates a customized, goal-oriented therapy plan.",
            descKey: "about.approach.step2.desc",
        },
        {
            title: "Evidence-Based Therapy",
            titleKey: "about.approach.step3.title",
            desc: "We deliver engaging, play-based therapies using scientifically proven methods like ABA and specialized speech therapy.",
            descKey: "about.approach.step3.desc",
        },
        {
            title: "Continuous Review",
            titleKey: "about.approach.step4.title",
            desc: "We track progress rigorously, adjust the plan as your child grows, and continuously educate and support parents.",
            descKey: "about.approach.step4.desc",
        },
    ];

    const expertise = [
        { label: "Speech & Language Pathology", key: "service.best-speech-therapy-center-ahmedabad.name" },
        { label: "Applied Behavior Analysis (ABA)", key: "service.best-aba-therapy-center-ahmedabad.name" },
        { label: "Occupational Therapy", key: "about.expertise.ot" },
        { label: "Special Education", key: "service.best-special-education-center-ahmedabad.name" },
        { label: "Psychological Counseling", key: "about.expertise.counseling" },
        { label: "Early Childhood Intervention", key: "about.expertise.intervention" },
        { label: "Autism Spectrum Support", key: "service.best-autism-center-ahmedabad.name" },
        { label: "Behavioral Modification", key: "about.expertise.behavior" },
    ];

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderSchema(jsonLd) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderSchema(breadcrumbLd) }} />
            {/* 1. Hero Banner */}
            <section className="bg-gradient-primary py-20 lg:py-28 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5" />
                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center text-white">
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-up">
                        <TransText textKey="about.hero.title" fallback="About Kocoon Junior" />
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto animate-fade-up delay-100">
                        <TransText textKey="about.hero.subtitle" fallback="Ahmedabad's most trusted child development center, dedicated to helping every child unfold their unique potential." />
                    </p>
                </div>
            </section>

            {/* 2. Our Story & Mission/Vision */}
            <section className="section-padding bg-surface">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
                        {/* Left Col: Story */}
                        <div className="lg:w-1/2">
                            <SectionHeading
                                title="Our Story"
                                titleKey="about.story.title"
                                subtitle="Founded with a vision to provide world-class, accessible, and compassionate developmental care for children."
                                subtitleKey="about.story.subtitle"
                                align="left"
                            />
                            <div className="space-y-4 text-dark-300 text-base md:text-lg leading-relaxed">
                                <p>
                                    <TransText textKey="about.story.p1" fallback="Kocoon Junior began with a simple but powerful belief: that every child, regardless of their developmental challenges, deserves the opportunity to thrive, learn, and live a fulfilling life." />
                                </p>
                                <p>
                                    <TransText textKey="about.story.p2" fallback="Over the past decade, we have grown from a single clinic into a comprehensive network of three state-of-the-art centers across Ahmedabad (South Bopal, Shela, and Sanand). Our growth has been fueled by the trust of over 2,000 parents whose children's lives have been transformed through our therapies." />
                                </p>
                                <p>
                                    <TransText textKey="about.story.p3" fallback="We are not just a therapy center; we are a partner in your child's developmental journey." />
                                </p>
                            </div>
                        </div>

                        {/* Right Col: Mission & Vision Cards */}
                        <div className="lg:w-1/2 flex flex-col gap-6 w-full">
                            <div className="bg-white rounded-2xl p-8 shadow-card border-l-4 border-primary">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center text-primary text-2xl">
                                        🎯
                                    </div>
                                    <h3 className="font-heading font-bold text-2xl text-dark">
                                        <TransText textKey="about.mission.title" fallback="Our Mission" />
                                    </h3>
                                </div>
                                <p className="text-dark-300 text-lg leading-relaxed">
                                    <TransText textKey="about.mission.desc" fallback="To empower every child to reach their full developmental potential through evidence-based therapies, while providing unwavering support and guidance to their families." />
                                </p>
                            </div>

                            <div className="bg-white rounded-2xl p-8 shadow-card border-l-4 border-secondary">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-full bg-secondary-50 flex items-center justify-center text-secondary text-2xl">
                                        👁️
                                    </div>
                                    <h3 className="font-heading font-bold text-2xl text-dark">
                                        <TransText textKey="about.vision.title" fallback="Our Vision" />
                                    </h3>
                                </div>
                                <p className="text-dark-300 text-lg leading-relaxed">
                                    <TransText textKey="about.vision.desc" fallback="To be India's most trusted and innovative pediatric therapy network, setting the gold standard for holistic child development and early intervention." />
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Stats Counter */}
            <section className="py-16 bg-white border-y border-gray-100">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-gray-100">
                        {stats.map((stat, index) => (
                            <Counter
                                key={index}
                                end={stat.target}
                                suffix={stat.suffix}
                                label={stat.label}
                                labelKey={stat.labelKey}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Our Approach (Process Timeline) */}
            <section className="section-padding bg-surface">
                <div className="container mx-auto px-4 lg:px-8">
                    <SectionHeading
                        title="Our Proven Approach"
                        titleKey="about.approach.title"
                        subtitle="A systematic, child-centered methodology that guarantees measurable progress and holistic development."
                        subtitleKey="about.approach.subtitle"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                        {approaches.map((step, index) => (
                            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-card transition-shadow relative z-10">
                                <div className="text-6xl font-heading font-bold text-gray-50 absolute right-4 top-4 -z-10">
                                    0{index + 1}
                                </div>
                                <h3 className="font-heading font-bold text-xl text-primary mb-3 mt-4">
                                    {step.titleKey ? <TransText textKey={step.titleKey} fallback={step.title} /> : step.title}
                                </h3>
                                <p className="text-dark-300 text-sm leading-relaxed">
                                    {step.descKey ? <TransText textKey={step.descKey} fallback={step.desc} /> : step.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Team Expertise */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <h2 className="font-heading text-3xl md:text-4xl font-bold text-dark mb-4">
                            <TransText textKey="about.expertise.title" fallback="A Multidisciplinary Team of Experts" />
                        </h2>
                        <div className="w-16 h-1 bg-secondary mx-auto rounded-full mb-6" />
                        <p className="text-dark-300 text-lg leading-relaxed">
                            <TransText textKey="about.expertise.desc" fallback="Our strength lies in our collaborative team of over 50 certified professionals who work together to address every facet of your child's development under one roof." />
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {expertise.map((item, index) => (
                            <div key={index} className="bg-surface rounded-xl p-4 text-center border border-gray-100 flex items-center justify-center min-h-[80px]">
                                <span className="font-medium text-dark">
                                    <TransText textKey={item.key} fallback={item.label} />
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. CTA Banner */}
            <CTABanner
                titleKey="about.cta.title"
                subtitleKey="about.cta.subtitle"
            />
        </>
    );
}
