"use client";

import { useState } from "react";
import Accordion from "@/components/ui/Accordion";
import { useTranslation } from "@/i18n/LanguageContext";

export default function FAQTabs({ categories }) {
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState(categories[0].category);

    const activeCategoryData = categories.find((c) => c.category === activeTab);

    return (
        <div className="max-w-4xl mx-auto">
            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-10">
                {categories.map((cat, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveTab(cat.category)}
                        className={`px-6 py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${activeTab === cat.category
                            ? "bg-primary text-white shadow-md"
                            : "bg-white text-dark-300 hover:bg-primary-50 hover:text-primary border border-gray-200"
                            }`}
                    >
                        {t(`faq.cat.${index}.name`) || cat.category}
                    </button>
                ))}
            </div>

            {/* Accordion Content */}
            <div className="animate-fade-in" key={activeTab}>
                {activeCategoryData && (
                    <Accordion items={activeCategoryData.faqs} />
                )}
            </div>
        </div>
    );
}
