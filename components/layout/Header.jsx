"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "@/i18n/LanguageContext";

const navItems = [
    { label: "Home", labelKey: "nav.home", href: "/" },
    { label: "About Us", labelKey: "nav.about", href: "/about-best-child-development-center-ahmedabad" },
    {
        label: "Services",
        labelKey: "nav.services",
        href: "/services-best-child-development-center-ahmedabad",
        dropdown: [
            { label: "Speech Therapy", labelKey: "service.best-speech-therapy-center-ahmedabad.name", href: "/services/best-speech-therapy-center-ahmedabad" },
            { label: "ABA Therapy", labelKey: "service.best-aba-therapy-center-ahmedabad.name", href: "/services/best-aba-therapy-center-ahmedabad" },
            { label: "Autism", labelKey: "service.best-autism-center-ahmedabad.name", href: "/services/best-autism-center-ahmedabad" },
            { label: "Hyperactive Child", labelKey: "service.best-hyperactive-child-center-ahmedabad.name", href: "/services/best-hyperactive-child-center-ahmedabad" },
            { label: "Delayed Development", labelKey: "service.best-delayed-development-center-ahmedabad.name", href: "/services/best-delayed-development-center-ahmedabad" },
            { label: "Seating Problem", labelKey: "service.best-seating-problem-center-ahmedabad.name", href: "/services/best-seating-problem-center-ahmedabad" },
            { label: "Daily Learning Activity", labelKey: "service.best-daily-learning-activity-center-ahmedabad.name", href: "/services/best-daily-learning-activity-center-ahmedabad" },
            { label: "Attention Disorder", labelKey: "service.best-attention-disorder-center-ahmedabad.name", href: "/services/best-attention-disorder-center-ahmedabad" },
            { label: "Inferiority Complex", labelKey: "service.best-inferiority-complex-center-ahmedabad.name", href: "/services/best-inferiority-complex-center-ahmedabad" },
            { label: "Special Education", labelKey: "service.best-special-education-center-ahmedabad.name", href: "/services/best-special-education-center-ahmedabad" },
            { label: "Fine Motor Skills", labelKey: "service.best-fine-motor-skills-center-ahmedabad.name", href: "/services/best-fine-motor-skills-center-ahmedabad" },
            { label: "Eye Coordination", labelKey: "service.best-eye-coordination-center-ahmedabad.name", href: "/services/best-eye-coordination-center-ahmedabad" },
        ],
    },
    { label: "Our Students", labelKey: "nav.students", href: "/students-best-child-development-center-ahmedabad" },
    { label: "Feedback", labelKey: "nav.feedback", href: "/feedback-best-child-development-center-ahmedabad" },
    { label: "Blog", labelKey: "nav.blog", href: "/our-blog-best-child-development-center-ahmedabad" },
    { label: "FAQs", labelKey: "nav.faq", href: "/our-faqs-on-best-child-development-center-ahmedabad" },
    {
        label: "Branches",
        labelKey: "nav.branches",
        href: "#",
        dropdown: [
            { label: "South Bopal", labelKey: "branch.bopal.name", href: "/contact-best-child-development-center-ahmedabad" },
            { label: "Shela", labelKey: "branch.shela.name", href: "/contact-shela-best-child-development-center-ahmedabad" },
            { label: "Sanand", labelKey: "branch.sanand.name", href: "/contact-sanand-best-child-development-center-ahmedabad" },
        ],
    },
];

export default function Header() {
    const { lang, toggleLanguage, t } = useTranslation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [isMobileMenuOpen]);

    const toggleDropdown = (index) => {
        setOpenDropdown(openDropdown === index ? null : index);
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? "bg-white/95 backdrop-blur-md shadow-nav"
                : "bg-transparent"
                }`}
        >
            <div className="container mx-auto px-4 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 flex-shrink-0">
                        <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                            <span className="text-white font-heading font-bold text-lg">K</span>
                        </div>
                        <div>
                            <span className={`font-heading font-bold text-lg leading-tight block ${isScrolled ? 'text-primary' : 'text-primary'}`}>
                                Kocoon Junior
                            </span>
                            <span className={`text-[10px] font-medium leading-tight block ${isScrolled ? 'text-dark-300' : 'text-dark-300'}`}>
                                Child Development Center
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navItems.map((item, index) => (
                            <div key={index} className="relative group">
                                {item.dropdown ? (
                                    <>
                                        <button
                                            className="nav-link px-3 py-2 flex items-center gap-1"
                                            onMouseEnter={() => setOpenDropdown(index)}
                                            onMouseLeave={() => setOpenDropdown(null)}
                                        >
                                            {t(item.labelKey) || item.label}
                                            <svg className="w-3 h-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                        <div
                                            className={`absolute top-full left-0 mt-1 bg-white rounded-xl shadow-glass-lg border border-gray-100 py-2 min-w-[220px] transition-all duration-200 ${openDropdown === index
                                                ? "opacity-100 visible translate-y-0"
                                                : "opacity-0 invisible -translate-y-2"
                                                }`}
                                            onMouseEnter={() => setOpenDropdown(index)}
                                            onMouseLeave={() => setOpenDropdown(null)}
                                        >
                                            {item.dropdown.map((subItem, subIndex) => (
                                                <Link
                                                    key={subIndex}
                                                    href={subItem.href}
                                                    className="block px-4 py-2.5 text-sm text-dark-400 hover:text-primary hover:bg-primary-50 transition-colors"
                                                >
                                                    {subItem.label}
                                                </Link>
                                            ))}
                                        </div>
                                    </>
                                ) : (
                                    <Link href={item.href} className="nav-link px-3 py-2 block">
                                        {t(item.labelKey) || item.label}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Desktop CTA + Language Toggle */}
                    <div className="hidden lg:flex items-center gap-3">
                        <button
                            onClick={toggleLanguage}
                            className="text-xs font-semibold px-3 py-1.5 rounded-full border border-primary-200 text-primary hover:bg-primary-50 transition-colors"
                        >
                            {lang === 'en' ? 'हिन्दी' : 'English'}
                        </button>
                        <a
                            href="tel:+917600181034"
                            className="gradient-btn text-sm !px-5 !py-2.5"
                        >
                            {t("nav.cta")}
                        </a>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        className="lg:hidden flex flex-col gap-1.5 p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className={`w-6 h-0.5 bg-dark transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`w-6 h-0.5 bg-dark transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
                        <span className={`w-6 h-0.5 bg-dark transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                    </button>
                </div>
            </div>

            {/* Mobile Drawer */}
            <div
                className={`fixed inset-0 top-16 bg-white z-40 transition-transform duration-300 lg:hidden ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <nav className="flex flex-col p-6 gap-1 overflow-y-auto max-h-[calc(100vh-4rem)]">
                    {navItems.map((item, index) => (
                        <div key={index}>
                            {item.dropdown ? (
                                <>
                                    <button
                                        className="w-full flex items-center justify-between py-3 text-dark font-medium border-b border-gray-100"
                                        onClick={() => toggleDropdown(index)}
                                    >
                                        {t(item.labelKey) || item.label}
                                        <svg
                                            className={`w-4 h-4 transition-transform ${openDropdown === index ? 'rotate-180' : ''}`}
                                            fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${openDropdown === index ? 'max-h-96' : 'max-h-0'}`}>
                                        {item.dropdown.map((subItem, subIndex) => (
                                            <Link
                                                key={subIndex}
                                                href={subItem.href}
                                                className="block py-2.5 pl-4 text-sm text-dark-400 hover:text-primary"
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                {subItem.label}
                                            </Link>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <Link
                                    href={item.href}
                                    className="block py-3 text-dark font-medium border-b border-gray-100"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {t(item.labelKey) || item.label}
                                </Link>
                            )}
                        </div>
                    ))}

                    <div className="mt-6 flex flex-col gap-3">
                        <button
                            onClick={toggleLanguage}
                            className="text-sm font-semibold px-4 py-2 rounded-full border border-primary-200 text-primary"
                        >
                            {lang === 'en' ? 'हिन्दी' : 'English'}
                        </button>
                        <a href="tel:+917600181034" className="gradient-btn text-center text-sm">
                            {t("nav.cta")}
                        </a>
                    </div>
                </nav>
            </div>

            {/* Mobile Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/20 z-30 lg:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}
        </header>
    );
}
