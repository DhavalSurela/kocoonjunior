export function generatePageMeta({ title, description, path, image }) {
    const baseUrl = "https://www.kocoonjunior.com";
    const url = `${baseUrl}${path}`;
    const defaultImage = `${baseUrl}/images/og-default.jpg`; // Ensure this image exists eventually

    return {
        title,
        description,
        metadataBase: new URL(baseUrl),
        alternates: {
            canonical: url,
        },
        openGraph: {
            title,
            description,
            url,
            siteName: "Kocoon Junior",
            images: [
                {
                    url: image || defaultImage,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
            locale: "en_IN",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image || defaultImage],
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
    };
}
