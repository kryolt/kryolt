import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    Clock3,
    CalendarDays,
} from "lucide-react";

import "./Blog.css";

export const BLOG_POSTS = [
    {
        slug: "why-data-analytics-matters-for-business",
        category: "DATA ANALYTICS",
        title: "Why Data Analytics Matters for Every Business",
        excerpt:
            "Discover how businesses can use data to understand performance, identify opportunities and make better decisions.",
        date: "December 26, 2026",
        readTime: "5 min read",
        featured: true,
        image: "/images/blog/data-analytics.jpg",
        content: [
            {
                heading: "Data is more than numbers",
                text: "Every business generates information through sales, customers, expenses, inventory and daily operations. However, collecting information alone does not create value. Businesses need to understand what that information is telling them.",
            },
            {
                heading: "Make better business decisions",
                text: "Data analytics helps business owners identify trends, compare performance and understand what is working. Instead of depending entirely on assumptions, decisions can be supported by measurable information.",
            },
            {
                heading: "Understand business performance",
                text: "Reports and dashboards can bring important business indicators together. Sales trends, revenue, product performance and customer behaviour become easier to understand when presented clearly.",
            },
            {
                heading: "Start with simple tools",
                text: "Businesses do not always need expensive software to get started. Excel, SQL and Power BI can help organise data, create reports and build useful dashboards as business requirements grow.",
            },
            {
                heading: "Final thoughts",
                text: "The real value of analytics is not producing more charts. It is turning information into clear actions that help a business improve.",
            },
        ],
    },
    {
        slug: "excel-reporting-for-business",
        category: "EXCEL & REPORTING",
        title: "How Excel Reporting Can Improve Business Operations",
        excerpt:
            "Learn how structured Excel reports help teams organise information, monitor performance and reduce repetitive work.",
        date: "December 26, 2026",
        readTime: "4 min read",
        featured: false,
        image: "/images/blog/excel-reporting.jpg",
        content: [
            {
                heading: "Why reporting matters",
                text: "Businesses often work with information stored across multiple spreadsheets. Without a consistent reporting process, understanding performance can become time-consuming.",
            },
            {
                heading: "Create structured reports",
                text: "A well-organised Excel report separates raw information from summaries. Tables, clear column names and consistent formats make information easier to maintain.",
            },
            {
                heading: "Use formulas and PivotTables",
                text: "Functions such as SUMIFS, COUNTIFS and XLOOKUP can help automate calculations. PivotTables make it easier to summarise large datasets by category, date or business unit.",
            },
            {
                heading: "Reduce repetitive work",
                text: "Power Query can help clean, combine and transform recurring datasets. This reduces manual preparation and makes reporting processes more consistent.",
            },
            {
                heading: "Final thoughts",
                text: "Excel remains a practical business reporting tool. A structured reporting system can save time and make important information easier to access.",
            },
        ],
    },
    {
        slug: "business-process-automation-basics",
        category: "AUTOMATION",
        title: "Business Process Automation: A Practical Introduction",
        excerpt:
            "Understand how automation can reduce repetitive tasks and make everyday business workflows more efficient.",
        date: "December 26, 2026",
        readTime: "5 min read",
        featured: false,
        image: "/images/blog/automation.jpg",
        content: [
            {
                heading: "What is business automation?",
                text: "Business process automation uses technology to perform repetitive tasks with less manual effort. Examples include moving information between systems, generating reports and sending routine notifications.",
            },
            {
                heading: "Identify repetitive tasks",
                text: "A good starting point is identifying work that follows predictable steps. Repeated data entry, file organisation and routine report preparation are common examples.",
            },
            {
                heading: "Choose the right tools",
                text: "The right automation approach depends on the workflow. Spreadsheet automation, Python scripts and connected applications can all help solve different types of problems.",
            },
            {
                heading: "Start small and measure results",
                text: "Begin with one process, document the existing steps and test the automated workflow. Compare the time, effort and error rate before and after implementation.",
            },
            {
                heading: "Final thoughts",
                text: "Automation should solve a real business problem. A simple, reliable workflow is often more valuable than a complicated system.",
            },
        ],
    },
];

const CATEGORIES = [
    "ALL ARTICLES",
    "DATA ANALYTICS",
    "EXCEL & REPORTING",
    "AUTOMATION",
];

function BlogCardMedia({ post }) {
    const [failed, setFailed] = useState(false);
    const hasImage = Boolean(post.image) && !failed;

    return (
        <div className={`blog-image-placeholder ${hasImage ? "has-image" : ""}`}>
            {hasImage && (
                <img
                    src={post.image}
                    alt={post.title}
                    className="blog-card-img"
                    loading="lazy"
                    onError={() => setFailed(true)}
                />
            )}
            <div className="blog-image-overlay">
                <BookOpen size={28} aria-hidden="true" />
                <span>{post.category}</span>
            </div>
        </div>
    );
}

export default function Blog() {
    const [selectedCategory, setSelectedCategory] = useState("ALL ARTICLES");

    useEffect(() => {
        document.title = "Insights | KRYOLT";
    }, []);

    const filteredPosts = useMemo(() => {
        if (selectedCategory === "ALL ARTICLES") return BLOG_POSTS;
        return BLOG_POSTS.filter((post) => post.category === selectedCategory);
    }, [selectedCategory]);

    return (
        <MotionConfig reducedMotion="user">
            <main className="blog-page" aria-labelledby="blog-hero-heading">
                {/* HERO */}
                <section className="blog-hero">
                    <div className="blog-container">
                        <motion.div
                            className="blog-hero-content"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.58,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <span className="blog-eyebrow">
                                <BookOpen size={14} aria-hidden="true" />
                                <span>KRYOLT / INSIGHTS</span>
                            </span>

                            <h1 id="blog-hero-heading">
                                Ideas that move
                                <br />
                                <span>business forward.</span>
                            </h1>

                            <p>
                                Practical insights on data analytics, business
                                intelligence, automation and technology.
                            </p>

                            <a href="#latest-articles" className="blog-hero-btn">
                                <span>Explore articles</span>
                                <ArrowRight size={17} aria-hidden="true" />
                            </a>
                        </motion.div>

                        <div className="blog-hero-visual">
                            <div className="blog-visual-card">
                                <div className="blog-visual-top">
                                    <span>INSIGHTS</span>
                                    <span className="blog-visual-badge">
                                        {BLOG_POSTS.length} GUIDES
                                    </span>
                                </div>

                                <div
                                    className="blog-visual-lines"
                                    aria-hidden="true"
                                >
                                    <span />
                                    <span />
                                    <span />
                                </div>

                                <div className="blog-visual-bottom">
                                    <div>
                                        <strong>Think.</strong>
                                        <small>Understand the data.</small>
                                    </div>

                                    <ArrowUpRight
                                        size={24}
                                        aria-hidden="true"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ARTICLES */}
                <section
                    className="blog-articles"
                    id="latest-articles"
                    aria-labelledby="blog-articles-heading"
                >
                    <div className="blog-container">
                        <div className="blog-section-heading">
                            <div>
                                <span className="blog-section-label">
                                    OUR KNOWLEDGE HUB
                                </span>

                                <h2 id="blog-articles-heading">
                                    Latest insights
                                </h2>

                                <p>
                                    Explore ideas, guides and practical
                                    knowledge for better business decisions.
                                </p>
                            </div>
                        </div>

                        <div
                            className="blog-category-list"
                            role="group"
                            aria-label="Filter articles by category"
                        >
                            {CATEGORIES.map((category) => {
                                const isActive = selectedCategory === category;
                                return (
                                    <button
                                        type="button"
                                        key={category}
                                        aria-pressed={isActive}
                                        className={isActive ? "active" : ""}
                                        onClick={() =>
                                            setSelectedCategory(category)
                                        }
                                    >
                                        {category}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="blog-grid">
                            {filteredPosts.map((post, index) => (
                                <motion.article
                                    className={`blog-card ${post.featured ? "blog-featured" : ""
                                        }`}
                                    key={post.slug}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{
                                        duration: 0.45,
                                        delay: index * 0.08,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    <Link
                                        to={`/blog/${post.slug}`}
                                        className="blog-card-image"
                                    >
                                        <BlogCardMedia post={post} />
                                    </Link>

                                    <div className="blog-card-content">
                                        <span className="blog-card-category">
                                            {post.category}
                                        </span>

                                        <Link
                                            to={`/blog/${post.slug}`}
                                            className="blog-card-title"
                                        >
                                            {post.title}
                                        </Link>

                                        <p>{post.excerpt}</p>

                                        <div className="blog-card-meta">
                                            <span>
                                                <CalendarDays
                                                    size={13}
                                                    aria-hidden="true"
                                                />
                                                {post.date}
                                            </span>

                                            <span>
                                                <Clock3
                                                    size={13}
                                                    aria-hidden="true"
                                                />
                                                {post.readTime}
                                            </span>
                                        </div>

                                        <Link
                                            to={`/blog/${post.slug}`}
                                            className="blog-read-more"
                                        >
                                            <span>Read article</span>
                                            <ArrowUpRight
                                                size={16}
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="blog-cta" aria-labelledby="blog-cta-heading">
                    <div className="blog-container">
                        <div className="blog-cta-content">
                            <span>HAVE A PROJECT IN MIND?</span>

                            <h2 id="blog-cta-heading">
                                Let&apos;s turn your
                                <br />
                                ideas into solutions.
                            </h2>

                            <p>
                                Explore how KRYOLT can help with your data,
                                technology and automation needs.
                            </p>

                            <Link to="/contact">
                                <span>Start a conversation</span>
                                <ArrowUpRight size={17} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </MotionConfig>
    );
}