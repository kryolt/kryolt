import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
    ArrowUpRight,
    Compass,
    Layers3,
    Building2,
    BookOpen,
    ShieldCheck,
} from "lucide-react";

import "./Sitemap.css";

const sitemapSections = [
    {
        number: "01",
        title: "Main Pages",
        description: "Explore KRYOLT and learn about our business.",
        icon: Compass,
        links: [
            { label: "Home", path: "/" },
            { label: "Our Services", path: "/services" },
            { label: "Our Work", path: "/work" },
            { label: "About Us", path: "/about" },
            { label: "Testimonials", path: "/testimonials" },
            { label: "Contact Us", path: "/contact" },
        ],
    },
    {
        number: "02",
        title: "Our Services",
        description: "Explore our data and business solutions.",
        icon: Layers3,
        links: [
            {
                label: "Data Analytics & Business Intelligence",
                path: "/work/analytics",
            },
            { label: "Excel & MIS Reporting", path: "/work/excel" },
            {
                label: "Data Cleaning & Management",
                path: "/work/data-management",
            },
            {
                label: "Data & Workflow Automation",
                path: "/work/automation",
            },
        ],
    },
    {
        number: "03",
        title: "Company",
        description: "Know more about our team and opportunities.",
        icon: Building2,
        links: [
            { label: "About KRYOLT", path: "/about" },
            { label: "Careers", path: "/careers" },
            { label: "Contact", path: "/contact" },
        ],
    },
    {
        number: "04",
        title: "Resources",
        description: "Discover useful information and updates.",
        icon: BookOpen,
        links: [{ label: "Blog & Insights", path: "/blog" }],
    },
    {
        number: "05",
        title: "Legal & Policies",
        description: "Understand our policies and terms.",
        icon: ShieldCheck,
        links: [
            { label: "Privacy Policy", path: "/privacy-policy" },
            { label: "Terms & Conditions", path: "/terms" },
            { label: "Cookie Policy", path: "/cookie-policy" },
        ],
    },
];

export default function Sitemap() {
    const totalLinks = sitemapSections.reduce(
        (total, section) => total + section.links.length,
        0
    );

    useEffect(() => {
        document.title = "Sitemap | KRYOLT";
    }, []);

    return (
        <main className="kr-sitemap-page" aria-labelledby="sitemap-hero-heading">
            <section className="kr-sitemap-hero">
                <div className="kr-sitemap-container">
                    <span className="kr-sitemap-eyebrow">
                        <Compass size={15} aria-hidden="true" />
                        <span>WEBSITE DIRECTORY</span>
                    </span>

                    <h1 id="sitemap-hero-heading">
                        Explore{" "}
                        <span className="kr-brand-wordmark">
                            KRYOLT<span className="kr-brand-dot">.</span>
                        </span>
                        <br />
                        Everything in one place.
                    </h1>

                    <p>
                        Find the pages, services, resources and information you
                        are looking for across our website.
                    </p>

                    <div className="kr-sitemap-hero-bottom">
                        <span>
                            {sitemapSections.length} SECTIONS · YOUR GUIDE TO
                            KRYOLT
                        </span>
                        <span className="kr-sitemap-page-count">
                            {totalLinks} LINKS
                        </span>
                    </div>
                </div>
            </section>

            <section
                className="kr-sitemap-content"
                aria-labelledby="sitemap-nav-heading"
            >
                <div className="kr-sitemap-container">
                    <div className="kr-sitemap-heading">
                        <div>
                            <span className="kr-sitemap-small-label">
                                NAVIGATION
                            </span>
                            <h2 id="sitemap-nav-heading">Website Sitemap</h2>
                        </div>
                        <p>
                            Browse our website by category and quickly navigate
                            to the section you need.
                        </p>
                    </div>

                    <div className="kr-sitemap-grid">
                        {sitemapSections.map((section) => {
                            const Icon = section.icon;

                            return (
                                <article
                                    className="kr-sitemap-card"
                                    key={section.number}
                                >
                                    <div className="kr-sitemap-card-top">
                                        <div
                                            className="kr-sitemap-icon"
                                            aria-hidden="true"
                                        >
                                            <Icon size={20} strokeWidth={1.8} />
                                        </div>
                                        <span>{section.number}</span>
                                    </div>

                                    <h3>{section.title}</h3>
                                    <p className="kr-sitemap-card-description">
                                        {section.description}
                                    </p>

                                    <nav
                                        className="kr-sitemap-links"
                                        aria-label={section.title}
                                    >
                                        {section.links.map((link) => (
                                            <Link
                                                to={link.path}
                                                className="kr-sitemap-link"
                                                key={`${section.number}-${link.path}`}
                                            >
                                                <span>{link.label}</span>
                                                <ArrowUpRight
                                                    size={16}
                                                    aria-hidden="true"
                                                />
                                            </Link>
                                        ))}
                                    </nav>
                                </article>
                            );
                        })}
                    </div>

                    <div className="kr-sitemap-bottom">
                        <div>
                            <span className="kr-sitemap-small-label">
                                NEED ASSISTANCE?
                            </span>
                            <h3>Can&apos;t find what you&apos;re looking for?</h3>
                            <p>
                                Get in touch with our team and we&apos;ll be
                                happy to help.
                            </p>
                        </div>

                        <Link to="/contact" className="kr-sitemap-contact-btn">
                            <span>Contact Us</span>
                            <ArrowUpRight size={17} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}