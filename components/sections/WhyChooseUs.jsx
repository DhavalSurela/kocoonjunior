"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import { useTranslation } from "@/i18n/LanguageContext";

const reasons = [
    {
        icon: "🎓",
        title: "Experienced & Certified Team",
        titleKey: "home.why.reason1.title",
        description: "Our team of therapists brings 10+ years of expertise in child development, ensuring the highest quality care for your child.",
        descriptionKey: "home.why.reason1.desc",
        color: "bg-primary-50 text-primary",
    },
    {
        icon: "🔬",
        title: "Evidence-Based Therapies",
        titleKey: "home.why.reason2.title",
        description: "We use scientifically proven methods including ABA, speech therapy, and occupational therapy tailored to each child's needs.",
        descriptionKey: "home.why.reason2.desc",
        color: "bg-secondary-50 text-secondary",
    },
    {
        icon: "👶",
        title: "Personalized Treatment Plans",
        titleKey: "home.why.reason3.title",
        description: "Every child is unique. We create customized therapy plans based on thorough assessments and individual goals.",
        descriptionKey: "home.why.reason3.desc",
        color: "bg-accent-50 text-accent",
    },
    {
        icon: "👨‍👩‍👧",
        title: "Parent Counseling & Support",
        titleKey: "home.why.reason4.title",
        description: "We believe parents are key partners. We provide guidance, resources, and support throughout your child's journey.",
        descriptionKey: "home.why.reason4.desc",
        color: "bg-primary-50 text-primary",
    },
    {
        icon: "📍",
        title: "3 Convenient Locations",
        titleKey: "home.why.reason5.title",
        description: "Visit us at South Bopal, Shela, or Sanand — all conveniently located in Ahmedabad for easy access.",
        descriptionKey: "home.why.reason5.desc",
        color: "bg-secondary-50 text-secondary",
    },
    {
        icon: "⭐",
        title: "5.0 Star Google Rating",
        titleKey: "home.why.reason6.title",
        description: "Rated 5 stars by 2000+ parents on Google. Our commitment to excellence speaks through our results.",
        descriptionKey: "home.why.reason6.desc",
        color: "bg-accent-50 text-accent",
    },
];

export default function WhyChooseUs({ className = "" }) {
    const { t } = useTranslation();

    return (
        <section className={`section-padding bg-gradient-surface ${className}`}>
            <div className="container mx-auto px-4 lg:px-8">
                <SectionHeading
                    titleKey="home.why.title"
                    subtitleKey="home.why.subtitle"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {reasons.map((reason, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-gray-100 hover:shadow-card transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className={`w-14 h-14 rounded-xl ${reason.color} flex items-center justify-center mb-4`}>
                                <span className="text-2xl">{reason.icon}</span>
                            </div>
                            <h3 className="font-heading font-semibold text-lg text-dark mb-2">
                                {t(reason.titleKey, reason.title)}
                            </h3>
                            <p className="text-dark-300 text-sm leading-relaxed">
                                {t(reason.descriptionKey, reason.description)}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
