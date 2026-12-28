import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";

import "./ContactForm.css";

const INITIAL_FORM = {
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
};

export default function ContactForm() {
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [status, setStatus] = useState("");
    const [statusType, setStatusType] = useState("");
    const [isSending, setIsSending] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSending) return;

        const form = e.currentTarget;

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        setIsSending(true);
        setStatus("");
        setStatusType("");

        const templateParams = {
            from_name: formData.name.trim(),
            from_email: formData.email.trim(),
            company: formData.company.trim() || "Not provided",
            service: formData.service,
            budget: formData.budget || "Not specified",
            message: formData.message.trim(),

            project_title: "New Project Enquiry",
            category: "Website Contact Form",
            to_email: "hello.kryolt@gmail.com",
        };

        try {
            const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
            const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
            const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

            if (!serviceId || !templateId || !publicKey) {
                throw new Error("Email service configuration is missing.");
            }

            await emailjs.send(
                serviceId,
                templateId,
                templateParams,
                { publicKey }
            );

            setStatusType("success");
            setStatus(
                "Thank you! Your enquiry has been sent successfully. We'll get back to you soon."
            );

            setFormData(INITIAL_FORM);
            form.reset();

        } catch (error) {
            console.error("Contact form submission error:", error);

            setStatusType("error");
            setStatus(
                "We couldn't send your enquiry right now. Please try again or email hello@kryolt.com."
            );
        } finally {
            setIsSending(false);
        }
    };

    return (
        <MotionConfig reducedMotion="user">
            <section
                className="contact-form-section"
                id="contact-form"
                aria-labelledby="contact-form-heading"
            >
                <div className="contact-form-container">

                    <motion.div
                        className="contact-form-heading"
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.58,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <span className="contact-form-eyebrow">
                            PROJECT ENQUIRY
                        </span>

                        <h2 id="contact-form-heading">
                            Tell us about your <span>project.</span>
                        </h2>

                        <p>
                            Share a few details about what you're looking
                            to achieve. We'll take it from there.
                        </p>
                    </motion.div>

                    <motion.form
                        className="contact-form"
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, y: 26 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                            duration: 0.62,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <div className="contact-form-grid">

                            <div className="form-group">
                                <label htmlFor="name">Your Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email Address *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="company">
                                    Company / Business
                                </label>
                                <input
                                    type="text"
                                    id="company"
                                    name="company"
                                    placeholder="Your company name (optional)"
                                    autoComplete="organization"
                                    value={formData.company}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="service">
                                    Service Required *
                                </label>
                                <select
                                    id="service"
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select a service</option>
                                    <option value="Data Analytics & Business Intelligence">
                                        Data Analytics & Business Intelligence
                                    </option>
                                    <option value="Excel & MIS Reporting">
                                        Excel & MIS Reporting
                                    </option>
                                    <option value="Data Cleaning & Management">
                                        Data Cleaning & Management
                                    </option>
                                    <option value="Data & Workflow Automation">
                                        Data & Workflow Automation
                                    </option>
                                </select>
                            </div>

                            <div className="form-group full-width">
                                <label htmlFor="budget">
                                    Estimated Budget
                                </label>
                                <select
                                    id="budget"
                                    name="budget"
                                    value={formData.budget}
                                    onChange={handleChange}
                                >
                                    <option value="">
                                        Select your budget (optional)
                                    </option>
                                    <option value="Below ₹5,000">
                                        Below ₹5,000
                                    </option>
                                    <option value="₹5,000 – ₹15,000">
                                        ₹5,000 – ₹15,000
                                    </option>
                                    <option value="₹15,000 – ₹30,000">
                                        ₹15,000 – ₹30,000
                                    </option>
                                    <option value="₹30,000 – ₹50,000">
                                        ₹30,000 – ₹50,000
                                    </option>
                                    <option value="Above ₹50,000">
                                        Above ₹50,000
                                    </option>
                                    <option value="Not decided yet">
                                        Not decided yet
                                    </option>
                                </select>
                            </div>

                            <div className="form-group full-width">
                                <div className="form-label-row">
                                    <label htmlFor="message">
                                        Project Details *
                                    </label>

                                    <span className="form-char-count">
                                        {formData.message.length} / 2000
                                    </span>
                                </div>

                                <textarea
                                    id="message"
                                    name="message"
                                    rows={6}
                                    maxLength={2000}
                                    minLength={10}
                                    placeholder="Tell us about your project, requirements or the problem you want to solve..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {status && (
                            <div
                                className={`contact-form-notice ${statusType}`}
                                role={statusType === "error" ? "alert" : "status"}
                                aria-live="polite"
                            >
                                {statusType === "success" ? (
                                    <CheckCircle2 size={18} aria-hidden="true" />
                                ) : (
                                    <AlertCircle size={18} aria-hidden="true" />
                                )}

                                <span>{status}</span>
                            </div>
                        )}

                        <div className="contact-form-bottom">
                            <p>
                                * Required fields. We'll use these details
                                to understand your enquiry.
                            </p>

                            <button
                                type="submit"
                                className="contact-submit-btn"
                                disabled={isSending}
                            >
                                <span>
                                    {isSending ? "Sending..." : "Send Enquiry"}
                                </span>

                                {!isSending && (
                                    <ArrowUpRight
                                        size={18}
                                        aria-hidden="true"
                                    />
                                )}
                            </button>
                        </div>

                    </motion.form>
                </div>
            </section>
        </MotionConfig>
    );
}