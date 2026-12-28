import { Link } from "react-router-dom";

import AboutHero from "./components/AboutHero/AboutHero";
import AboutStory from "./components/AboutStory/AboutStory";
import AboutValues from "./components/AboutValues/AboutValues";
import AboutApproach from "./components/AboutApproach/AboutApproach";
import AboutFounder from "./components/AboutFounder/AboutFounder";

import "./About.css";

export default function About() {
    return (
        <main className="about-page">
            <AboutHero />

            <AboutStory />

            <AboutFounder />

            <AboutValues />

            <AboutApproach />

            {/* ABOUT CTA */}
            <section
                className="about-cta"
                aria-labelledby="about-cta-heading"
            >
                <div className="about-cta-container">
                    <div className="about-cta-content">
                        <span className="about-cta-eyebrow">
                            HAVE A PROJECT IN MIND?
                        </span>

                        <h2 id="about-cta-heading">
                            Let&apos;s create something
                            <br />
                            <span>meaningful together.</span>
                        </h2>

                        <p>
                            Have a business challenge or an idea? We&apos;d
                            love to understand what you&apos;re working on.
                        </p>

                        <Link to="/contact" className="about-cta-btn">
                            <span>Start a Conversation</span>
                            <span aria-hidden="true">↗</span>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}