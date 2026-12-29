import { Link } from "react-router-dom";
import "./Footer.css";

/* SOCIAL LINKS */

const socials = [
    {
        id: "instagram",
        name: "Instagram",
        url: "https://www.instagram.com/kryoltglobal/",
        icon: (
            <>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" />
            </>
        ),
    },
    {
        id: "x",
        name: "X",
        url: "https://x.com/kryolt",
        icon: (
            <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.1L5.8 22H2.7L10 13.7 2.2 2h6.4L13 8.6 18.9 2Zm-1.1 18h1.7L7.7 3.9H5.8L17.8 20Z" />
        ),
    },
    {
        id: "linkedin",
        name: "LinkedIn",
        url: "https://www.linkedin.com/company/kryolt/",
        icon: (
            <path d="M5 8v11M5 5v.01M10 19v-6a4 4 0 0 1 8 0v6M10 10v9" />
        ),
    },
    {
        id: "youtube",
        name: "YouTube",
        url: "https://www.youtube.com/@kryolt",
        icon: (
            <>
                <rect x="2" y="5" width="20" height="14" rx="4" />
                <path d="m10 9 5 3-5 3z" />
            </>
        ),
    },
];

/* FOOTER COLUMNS */

const columns = [
    {
        title: "Services",
        links: [
            ["Data Analytics & BI", "/work/analytics"],
            ["Excel & MIS Reporting", "/work/excel"],
            ["Data Cleaning", "/work/data-management"],
            ["Workflow Automation", "/work/automation"],
        ],
    },
    {
        title: "Company",
        links: [
            ["About Us", "/about"],
            ["Our Work", "/work"],
            ["Careers", "/careers"],
            ["Testimonials", "/testimonials"],
            ["Contact Us", "/contact"],
        ],
    },
    {
        title: "Resources & Legal",
        links: [
            ["Blog & Insights", "/blog"],
            ["Privacy Policy", "/privacy-policy"],
            ["Terms & Conditions", "/terms"],
            ["Cookie Policy", "/cookie-policy"],
            ["Sitemap", "/sitemap"],
        ],
    },
];

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-container">

                {/* MAIN FOOTER */}
                <div className="footer-main">

                    {/* BRAND */}
                    <div className="footer-brand">
                        <Link
                            to="/"
                            className="footer-logo"
                            aria-label="KRYOLT Home"
                        >
                            <img
                                src="/images/kryolt-logo.jpeg"
                                alt="KRYOLT"
                            />
                            <span>KRYOLT</span>
                        </Link>

                        <p>
                            Practical technology and digital solutions for
                            growing businesses.
                        </p>

                        <a
                            href="mailto:hello@kryolt.com"
                            className="footer-email"
                        >
                            hello@kryolt.com
                        </a>

                        <div
                            className="footer-socials"
                            aria-label="Social media links"
                        >
                            {socials.map((social) => (
                                <a
                                    key={social.id}
                                    data-social={social.id}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    title={social.name}
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        {social.icon}
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* FOOTER COLUMNS */}
                    {columns.map((column) => (
                        <nav
                            className="footer-column"
                            key={column.title}
                            aria-label={column.title}
                        >
                            <h3>{column.title}</h3>

                            <ul>
                                {column.links.map(([label, path]) => (
                                    <li key={label}>
                                        <Link to={path}>
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>

                {/* BOTTOM BAR */}
                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} KRYOLT. All rights
                        reserved.
                    </p>

                    <div className="footer-bottom-links">
                        <Link to="/privacy-policy">Privacy</Link>
                        <Link to="/terms">Terms</Link>
                        <Link to="/cookie-policy">Cookies</Link>
                        <Link to="/sitemap">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
