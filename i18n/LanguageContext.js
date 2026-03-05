"use client";
import { createContext, useContext, useState, useEffect } from "react";
import en from "./en.json";
import hi from "./hi.json";

const translations = { en, hi };

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState("en");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const saved = localStorage.getItem("lang");
        if (saved) {
            setLang(saved);
            document.documentElement.lang = saved;
        }
    }, []);

    const toggleLanguage = () => {
        const next = lang === "en" ? "hi" : "en";
        setLang(next);
        localStorage.setItem("lang", next);
        document.documentElement.lang = next;
    };

    const t = (key) => translations[lang]?.[key] || translations["en"]?.[key] || key;

    return (
        <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
            <div style={{ visibility: mounted ? 'visible' : 'hidden' }}>
                {children}
            </div>
        </LanguageContext.Provider>
    );
}

export const useTranslation = () => useContext(LanguageContext);
