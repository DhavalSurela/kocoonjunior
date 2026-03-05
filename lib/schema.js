const SITE_URL = "https://www.kocoonjunior.com";

// Base LocalBusiness Schema (MedicalBusiness)
export function localBusinessSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        name: "Kocoon Junior Child Development Center",
        description: "Expert child development therapies including speech therapy, ABA therapy, occupational therapy, and special education in Ahmedabad.",
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        image: `${SITE_URL}/images/og-default.jpg`,
        telephone: "+917600181034",
        email: "info@kocoonjunior.com",
        address: {
            "@type": "PostalAddress",
            streetAddress: "Near South Bopal BRTS, South Bopal",
            addressLocality: "Ahmedabad",
            addressRegion: "Gujarat",
            postalCode: "380058",
            addressCountry: "IN"
        },
        aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "5.0",
            reviewCount: "508"
        },
        openingHoursSpecification: [
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                opens: "09:00",
                closes: "19:00"
            }
        ],
        sameAs: [
            "https://www.facebook.com/kocoonjunior",
            "https://www.instagram.com/kocoonjunior"
        ]
    };
}

// BreadcrumbList Schema
export function breadcrumbSchema(items) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: `${SITE_URL}${item.path}`
        }))
    };
}

// Service Schema
export function serviceSchema(serviceName, description, servicePath) {
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        name: serviceName,
        description: description,
        provider: {
            "@type": "MedicalBusiness",
            name: "Kocoon Junior"
        },
        url: `${SITE_URL}${servicePath}`
    };
}

// FAQPage Schema
export function faqSchema(faqs) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(faq => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer
            }
        }))
    };
}

// Generate the script tag string
export function renderSchema(schemaObject) {
    return JSON.stringify(schemaObject);
}
