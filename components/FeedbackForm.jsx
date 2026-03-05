"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { useTranslation } from "@/i18n/LanguageContext";

export default function FeedbackForm() {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        parentName: "",
        rating: 5,
        message: "",
        botcheck: "",
    });

    const [status, setStatus] = useState({ type: null, messageKey: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const setRating = (val) => {
        setFormData((prev) => ({ ...prev, rating: val }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.botcheck) return; // Honeypot

        if (!formData.parentName || !formData.message) {
            setStatus({ type: "error", messageKey: "feedback.form.required" });
            return;
        }

        setIsSubmitting(true);
        setStatus({ type: null, messageKey: "" });

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 800));
            setStatus({ type: "success", messageKey: "feedback.form.success" });
            setFormData({ parentName: "", rating: 5, message: "", botcheck: "" });
        } catch (error) {
            setStatus({ type: "error", messageKey: "feedback.form.error" });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl p-8 shadow-card border border-gray-100">
            <h3 className="font-heading font-bold text-2xl text-dark mb-2">
                {t('feedback.form.title', 'Share Your Experience')}
            </h3>
            <p className="text-dark-300 mb-6 text-sm">
                {t('feedback.form.subtitle', 'Your feedback helps us improve and helps other parents make informed decisions for their children.')}
            </p>

            {status.messageKey && (
                <div className={`p-4 rounded-lg mb-6 text-sm font-medium ${status.type === "success" ? "bg-accent-50 text-accent-700 border border-accent-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                    }`}>
                    {t(status.messageKey)}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <input
                    type="text"
                    name="botcheck"
                    className="hidden"
                    value={formData.botcheck}
                    onChange={handleChange}
                />

                <div>
                    <label htmlFor="parentName" className="block text-sm font-medium text-dark-300 mb-1">
                        {t('feedback.form.nameLabel', 'Your Name')} <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        id="parentName"
                        name="parentName"
                        required
                        value={formData.parentName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                        placeholder={t('feedback.form.placeholderName', 'e.g. Priya Shah')}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                        {t('feedback.form.ratingLabel', 'Your Rating')}
                    </label>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                onClick={() => setRating(star)}
                                className={`text-3xl transition-transform hover:scale-110 ${star <= formData.rating ? "text-secondary" : "text-gray-200"
                                    }`}
                            >
                                ★
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-dark-300 mb-1">
                        {t('feedback.form.messageLabel', 'Your Feedback')} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        required
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                        placeholder={t('feedback.form.placeholderMessage', "Tell us about your child's journey at Kocoon Junior...")}
                    ></textarea>
                </div>

                <Button
                    type="submit"
                    variant="primary"
                    className="w-full py-4 text-lg disabled:opacity-70"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? t('feedback.form.submitting', 'Submitting...') : t('feedback.form.submit', 'Submit Feedback')}
                </Button>
            </form>
        </div>
    );
}
