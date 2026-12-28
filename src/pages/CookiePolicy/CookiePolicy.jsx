import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
    Cookie,
    ShieldCheck,
    Settings2,
    Mail,
    ArrowUpRight,
    Check,
} from "lucide-react";

import "./CookiePolicy.css";

const sections = [
    {
        id: "what-are-cookies",
        title: "1. What Are Cookies?",
        paragraphs: [
            "Cookies are small text files that websites may store on your device when you visit them. They help websites remember certain information, support functionality, and understand how visitors interact with a website.",
            "Similar technologies, such as local storage and tracking pixels, may also be used for related purposes.",
        ],
    },
    {
        id: "why-we-use",
        title: "2. Why We Use Cookies",
        paragraphs: [
            "KRYOLT may use cookies and similar technologies for purposes such as:",
        ],
        bullets: [
            "Supporting essential website functionality.",
            "Maintaining website security and preventing misuse.",
            "Remembering certain user preferences, where enabled.",
            "Understanding website performance and visitor interactions, if analytics tools are configured.",
        ],
    },
    {
        id: "types",
        title: "3. Types of Cookies",
        subsections: [
            {
                heading: "Essential Cookies",
                text: "These cookies may be necessary for basic website functionality, security, and reliable operation. They cannot always be disabled through website settings.",
            },
            {
                heading: "Preference Cookies",
                text: "These cookies may remember choices such as language or other preferences to improve your browsing experience, if such features are enabled.",
            },
            {
                heading: "Analytics Cookies",
                text: "Analytics cookies may help us understand how visitors use our website, which pages are visited, and where improvements may be needed. These are only used if analytics tools are configured.",
            },
            {
                heading: "Marketing Cookies",
                text: "Marketing or advertising cookies may be used to measure campaigns or deliver relevant advertising if such tools are introduced and enabled. We do not assume these technologies are active unless they are actually configured.",
            },
        ],
    },
    {
        id: "third-party",
        title: "4. Third-Party Cookies",
        paragraphs: [
            "Some website features or external services may use technologies managed by third parties. Their use of cookies is governed by their own privacy and cookie policies.",
            "We encourage you to review the policies of third-party providers when interacting with their services.",
        ],
    },
    {
        id: "manage",
        title: "5. How to Manage Cookies",
        paragraphs: [
            "You can manage or delete cookies through your browser settings. Most browsers allow you to block cookies, remove existing cookies, or receive notifications when cookies are being stored.",
            "Please note that disabling certain cookies may affect the functionality or performance of some website features.",
        ],
    },
    {
        id: "browser",
        title: "6. Browser Cookie Controls",
        paragraphs: [
            "You can find cookie management options in the privacy or security settings of your browser. The exact steps depend on the browser and device you use.",
            "If you block all cookies, some website features may not work as expected.",
        ],
    },
    {
        id: "updates",
        title: "7. Updates to This Policy",
        paragraphs: [
            "We may update this Cookie Policy when our website, technology, or data practices change. Any revised version will be published on this page with an updated last-modified date.",
        ],
    },
];

const pageLinks = [
    ["what-are-cookies", "What Are Cookies?"],
    ["why-we-use", "Why We Use Cookies"],
    ["types", "Types of Cookies"],
    ["third-party", "Third-Party Cookies"],
    ["manage", "Manage Cookies"],
    ["browser", "Browser Controls"],
    ["updates", "Policy Updates"],
];

const heroHighlights = [
    "Essential cookies keep core site features working",
    "Analytics & preferences stay optional when configured",
    "Full control anytime from your browser settings",
];

export default function CookiePolicy() {
    const [activeId, setActiveId] = useState("what-are-cookies");

    useEffect(() => {
        const targets = [...pageLinks.map(([id]) => id), "contact"]
            .map((id) => document.getElementById(id))
            .filter(Boolean);

        if (!targets.length || typeof IntersectionObserver === "undefined") {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            a.boundingClientRect.top - b.boundingClientRect.top
                    );

                if (visible[0]?.target?.id) {
                    setActiveId(visible[0].target.id);
                }
            },
            { rootMargin: "-18% 0px -65% 0px" }
        );

        targets.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <main className="cookie-page" aria-labelledby="cookie-hero-heading">
                {/* HERO */}
                <section className="cookie-hero">
                    <div className="cookie-container cookie-hero-grid">
                        <motion.div
                            className="cookie-hero-content"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.58,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <span className="cookie-eyebrow">
                                <Cookie size={14} aria-hidden="true" />
                                <span>LEGAL &amp; TRANSPARENCY</span>
                            </span>

                            <h1 id="cookie-hero-heading">
                                A better browsing
                                <br />
                                <span>experience.</span>
                            </h1>

                            <p>
                                Learn how cookies and similar technologies may
                                be used on the KRYOLT website and how you can
                                manage your preferences.
                            </p>

                            <div className="cookie-hero-meta">
                                <span className="cookie-updated">
                                    Last updated: December 26, 2026
                                </span>
                                <a href="#manage" className="cookie-hero-cta">
                                    <span>Manage cookies</span>
                                    <ArrowUpRight
                                        size={15}
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                        </motion.div>

                        <motion.div
                            className="cookie-hero-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.62,
                                delay: 0.1,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <div className="cookie-card-top">
                                <div
                                    className="cookie-card-icon"
                                    aria-hidden="true"
                                >
                                    <ShieldCheck size={22} />
                                </div>
                                <span className="cookie-card-badge">
                                    4 CATEGORIES
                                </span>
                            </div>

                            <h3>Your choices matter.</h3>

                            <p>
                                We believe you should understand how website
                                technologies work and have control over your
                                browser preferences.
                            </p>

                            <ul className="cookie-card-list">
                                {heroHighlights.map((item) => (
                                    <li key={item}>
                                        <Check size={14} aria-hidden="true" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </section>

                {/* CONTENT */}
                <section className="cookie-main">
                    <div className="cookie-container cookie-layout">
                        {/* SIDEBAR */}
                        <aside
                            className="cookie-sidebar"
                            aria-label="Sections"
                        >
                            <div className="cookie-sidebar-inner">
                                <span className="cookie-sidebar-label">
                                    ON THIS PAGE
                                </span>

                                <nav>
                                    {pageLinks.map(([id, label]) => (
                                        <a
                                            href={`#${id}`}
                                            key={id}
                                            className={
                                                activeId === id ? "is-active" : ""
                                            }
                                            aria-current={
                                                activeId === id
                                                    ? "location"
                                                    : undefined
                                            }
                                        >
                                            {label}
                                        </a>
                                    ))}

                                    <a
                                        href="#contact"
                                        className={
                                            activeId === "contact"
                                                ? "is-active"
                                                : ""
                                        }
                                        aria-current={
                                            activeId === "contact"
                                                ? "location"
                                                : undefined
                                        }
                                    >
                                        Contact Us
                                    </a>
                                </nav>

                                <div className="cookie-sidebar-help">
                                    <Settings2 size={19} aria-hidden="true" />

                                    <strong>Need help?</strong>

                                    <p>
                                        Have questions about cookies or website
                                        privacy?
                                    </p>

                                    <a href="mailto:hello@kryolt.com">
                                        <span>Contact us</span>
                                        <ArrowUpRight
                                            size={14}
                                            aria-hidden="true"
                                        />
                                    </a>
                                </div>
                            </div>
                        </aside>

                        {/* POLICY CONTENT */}
                        <article className="cookie-content">
                            <div className="cookie-introduction">
                                <span className="cookie-section-tag">
                                    INTRODUCTION
                                </span>

                                <h2>Cookie Policy</h2>

                                <p>
                                    This Cookie Policy explains what cookies and
                                    similar technologies are, why they may be
                                    used on the KRYOLT website, and how you can
                                    manage them.
                                </p>

                                <p>
                                    This policy should be read together with
                                    our Privacy Policy.
                                </p>
                            </div>

                            <div className="cookie-info-note">
                                <Cookie size={20} aria-hidden="true" />

                                <p>
                                    <strong>Transparency first:</strong>{" "}
                                    The technologies described below are
                                    potential website tools. Their actual use
                                    depends on the services and settings
                                    enabled on our live website.
                                </p>
                            </div>

                            {sections.map((section) => (
                                <section
                                    className="cookie-section"
                                    id={section.id}
                                    key={section.id}
                                >
                                    <h2>{section.title}</h2>

                                    {section.paragraphs?.map(
                                        (paragraph, index) => (
                                            <p key={index}>{paragraph}</p>
                                        )
                                    )}

                                    {section.subsections?.map((item, index) => (
                                        <div
                                            className="cookie-subsection"
                                            key={index}
                                        >
                                            <h3>{item.heading}</h3>
                                            <p>{item.text}</p>
                                        </div>
                                    ))}

                                    {section.bullets && (
                                        <ul>
                                            {section.bullets.map(
                                                (bullet, index) => (
                                                    <li key={index}>{bullet}</li>
                                                )
                                            )}
                                        </ul>
                                    )}
                                </section>
                            ))}

                            {/* CONTACT */}
                            <section
                                className="cookie-section cookie-contact"
                                id="contact"
                            >
                                <div
                                    className="cookie-contact-icon"
                                    aria-hidden="true"
                                >
                                    <Mail size={22} />
                                </div>

                                <span className="cookie-section-tag">
                                    GET IN TOUCH
                                </span>

                                <h2>Questions about cookies?</h2>

                                <p>
                                    If you have questions about this Cookie
                                    Policy or how website technologies may be
                                    used, contact our team.
                                </p>

                                <a href="mailto:hello@kryolt.com">
                                    <span>hello@kryolt.com</span>
                                    <ArrowUpRight
                                        size={16}
                                        aria-hidden="true"
                                    />
                                </a>
                            </section>

                            <div className="cookie-bottom-note">
                                <span>KRYOLT</span>

                                <p>
                                    Better technology. Clearer experiences.
                                </p>
                            </div>
                        </article>
                    </div>
                </section>
            </main>
        </MotionConfig>
    );
}