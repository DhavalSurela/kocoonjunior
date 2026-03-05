"use client";
import { useTranslation } from "@/i18n/LanguageContext";

export default function TransText({ textKey, fallback }) {
    const { t } = useTranslation();
    return <>{t(textKey) || fallback}</>;
}
