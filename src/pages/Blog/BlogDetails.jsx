import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import {
    ArrowLeft,
    ArrowUpRight,
    CalendarDays,
    Clock3,
    BookOpen,
    Check,
    Share2,
} from "lucide-react";

import { BLOG_POSTS } from "./Blog";

import "./BlogDetails.css";

export default function BlogDetails() {
    const { slug } = useParams();
    const [imageFailed, setImageFailed] = useState(false);
    const [copied, setCopied] = useState(false);

    const postIndex = BLOG_POSTS.findIndex((item) => item.slug === slug);
    const post = postIndex >= 0 ? BLOG_POSTS[postIndex] : null;
    const relatedPosts = BLOG_POSTS.filter((item) => item.slug !== slug).slice(
        0,
        2
    );

    useEffect(() => {
        setImageFailed(false);
        setCopied(false);

        if (post) {
            document.title = `${post.title} | KRYOLT Insights`;
        } else {
            document.title = "Article Not Found | KRYOLT Insights";
        }
    }, [slug, post]);

    const handleShare = async () => {
        const shareUrl = window.location.href;
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(shareUrl);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
            }
        } catch {
            setCopied(false);
        }
    };

    if (!post) {
        return (
            <main className="blog-detail-page">
                <div className="blog-detail-container blog-not-found">
                    <span>404 / ARTICLE NOT FOUND</span>

                    <h1>Article not found.</h1>

                    <p>
                        The article you are looking for does not exist or may
                        have been moved.
                    </p>

                    <Link to="/blog" className="blog-not-found-btn">
                        <ArrowLeft size={16} aria-hidden="true" />
                        <span>Back to insights</span>
                    </Link>
                </div>
            </main>
        );
    }

    const showCoverImage = Boolean(post.image) && !imageFailed;

    return (
        <MotionConfig reducedMotion="user">
            <main className="blog-detail-page">
                {/* ARTICLE HEADER */}
                <section className="blog-detail-hero">
                    <div className="blog-detail-container">
                        <Link to="/blog" className="blog-back-link">
                            <ArrowLeft size={16} aria-hidden="true" />
                            <span>Back to insights</span>
                        </Link>

                        <motion.div
                            className="blog-detail-heading"
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.52,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <span className="blog-detail-category">
                                {post.category}
                            </span>

                            <h1>{post.title}</h1>

                            <p>{post.excerpt}</p>

                            <div className="blog-detail-meta">
                                <span>
                                    <CalendarDays
                                        size={14}
                                        aria-hidden="true"
                                    />
                                    {post.date}
                                </span>

                                <span>
                                    <Clock3 size={14} aria-hidden="true" />
                                    {post.readTime}
                                </span>

                                <button
                                    type="button"
                                    className="blog-share-btn"
                                    onClick={handleShare}
                                >
                                    {copied ? (
                                        <Check size={14} aria-hidden="true" />
                                    ) : (
                                        <Share2 size={14} aria-hidden="true" />
                                    )}
                                    <span>
                                        {copied ? "Link copied" : "Copy link"}
                                    </span>
                                </button>
                            </div>
                        </motion.div>

                        <div
                            className={`blog-detail-cover ${showCoverImage ? "has-image" : ""
                                }`}
                        >
                            {showCoverImage && (
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="blog-detail-cover-img"
                                    loading="eager"
                                    onError={() => setImageFailed(true)}
                                />
                            )}

                            <div className="blog-detail-cover-overlay">
                                <BookOpen size={36} aria-hidden="true" />
                                <span>{post.category}</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ARTICLE CONTENT */}
                <section className="blog-detail-main">
                    <div className="blog-detail-container">
                        <article className="blog-article-body">
                            <div className="blog-article-intro">
                                <span>ARTICLE / KRYOLT INSIGHTS</span>
                                <p>{post.excerpt}</p>
                            </div>

                            {post.content.map((section) => (
                                <section
                                    className="blog-article-section"
                                    key={section.heading}
                                >
                                    <h2>{section.heading}</h2>
                                    <p>{section.text}</p>
                                </section>
                            ))}

                            <div className="blog-article-end">
                                <span>END OF ARTICLE</span>
                                <p>
                                    Thank you for reading KRYOLT Insights.
                                    Practical systems beat bloated tools.
                                </p>
                            </div>

                            <div className="blog-article-share">
                                <Link to="/blog" className="blog-secondary-link">
                                    <ArrowLeft size={16} aria-hidden="true" />
                                    <span>All articles</span>
                                </Link>

                                <Link to="/contact" className="blog-primary-link">
                                    <span>Discuss a project</span>
                                    <ArrowUpRight size={16} aria-hidden="true" />
                                </Link>
                            </div>

                            {relatedPosts.length > 0 && (
                                <section
                                    className="blog-related"
                                    aria-label="More articles"
                                >
                                    <span className="blog-related-label">
                                        CONTINUE READING
                                    </span>

                                    <div className="blog-related-grid">
                                        {relatedPosts.map((item) => (
                                            <Link
                                                key={item.slug}
                                                to={`/blog/${item.slug}`}
                                                className="blog-related-card"
                                            >
                                                <small>{item.category}</small>
                                                <h3>{item.title}</h3>
                                                <span>
                                                    <span>Read article</span>
                                                    <ArrowUpRight
                                                        size={14}
                                                        aria-hidden="true"
                                                    />
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </article>
                    </div>
                </section>
            </main>
        </MotionConfig>
    );
}