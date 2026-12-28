import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, MotionConfig } from "framer-motion";

import {
    CheckCircle2,
    GraduationCap,
    Lightbulb,
    Users,
    Database,
    FileSpreadsheet,
    Workflow,
    ShieldCheck,
    BriefcaseBusiness,
    ClipboardCheck,
    MessageCircle,
    Sparkles,
    Send,
} from "lucide-react";

import "./CareersSections.css";

const benefits = [
    {
        icon: Lightbulb,
        title: "Learn by Doing",
        description:
            "Develop practical skills by contributing to real-world business data and analytics projects.",
    },
    {
        icon: Users,
        title: "Collaborative Work",
        description:
            "Exchange ideas, work collaboratively and learn through practical project experience.",
    },
    {
        icon: GraduationCap,
        title: "Grow Your Skills",
        description:
            "Strengthen your knowledge, build your portfolio and develop professional capabilities.",
    },
];

const opportunities = [
    {
        number: "01",
        icon: Database,
        title: "Data Analytics & Business Intelligence",
        description:
            "Work with business data to create meaningful insights, reports and interactive dashboards.",
        skills: ["Excel", "Power BI", "SQL", "Python"],
    },
    {
        number: "02",
        icon: FileSpreadsheet,
        title: "Excel & MIS Reporting",
        description:
            "Support business reporting through organized spreadsheets, MIS systems and dashboards.",
        skills: ["Advanced Excel", "MIS", "Pivot Tables", "Power Query"],
    },
    {
        number: "03",
        icon: Database,
        title: "Data Cleaning & Management",
        description:
            "Improve data accuracy through cleaning, organization and transformation.",
        skills: ["Data Cleaning", "Excel", "SQL", "Data Preparation"],
    },
    {
        number: "04",
        icon: Workflow,
        title: "Data & Workflow Automation",
        description:
            "Reduce repetitive manual work through practical reporting and workflow automation.",
        skills: ["Python", "Automation", "APIs", "AI Tools"],
    },
];

const applicants = [
    "Students interested in gaining practical experience.",
    "Freshers looking to build their professional portfolio.",
    "Skilled individuals with relevant project experience.",
    "Self-learners motivated to improve their skills.",
];

const process = [
    {
        number: "01",
        icon: ClipboardCheck,
        title: "Submit Your Profile",
        description:
            "Share your details, skills, experience and interests through our application form.",
    },
    {
        number: "02",
        icon: MessageCircle,
        title: "Profile Review",
        description:
            "We review submitted profiles and contact suitable candidates when relevant opportunities arise.",
    },
    {
        number: "03",
        icon: BriefcaseBusiness,
        title: "Explore Opportunities",
        description:
            "Suitable candidates may be considered for relevant project-based work or future openings.",
    },
];

const CareersSections = () => {
    const formRef = useRef(null);

    const [interest, setInterest] = useState("");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: "", message: "" });

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (loading || !formRef.current) return;

        const form = formRef.current;
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            setStatus({
                type: "error",
                message:
                    "Application service is temporarily unavailable. Please try again later.",
            });
            return;
        }

        setLoading(true);
        setStatus({ type: "", message: "" });

        try {
            await emailjs.sendForm(serviceId, templateId, form, { publicKey });

            setStatus({
                type: "success",
                message:
                    "Your profile has been submitted successfully! Thank you for your interest in KRYOLT.",
            });

            form.reset();
            setInterest("");
        } catch (error) {
            console.error("KRYOLT Careers application error:", error);
            setStatus({
                type: "error",
                message:
                    "Unable to submit your application right now. Please try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <MotionConfig reducedMotion="user">
            <div className="careers-sections">
                {/* INTRODUCTION */}
                <section className="careers-intro-section careers-section-space">
                    <div className="careers-sections-container">
                        <div className="careers-intro-layout">
                            <div>
                                <span className="careers-section-label">
                                    ABOUT OPPORTUNITIES
                                </span>
                                <h2>
                                    Build Your Future
                                    <span> With KRYOLT.</span>
                                </h2>
                            </div>

                            <p>
                                At KRYOLT, we believe in practical learning,
                                meaningful collaboration and continuous
                                improvement. We welcome motivated individuals who
                                want to develop their skills and contribute to
                                data-driven business solutions.
                            </p>
                        </div>
                    </div>
                </section>

                {/* BENEFITS */}
                <section className="careers-benefits-section careers-section-space">
                    <div className="careers-sections-container">
                        <div className="careers-section-heading">
                            <span className="careers-section-label">
                                WHY KRYOLT
                            </span>
                            <h2>
                                An Environment to
                                <span> Learn &amp; Grow.</span>
                            </h2>
                            <p>
                                Develop your capabilities through practical work,
                                collaboration and continuous learning.
                            </p>
                        </div>

                        <div className="careers-benefit-grid">
                            {benefits.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <motion.article
                                        className="careers-benefit-card"
                                        key={item.title}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.15 }}
                                        transition={{
                                            duration: 0.45,
                                            delay: index * 0.1,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                    >
                                        <div
                                            className="careers-section-icon"
                                            aria-hidden="true"
                                        >
                                            <Icon />
                                        </div>
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </motion.article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* OPPORTUNITIES */}
                <section
                    className="careers-opportunities-section careers-section-space"
                    id="careers-opportunities"
                >
                    <div className="careers-sections-container">
                        <div className="careers-section-heading">
                            <span className="careers-section-label">
                                AREAS OF INTEREST
                            </span>
                            <h2>
                                Explore Your
                                <span> Skills &amp; Interests.</span>
                            </h2>
                            <p>
                                Discover the areas where you can contribute,
                                develop your skills and gain practical
                                experience.
                            </p>
                        </div>

                        <div className="careers-opportunity-grid">
                            {opportunities.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <motion.article
                                        className="careers-opportunity-card"
                                        key={item.number}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.15 }}
                                        transition={{
                                            duration: 0.42,
                                            delay: index * 0.08,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                    >
                                        <div className="careers-opportunity-top">
                                            <div
                                                className="careers-section-icon"
                                                aria-hidden="true"
                                            >
                                                <Icon />
                                            </div>
                                            <span>{item.number}</span>
                                        </div>

                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>

                                        <div className="careers-skill-tags">
                                            {item.skills.map((skill) => (
                                                <span key={skill}>{skill}</span>
                                            ))}
                                        </div>
                                    </motion.article>
                                );
                            })}
                        </div>

                        <div className="careers-opportunity-note">
                            <Sparkles size={17} aria-hidden="true" />
                            <p>
                                These are areas of interest, not currently
                                advertised vacancies. Future opportunities may
                                be shared separately.
                            </p>
                        </div>
                    </div>
                </section>

                {/* WHO CAN APPLY */}
                <section className="careers-who-section careers-section-space">
                    <div className="careers-sections-container">
                        <div className="careers-who-layout">
                            <div className="careers-section-heading">
                                <span className="careers-section-label">
                                    WHO CAN APPLY
                                </span>
                                <h2>
                                    Your Skills Matter.
                                    <span> Your Journey Starts Here.</span>
                                </h2>
                                <p>
                                    We welcome individuals from different
                                    learning backgrounds who are serious about
                                    developing their professional capabilities.
                                </p>
                            </div>

                            <div className="careers-who-list">
                                {applicants.map((item) => (
                                    <div key={item}>
                                        <CheckCircle2
                                            size={20}
                                            aria-hidden="true"
                                        />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* APPLICATION PROCESS */}
                <section className="careers-process-section careers-section-space">
                    <div className="careers-sections-container">
                        <div className="careers-section-heading">
                            <span className="careers-section-label">
                                HOW IT WORKS
                            </span>
                            <h2>
                                A Simple Application
                                <span> Process.</span>
                            </h2>
                            <p>
                                Here is how your profile moves through our
                                consideration process.
                            </p>
                        </div>

                        <div className="careers-process-grid">
                            {process.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <motion.article
                                        className="careers-process-card"
                                        key={item.number}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.15 }}
                                        transition={{
                                            duration: 0.42,
                                            delay: index * 0.1,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                    >
                                        <div className="careers-process-number">
                                            {item.number}
                                        </div>
                                        <div
                                            className="careers-section-icon"
                                            aria-hidden="true"
                                        >
                                            <Icon />
                                        </div>
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </motion.article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* APPLICATION FORM */}
                <section
                    className="careers-application-section careers-section-space"
                    id="careers-application"
                >
                    <div className="careers-sections-container">
                        <div className="careers-application-layout">
                            <div className="careers-application-info">
                                <span className="careers-section-label">
                                    JOIN OUR NETWORK
                                </span>

                                <h2>
                                    Let&apos;s Build
                                    <span> Something Together.</span>
                                </h2>

                                <p>
                                    Tell us about yourself, your skills and
                                    your interests. Submit your profile to be
                                    considered for relevant future
                                    opportunities.
                                </p>

                                <div className="careers-application-points">
                                    <div>
                                        <CheckCircle2 aria-hidden="true" />
                                        <span>
                                            Share your skills and experience
                                        </span>
                                    </div>
                                    <div>
                                        <CheckCircle2 aria-hidden="true" />
                                        <span>Tell us about your interests</span>
                                    </div>
                                    <div>
                                        <CheckCircle2 aria-hidden="true" />
                                        <span>
                                            Get considered for relevant
                                            opportunities
                                        </span>
                                    </div>
                                </div>

                                <div className="careers-disclaimer">
                                    <ShieldCheck size={19} aria-hidden="true" />
                                    <p>
                                        Submitting your profile does not
                                        guarantee employment, internship or
                                        project allocation. If your profile is
                                        suitable, our team may contact you for
                                        further details or request your resume
                                        through WhatsApp.
                                    </p>
                                </div>
                            </div>

                            {/* SIMPLE APPLICATION FORM */}
                            <form
                                className="careers-form"
                                ref={formRef}
                                onSubmit={handleSubmit}
                            >
                                <div className="careers-form-heading">
                                    <h3>Submit Your Profile</h3>
                                    <p>Fill in your details to get started.</p>
                                </div>

                                <input
                                    type="hidden"
                                    name="project_title"
                                    value="Careers Application"
                                    readOnly
                                />
                                <input
                                    type="hidden"
                                    name="category"
                                    value="Career Application"
                                    readOnly
                                />
                                <input
                                    type="hidden"
                                    name="company"
                                    value="KRYOLT Careers"
                                    readOnly
                                />
                                <input
                                    type="hidden"
                                    name="budget"
                                    value="Not Applicable"
                                    readOnly
                                />

                                <div className="careers-form-grid">
                                    <div className="careers-form-group">
                                        <label htmlFor="career-name">
                                            Full Name *
                                        </label>
                                        <input
                                            id="career-name"
                                            type="text"
                                            name="from_name"
                                            placeholder="Enter your full name"
                                            autoComplete="name"
                                            minLength={2}
                                            maxLength={100}
                                            required
                                        />
                                    </div>

                                    <div className="careers-form-group">
                                        <label htmlFor="career-email">
                                            Email Address *
                                        </label>
                                        <input
                                            id="career-email"
                                            type="email"
                                            name="from_email"
                                            placeholder="Enter your email address"
                                            autoComplete="email"
                                            required
                                        />
                                    </div>

                                    <div className="careers-form-group">
                                        <label htmlFor="career-phone">
                                            Phone Number *
                                        </label>
                                        <input
                                            id="career-phone"
                                            type="tel"
                                            name="phone"
                                            placeholder="Enter your phone number"
                                            autoComplete="tel"
                                            pattern="[0-9+\-\s()]{10,15}"
                                            title="Please enter a valid phone number."
                                            required
                                        />
                                    </div>

                                    <div className="careers-form-group">
                                        <label htmlFor="career-interest">
                                            Area of Interest *
                                        </label>
                                        <select
                                            id="career-interest"
                                            name="message_interest"
                                            value={interest}
                                            onChange={(e) =>
                                                setInterest(e.target.value)
                                            }
                                            required
                                        >
                                            <option value="" disabled>
                                                Select an area
                                            </option>
                                            <option value="Data Analytics & Business Intelligence">
                                                Data Analytics &amp; Business
                                                Intelligence
                                            </option>
                                            <option value="Excel & MIS Reporting">
                                                Excel &amp; MIS Reporting
                                            </option>
                                            <option value="Data Cleaning & Management">
                                                Data Cleaning &amp; Management
                                            </option>
                                            <option value="Data & Workflow Automation">
                                                Data &amp; Workflow Automation
                                            </option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>

                                    <div className="careers-form-group">
                                        <label htmlFor="career-experience">
                                            Experience Level *
                                        </label>
                                        <select
                                            id="career-experience"
                                            name="experience_level"
                                            defaultValue=""
                                            required
                                        >
                                            <option value="" disabled>
                                                Select experience
                                            </option>
                                            <option value="Student">
                                                Student
                                            </option>
                                            <option value="Fresher">
                                                Fresher
                                            </option>
                                            <option value="Less than 1 year">
                                                Less than 1 year
                                            </option>
                                            <option value="1-2 years">
                                                1–2 years
                                            </option>
                                            <option value="2+ years">
                                                2+ years
                                            </option>
                                        </select>
                                    </div>

                                    <div className="careers-form-group">
                                        <label htmlFor="career-portfolio">
                                            Portfolio / LinkedIn{" "}
                                            <span>(Optional)</span>
                                        </label>
                                        <input
                                            id="career-portfolio"
                                            type="url"
                                            name="portfolio"
                                            placeholder="https://..."
                                        />
                                    </div>

                                    <div className="careers-form-group careers-form-full">
                                        <label htmlFor="career-message">
                                            Tell Us About Yourself *
                                        </label>
                                        <textarea
                                            id="career-message"
                                            name="message"
                                            placeholder="Share your skills, experience and what you would like to work on..."
                                            rows={5}
                                            minLength={10}
                                            maxLength={2000}
                                            required
                                        />
                                    </div>
                                </div>

                                {status.message && (
                                    <div
                                        className={`careers-form-status ${status.type}`}
                                        role="alert"
                                        aria-live="polite"
                                    >
                                        {status.type === "success" ? (
                                            <CheckCircle2
                                                size={19}
                                                aria-hidden="true"
                                            />
                                        ) : (
                                            <ShieldCheck
                                                size={19}
                                                aria-hidden="true"
                                            />
                                        )}
                                        <span>{status.message}</span>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="careers-submit-btn"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        "Submitting..."
                                    ) : (
                                        <>
                                            <span>Submit Application</span>
                                            <Send size={17} aria-hidden="true" />
                                        </>
                                    )}
                                </button>

                                <span className="careers-form-privacy">
                                    Your information will be used only for
                                    application and opportunity-related
                                    communication.
                                </span>
                            </form>
                        </div>
                    </div>
                </section>
            </div>
        </MotionConfig>
    );
};

export default CareersSections;