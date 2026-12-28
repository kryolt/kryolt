import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Star, Quote, MapPin, ArrowRight } from "lucide-react";
import "./Testimonials.css";

const reviews = [
    {
        name: "Amit Agarwal",
        location: "Jaipur, Rajasthan",
        image: "/images/review-amit.jpg",
        review:
            "The reports are clear, organized and easy to understand. Great experience working with the team.",
    },
    {
        name: "Neha Gupta",
        location: "New Delhi, India",
        image: "/images/review-neha.jpg",
        review:
            "Really helpful service. The work was delivered professionally and made things much easier.",
    },
    {
        name: "Rohit Sharma",
        location: "Gurugram, Haryana",
        image: "/images/review-rohit.jpg",
        review:
            "A smooth experience with well-organized work. Everything was explained clearly.",
    },
];

function getInitials(name) {
    return name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}

function ReviewerAvatar({ name, image }) {
    const [failed, setFailed] = useState(false);

    if (failed) {
        return (
            <div className="kr-reviewer-avatar-fallback" aria-hidden="true">
                {getInitials(name)}
            </div>
        );
    }

    return (
        <img
            src={image}
            alt={`${name} profile`}
            className="kr-reviewer-avatar"
            loading="lazy"
            onError={() => setFailed(true)}
        />
    );
}

const Testimonials = () => {
    const totalReviews = String(reviews.length).padStart(2, "0");

    return (
        <main className="kr-testimonials-page">
            {/* HERO */}
            <section className="kr-hero">
                <div className="kr-hero-bg-grid" aria-hidden="true" />

                <div className="kr-container kr-hero-content">
                    <span className="kr-eyebrow">CLIENT EXPERIENCES</span>

                    <h1 className="kr-hero-title">
                        Good Work{" "}
                        <span className="kr-highlight">Speaks for Itself.</span>
                    </h1>

                    <p className="kr-hero-subtitle">
                        From automated MIS reporting to executive dashboards,
                        discover how businesses rely on Kryolt to turn complex
                        operational data into clear, actionable decisions.
                    </p>
                </div>
            </section>

            {/* REVIEWS */}
            <section
                className="kr-reviews-section"
                aria-label="Client reviews"
            >
                <div className="kr-container">
                    <div className="kr-section-heading">
                        <div>
                            <span>WHAT PEOPLE SAY</span>

                            <h2>
                                Client <strong>Experiences.</strong>
                            </h2>

                            <p>
                                Feedback that reflects our commitment to quality
                                and practical solutions.
                            </p>
                        </div>

                        <div className="kr-review-count">
                            <strong>{totalReviews}</strong>
                            <span>Reviews</span>
                        </div>
                    </div>

                    <div className="kr-reviews-grid">
                        {reviews.map((item) => (
                            <article
                                key={item.name}
                                className="kr-review-card"
                            >
                                {/* STARS + QUOTE */}
                                <div className="kr-card-header">
                                    <div
                                        className="kr-stars"
                                        aria-label="5 out of 5 stars"
                                    >
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <Star
                                                key={star}
                                                size={18}
                                                fill="currentColor"
                                                strokeWidth={1.5}
                                                aria-hidden="true"
                                            />
                                        ))}
                                    </div>

                                    <div
                                        className="kr-review-quote"
                                        aria-hidden="true"
                                    >
                                        <Quote size={22} strokeWidth={2} />
                                    </div>
                                </div>

                                {/* REVIEW TEXT */}
                                <p className="kr-review-text">
                                    “{item.review}”
                                </p>

                                {/* DIVIDER */}
                                <div className="kr-card-divider" />

                                {/* REVIEWER PROFILE */}
                                <footer className="kr-reviewer">
                                    <ReviewerAvatar
                                        name={item.name}
                                        image={item.image}
                                    />

                                    <div className="kr-reviewer-meta">
                                        <h3 className="kr-reviewer-name">
                                            {item.name}
                                        </h3>

                                        <p className="kr-reviewer-location">
                                            <MapPin
                                                size={14}
                                                strokeWidth={2}
                                                aria-hidden="true"
                                            />
                                            <span>{item.location}</span>
                                        </p>
                                    </div>
                                </footer>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CONTACT CTA */}
            <section className="kr-cta-section">
                <div className="kr-container">
                    <div className="kr-cta-card">
                        <div className="kr-cta-text">
                            <span className="kr-cta-eyebrow">
                                HAVE A PROJECT IN MIND?
                            </span>

                            <h2 className="kr-cta-title">
                                Let&apos;s Create Something
                                <span> Meaningful.</span>
                            </h2>

                            <p className="kr-cta-description">
                                Partner with KRYOLT for reliable analytics, clean
                                reporting and workflow automation built around
                                your business goals.
                            </p>
                        </div>

                        <Link to="/contact" className="kr-cta-button">
                            <span>Contact Us</span>
                            <ArrowRight size={17} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Testimonials;