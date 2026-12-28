import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import emailjs from "@emailjs/browser";

import {
    ArrowLeft,
    ArrowUpRight,
    CheckCircle2,
    LoaderCircle,
    Clock3,
    BriefcaseBusiness,
    ShieldCheck,
    FlaskConical,
} from "lucide-react";

import {
    getProjectBySlug,
    projectCategories,
} from "../../data/projects";

import "./Booking.css";

export default function Booking() {
    const { slug } = useParams();
    const project = getProjectBySlug(slug);
    const isDevelopment = import.meta.env.DEV;

    const isAvailable =
        project &&
        ((isDevelopment && project.isTest === true) ||
            (project.isPublished === true &&
                project.isDemo !== true &&
                project.isTest !== true));

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        budget: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    if (!isAvailable) {
        return (
            <main className="booking-not-found">
                <h2>Project not available.</h2>
                <p>This project is not currently available for booking.</p>
                <Link to="/work">
                    <ArrowLeft size={17} aria-hidden="true" />
                    <span>Explore Projects</span>
                </Link>
            </main>
        );
    }

    const category = projectCategories.find(
        (item) => item.id === project.category
    );

    const isTestProject = isDevelopment && project.isTest === true;

    const bookingPrice =
        project.price?.amount != null
            ? `₹${Number(project.price.amount).toLocaleString("en-IN")}`
            : "Custom Quote";

    const bookingPriceLabel = project.price?.label || "Project pricing";

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setError("");

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            setLoading(false);
            setError(
                "Booking service is not configured yet. Please contact KRYOLT directly."
            );
            return;
        }

        const templateParams = {
            project_title: project.title,
            category: category?.title || "General",
            project_slug: project.slug,
            project_price: bookingPrice,
            project_delivery: project.deliveryTime || "To be discussed",
            from_name: form.name,
            from_email: form.email,
            phone: form.phone,
            company: form.company || "Not provided",
            budget: form.budget || "Not specified",
            message: form.message,
            project_url: `${window.location.origin}/work/project/${project.slug}`,
        };

        try {
            await emailjs.send(serviceId, templateId, templateParams, {
                publicKey,
            });

            setSubmitted(true);
            setForm({
                name: "",
                email: "",
                phone: "",
                company: "",
                budget: "",
                message: "",
            });
        } catch (err) {
            console.error("EmailJS Error:", err);
            setError("Your enquiry could not be sent. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // SUCCESS SCREEN
    if (submitted) {
        return (
            <main className="booking-success">
                <div className="booking-success-card">
                    <CheckCircle2 size={54} aria-hidden="true" />
                    <span>ENQUIRY RECEIVED</span>
                    <h1>Thank you!</h1>
                    <p>
                        Your project enquiry has been successfully submitted to
                        KRYOLT. We will review your requirements and get in
                        touch with you soon.
                    </p>
                    <div className="booking-success-project">
                        <span>SELECTED PROJECT</span>
                        <strong>{project.title}</strong>
                    </div>
                    <Link to={`/work/${project.category}`}>
                        <span>Explore More Projects</span>
                        <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="booking-page">
            <div className="booking-container">
                <Link
                    to={`/work/project/${project.slug}`}
                    className="booking-back"
                >
                    <ArrowLeft size={17} aria-hidden="true" />
                    <span>Back to Project</span>
                </Link>

                {/* PAGE HEADING */}
                <div className="booking-heading">
                    <span>
                        <span
                            className="booking-heading-dot"
                            aria-hidden="true"
                        />
                        START YOUR PROJECT WITH KRYOLT
                    </span>
                    <h1>
                        Let&apos;s get <span>started.</span>
                    </h1>
                    <p>
                        Share your requirements and we&apos;ll get in touch to
                        discuss the right solution for your business.
                    </p>
                </div>

                <div className="booking-layout">
                    {/* BOOKING FORM */}
                    <section
                        className="booking-form-card"
                        aria-labelledby="booking-form-title"
                    >
                        <div className="booking-form-heading">
                            <div>
                                <span>PROJECT ENQUIRY</span>
                                <h2 id="booking-form-title">
                                    Tell us about your project.
                                </h2>
                            </div>

                            <div
                                className="booking-form-icon"
                                aria-hidden="true"
                            >
                                <BriefcaseBusiness size={22} />
                            </div>
                        </div>

                        <p className="booking-form-subtitle">
                            Fill in your details below. Fields marked with *
                            are required.
                        </p>

                        <form onSubmit={handleSubmit}>
                            <div className="booking-field">
                                <label htmlFor="booking-name">
                                    Full Name *
                                </label>
                                <input
                                    id="booking-name"
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={form.name}
                                    onChange={handleChange}
                                    autoComplete="name"
                                    required
                                />
                            </div>

                            <div className="booking-field">
                                <label htmlFor="booking-email">
                                    Email Address *
                                </label>
                                <input
                                    id="booking-email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={form.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                    required
                                />
                            </div>

                            <div className="booking-two-columns">
                                <div className="booking-field">
                                    <label htmlFor="booking-phone">
                                        Phone Number *
                                    </label>
                                    <input
                                        id="booking-phone"
                                        type="tel"
                                        name="phone"
                                        placeholder="Phone number"
                                        value={form.phone}
                                        onChange={handleChange}
                                        autoComplete="tel"
                                        required
                                    />
                                </div>

                                <div className="booking-field">
                                    <label htmlFor="booking-company">
                                        Company Name
                                    </label>
                                    <input
                                        id="booking-company"
                                        type="text"
                                        name="company"
                                        placeholder="Optional"
                                        value={form.company}
                                        onChange={handleChange}
                                        autoComplete="organization"
                                    />
                                </div>
                            </div>

                            <div className="booking-field">
                                <label htmlFor="booking-budget">
                                    Your Budget
                                </label>
                                <select
                                    id="booking-budget"
                                    name="budget"
                                    value={form.budget}
                                    onChange={handleChange}
                                >
                                    <option value="">Select your budget</option>
                                    <option value="Below ₹2,000">
                                        Below ₹2,000
                                    </option>
                                    <option value="₹2,000 - ₹5,000">
                                        ₹2,000 - ₹5,000
                                    </option>
                                    <option value="₹5,000 - ₹10,000">
                                        ₹5,000 - ₹10,000
                                    </option>
                                    <option value="₹10,000 - ₹25,000">
                                        ₹10,000 - ₹25,000
                                    </option>
                                    <option value="Above ₹25,000">
                                        Above ₹25,000
                                    </option>
                                    <option value="Need a recommendation">
                                        Need a recommendation
                                    </option>
                                </select>
                            </div>

                            <div className="booking-field">
                                <label htmlFor="booking-message">
                                    Project Requirements *
                                </label>
                                <textarea
                                    id="booking-message"
                                    name="message"
                                    rows="5"
                                    placeholder="Tell us about your business, requirements and what you want to achieve..."
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {error && (
                                <div className="booking-error" role="alert">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="booking-submit"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <LoaderCircle
                                            size={19}
                                            className="booking-loader"
                                            aria-hidden="true"
                                        />
                                        <span>Sending Enquiry...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Submit Project Enquiry</span>
                                        <ArrowUpRight
                                            size={19}
                                            aria-hidden="true"
                                        />
                                    </>
                                )}
                            </button>

                            <small className="booking-privacy-note">
                                Your information will only be used to respond to
                                your project enquiry.
                            </small>
                        </form>
                    </section>

                    {/* PROJECT SUMMARY */}
                    <aside
                        className="booking-summary"
                        aria-label="Selected project summary"
                    >
                        <div className="booking-summary-top">
                            <span className="booking-summary-label">
                                YOUR SELECTED PROJECT
                            </span>

                            {isTestProject && (
                                <span className="booking-test-badge">
                                    <FlaskConical
                                        size={13}
                                        aria-hidden="true"
                                    />
                                    TEST PROJECT
                                </span>
                            )}
                        </div>

                        {/* PROJECT IMAGE */}
                        <div className="booking-summary-image">
                            <div
                                className="booking-image-fallback"
                                aria-hidden="true"
                            >
                                <strong>KRYOLT</strong>
                                <span>PROJECT PREVIEW</span>
                            </div>

                            <img
                                src={project.thumbnail}
                                alt={project.title}
                                onError={(event) => {
                                    event.currentTarget.style.display = "none";
                                }}
                            />
                        </div>

                        <div className="booking-summary-content">
                            <span className="booking-summary-category">
                                {category?.title || "KRYOLT SERVICES"}
                            </span>

                            <h3>{project.title}</h3>
                            <p>{project.description}</p>

                            {/* PRICE */}
                            <div className="booking-summary-price">
                                <span>{bookingPriceLabel}</span>
                                <strong>{bookingPrice}</strong>
                            </div>

                            {/* DELIVERY */}
                            {project.deliveryTime && (
                                <div className="booking-summary-delivery">
                                    <Clock3 size={17} aria-hidden="true" />
                                    <span>Estimated delivery</span>
                                    <strong>{project.deliveryTime}</strong>
                                </div>
                            )}

                            {/* TECHNOLOGIES */}
                            {project.technologies?.length > 0 && (
                                <div className="booking-summary-tools">
                                    <span>TOOLS &amp; TECHNOLOGIES</span>
                                    <div>
                                        {project.technologies.map((tool) => (
                                            <span key={tool}>{tool}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* TRUST NOTE */}
                            <div className="booking-summary-note">
                                <ShieldCheck size={18} aria-hidden="true" />
                                <span>
                                    Final pricing and delivery will be confirmed
                                    after understanding your requirements.
                                </span>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}