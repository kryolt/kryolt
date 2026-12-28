import React, { useState } from "react";
import { Star, Quote, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import "./TestimonialsPreview.css";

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

function ReviewAvatar({ name, image }) {
    const [failed, setFailed] = useState(false);

    if (failed) {
        return (
            <div className="home-review-avatar-fallback" aria-hidden="true">
                {getInitials(name)}
            </div>
        );
    }

    return (
        <img
            src={image}
            alt={`${name} profile`}
            loading="lazy"
            onError={() => setFailed(true)}
        />
    );
}

function TestimonialsPreview() {
    return (
        <section
            className="home-testimonials"
            aria-labelledby="home-testimonials-heading"
        >
            <div className="home-testimonials-container">
                <div className="home-testimonials-heading">
                    <div>
                        <span className="home-testimonials-eyebrow">
                            CLIENT EXPERIENCES
                        </span>

                        <h2 id="home-testimonials-heading">
                            Good work <span>speaks for itself.</span>
                        </h2>

                        <p>
                            A commitment to quality, practical solutions and
                            better business experiences.
                        </p>
                    </div>

                    <Link to="/testimonials" className="home-testimonials-link">
                        <span>View All Reviews</span>
                        <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                </div>

                <div className="home-reviews-grid">
                    {reviews.map((review) => (
                        <article className="home-review-card" key={review.name}>
                            <div className="home-review-top">
                                <div
                                    className="home-review-stars"
                                    aria-label="5 out of 5 stars"
                                >
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            size={15}
                                            fill="currentColor"
                                            aria-hidden="true"
                                        />
                                    ))}
                                </div>

                                <div
                                    className="home-review-quote"
                                    aria-hidden="true"
                                >
                                    <Quote size={20} />
                                </div>
                            </div>

                            <p className="home-review-text">“{review.review}”</p>

                            <div className="home-review-divider" />

                            <footer className="home-review-profile">
                                <ReviewAvatar
                                    name={review.name}
                                    image={review.image}
                                />

                                <div>
                                    <h3>{review.name}</h3>
                                    <span>{review.location}</span>
                                </div>
                            </footer>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default TestimonialsPreview;