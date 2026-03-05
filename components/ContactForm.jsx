"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        parentName: "",
        phone: "",
        email: "",
        childAge: "",
        service: "",
        message: "",
        botcheck: "", // Honeypot
    });

    const [status, setStatus] = useState({ type: null, message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Honeypot check
        if (formData.botcheck) {
            console.log("Bot detected");
            return;
        }

        // Basic Validation
        if (!formData.parentName || !formData.phone) {
            setStatus({ type: "error", message: "Please fill in all required fields." });
            return;
        }

        const phoneRegex = /^[0-9+\s\-]{10,15}$/;
        if (!phoneRegex.test(formData.phone)) {
            setStatus({ type: "error", message: "Please enter a valid phone number." });
            return;
        }

        if (formData.email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                setStatus({ type: "error", message: "Please enter a valid email address." });
                return;
            }
        }

        setIsSubmitting(true);
        setStatus({ type: null, message: "" });

        // Simulate API call for static export
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            setStatus({ type: "success", message: "Thank you! Your message has been sent successfully. Our team will contact you shortly." });
            setFormData({
                parentName: "",
                phone: "",
                email: "",
                childAge: "",
                service: "",
                message: "",
                botcheck: "",
            });
        } catch (error) {
            setStatus({ type: "error", message: "Something went wrong. Please try again later." });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl p-8 shadow-card">
            <h3 className="font-heading font-bold text-2xl text-dark mb-6">
                Send us a Message
            </h3>

            {status.message && (
                <div className={`p-4 rounded-lg mb-6 text-sm font-medium ${status.type === "success" ? "bg-accent-50 text-accent-700 border border-accent-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                    }`}>
                    {status.message}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot hidden field */}
                <input
                    type="text"
                    name="botcheck"
                    className="hidden"
                    value={formData.botcheck}
                    onChange={handleChange}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="parentName" className="block text-sm font-medium text-dark-300 mb-1">
                            Parent Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="parentName"
                            name="parentName"
                            required
                            value={formData.parentName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                            placeholder="Enter your name"
                        />
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-dark-300 mb-1">
                            Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                            placeholder="e.g. +91 9876543210"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-dark-300 mb-1">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                            placeholder="Enter your email"
                        />
                    </div>
                    <div>
                        <label htmlFor="childAge" className="block text-sm font-medium text-dark-300 mb-1">
                            Child&apos;s Age
                        </label>
                        <input
                            type="text"
                            id="childAge"
                            name="childAge"
                            value={formData.childAge}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                            placeholder="e.g. 4 years"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="service" className="block text-sm font-medium text-dark-300 mb-1">
                        Service Interested In
                    </label>
                    <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-white"
                    >
                        <option value="">Select a service...</option>
                        <option value="Speech Therapy">Speech Therapy</option>
                        <option value="ABA Therapy">ABA Therapy</option>
                        <option value="Special Education">Special Education</option>
                        <option value="Occupational Therapy">Occupational/Motor Skills</option>
                        <option value="Autism Support">Autism Support</option>
                        <option value="General Consultation">General Consultation</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-dark-300 mb-1">
                        Looking for help with?
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                        placeholder="Tell us briefly about your child&apos;s needs..."
                    ></textarea>
                </div>

                <Button
                    type="submit"
                    variant="primary"
                    className="w-full py-4 text-lg mt-4 disabled:opacity-70"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Sending..." : "Request a Call Back"}
                </Button>
            </form>
        </div>
    );
}
