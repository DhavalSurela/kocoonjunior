import { Outfit, Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";
import "./globals.css";

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-outfit",
    display: "swap",
    weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
    weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
    title: "Expert Child Development Services in Ahmedabad | Kocoon Junior",
    description:
        "Kocoon Junior offers Speech Therapy, ABA Therapy, Autism support & child development services in Ahmedabad. 2000+ parents trust us. Book a free consultation.",
    icons: {
        icon: "/favicon.ico",
    },
};

import { LanguageProvider } from "@/i18n/LanguageContext";

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
            <body className="font-body">
                <LanguageProvider>
                    <Header />
                    <main className="pt-16 lg:pt-20">{children}</main>
                    <Footer />
                    <ChatbotWidget />
                </LanguageProvider>
            </body>
        </html>
    );
}
