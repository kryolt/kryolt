import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";

import {
    ArrowLeft,
    ArrowUpRight,
    CheckCircle2,
    Clock3,
    ShoppingBag,
    X,
    Maximize2,
    MonitorPlay,
    Workflow,
    Lightbulb,
    Code2,
    Send,
} from "lucide-react";

import {
    projectCategories,
    getProjectBySlug,
} from "../../data/projects";

import "./ProjectDetails.css";

const isDevelopment = import.meta.env.DEV;

const workflowSteps = [
    {
        number: "01",
        title: "Understand",
        description:
            "We understand your business needs and project requirements.",
        icon: Lightbulb,
    },
    {
        number: "02",
        title: "Plan",
        description:
            "We prepare a clear solution and define the project workflow.",
        icon: Workflow,
    },
    {
        number: "03",
        title: "Build",
        description:
            "We develop and customize the solution according to your needs.",
        icon: Code2,
    },
    {
        number: "04",
        title: "Deliver",
        description:
            "We test the solution and deliver the completed project.",
        icon: CheckCircle2,
    },
];

export default function ProjectDetails() {
    const { slug } = useParams();
    const project = getProjectBySlug(slug);
    const [activeImage, setActiveImage] = useState(null);

    // Local testing OR published real project
    const isAvailable =
        project &&
        ((isDevelopment && project.isTest === true) ||
            (project.isPublished === true &&
                project.isDemo !== true &&
                project.isTest !== true));

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setActiveImage(null);
            }
        };

        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, []);

    useEffect(() => {
        document.body.style.overflow = activeImage ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [activeImage]);

    if (!isAvailable) {
        return (
            <main className="product-not-found">
                <h2>Project not available.</h2>
                <p>
                    This project is not currently available for public viewing.
                </p>
                <Link to="/work">
                    <ArrowLeft size={17} aria-hidden="true" />
                    <span>Explore Our Work</span>
                </Link>
            </main>
        );
    }

    const category = projectCategories.find(
        (item) => item.id === project.category
    );

    const images = (
        project.images?.length ? project.images : [project.thumbnail]
    ).filter(Boolean);

    const price = project.price?.amount;
    const priceLabel = project.price?.label || "Project pricing";

    const hasVideo = Boolean(project.videoUrl);
    const hasLiveDemo = Boolean(project.demoUrl);

    const isVideoFile = (url) => /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

    const bookingUrl = `/book/${project.slug}`;

    return (
        <MotionConfig reducedMotion="user">
            <main className="project-details-page">
                {/* BREADCRUMB */}
                <nav
                    className="product-breadcrumb"
                    aria-label="Breadcrumb"
                >
                    <div className="product-container">
                        <Link to="/work">
                            <ArrowLeft size={16} aria-hidden="true" />
                            <span>All Projects</span>
                        </Link>

                        <span aria-hidden="true">/</span>

                        <Link to={`/work/${project.category}`}>
                            {category?.title || "Projects"}
                        </Link>

                        <span aria-hidden="true">/</span>

                        <span>{project.title}</span>
                    </div>
                </nav>

                {/* PROJECT DETAILS */}
                <section className="product-main">
                    <div className="product-container product-layout">
                        {/* PROJECT GALLERY */}
                        <motion.div
                            className="product-gallery"
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            {images.length > 0 && (
                                <div
                                    className="product-main-image"
                                    onClick={() => setActiveImage(images[0])}
                                    role="button"
                                    tabIndex={0}
                                    aria-label={`Open fullscreen preview of ${project.title}`}
                                    onKeyDown={(event) => {
                                        if (
                                            event.key === "Enter" ||
                                            event.key === " "
                                        ) {
                                            event.preventDefault();
                                            setActiveImage(images[0]);
                                        }
                                    }}
                                >
                                    <div
                                        className="product-image-fallback"
                                        aria-hidden="true"
                                    >
                                        <strong>KRYOLT</strong>
                                        <span>PROJECT PREVIEW</span>
                                    </div>

                                    <img
                                        src={images[0]}
                                        alt={project.title}
                                        onError={(event) => {
                                            event.currentTarget.style.display =
                                                "none";
                                        }}
                                    />

                                    <span className="preview-fullscreen-button">
                                        <Maximize2
                                            size={16}
                                            aria-hidden="true"
                                        />
                                        <span>Fullscreen Preview</span>
                                    </span>
                                </div>
                            )}

                            {images.length > 1 && (
                                <div className="product-image-thumbnails">
                                    {images.slice(1).map((image, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            onClick={() => setActiveImage(image)}
                                            aria-label={`View image ${index + 2}`}
                                        >
                                            <img
                                                src={image}
                                                alt={`${project.title} preview ${index + 2
                                                    }`}
                                            />
                                            <Maximize2
                                                size={16}
                                                aria-hidden="true"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </motion.div>

                        {/* PROJECT INFORMATION */}
                        <motion.div
                            className="product-information"
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.08 }}
                        >
                            {project.isTest && (
                                <span className="project-test-badge">
                                    LOCAL TEST PROJECT
                                </span>
                            )}

                            <span className="product-category-label">
                                {category?.title || "KRYOLT PROJECT"}
                            </span>

                            <h1>{project.title}</h1>

                            <p className="product-description">
                                {project.description}
                            </p>

                            {/* PRICE */}
                            <div className="product-price-box">
                                <span>{priceLabel}</span>

                                {price != null ? (
                                    <strong>
                                        ₹
                                        {Number(price).toLocaleString("en-IN")}
                                    </strong>
                                ) : (
                                    <strong>Custom Quote</strong>
                                )}

                                {project.price?.note && (
                                    <small>{project.price.note}</small>
                                )}
                            </div>

                            {/* PROJECT META */}
                            <div className="product-meta">
                                {project.deliveryTime && (
                                    <div>
                                        <Clock3
                                            size={17}
                                            aria-hidden="true"
                                        />
                                        <span>{project.deliveryTime}</span>
                                    </div>
                                )}

                                <div>
                                    <CheckCircle2
                                        size={17}
                                        aria-hidden="true"
                                    />
                                    <span>Project support available</span>
                                </div>
                            </div>

                            {/* TECHNOLOGIES */}
                            <div className="product-technologies">
                                <span>TOOLS &amp; TECHNOLOGIES</span>

                                <div>
                                    {project.technologies?.map((technology) => (
                                        <span key={technology}>
                                            {technology}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* PRIMARY ORDER BUTTON */}
                            <Link
                                to={bookingUrl}
                                className="product-book-button"
                            >
                                <ShoppingBag size={18} aria-hidden="true" />
                                <span>Order This Project</span>
                                <ArrowUpRight size={18} aria-hidden="true" />
                            </Link>

                            <p className="product-contact-note">
                                Need changes or a customized solution?
                                <Link to={bookingUrl}>
                                    {" "}
                                    Request Customization.
                                </Link>
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* VIDEO DEMONSTRATION */}
                {hasVideo && (
                    <section className="project-video-section">
                        <div className="product-container">
                            <div className="project-section-heading">
                                <span>PROJECT WALKTHROUGH</span>
                                <h2>See how it works.</h2>
                                <p>
                                    Explore a video demonstration of this
                                    project.
                                </p>
                            </div>

                            <div className="project-video-wrapper">
                                {isVideoFile(project.videoUrl) ? (
                                    <video
                                        src={project.videoUrl}
                                        controls
                                        playsInline
                                    />
                                ) : (
                                    <iframe
                                        src={project.videoUrl}
                                        title={`${project.title} video demonstration`}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                                        allowFullScreen
                                    />
                                )}
                            </div>
                        </div>
                    </section>
                )}

                {/* LIVE PROJECT DEMO */}
                {hasLiveDemo && (
                    <section className="project-live-demo">
                        <div className="product-container">
                            <div className="project-section-heading">
                                <span>INTERACTIVE EXPERIENCE</span>
                                <h2>Explore the live project.</h2>
                                <p>
                                    Interact with the project and explore its
                                    available features.
                                </p>
                            </div>

                            <div className="live-demo-container">
                                <div className="live-demo-header">
                                    <span>
                                        <MonitorPlay
                                            size={18}
                                            aria-hidden="true"
                                        />
                                        LIVE PROJECT PREVIEW
                                    </span>

                                    <a
                                        href={project.demoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <span>Open Fullscreen</span>
                                        <ArrowUpRight
                                            size={17}
                                            aria-hidden="true"
                                        />
                                    </a>
                                </div>

                                <iframe
                                    src={project.demoUrl}
                                    title={`${project.title} interactive demo`}
                                    allowFullScreen
                                />
                            </div>
                        </div>
                    </section>
                )}

                {/* PROJECT OVERVIEW */}
                <section className="product-overview">
                    <div className="product-container">
                        <div className="product-overview-heading">
                            <span>PROJECT INFORMATION</span>
                            <h2>Project overview.</h2>
                        </div>

                        <div className="product-overview-grid">
                            <div className="product-overview-description">
                                <h3>About this project</h3>
                                <p>
                                    {project.overview || project.description}
                                </p>
                            </div>

                            <div className="product-features">
                                <h3>What&apos;s included</h3>

                                {project.features?.length ? (
                                    project.features.map((feature, index) => (
                                        <div key={index}>
                                            <CheckCircle2
                                                size={17}
                                                aria-hidden="true"
                                            />
                                            <span>{feature}</span>
                                        </div>
                                    ))
                                ) : (
                                    <p>
                                        Project deliverables will be discussed
                                        according to your requirements.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* WORKING PROCESS */}
                <section className="project-workflow-section">
                    <div className="product-container">
                        <div className="project-section-heading">
                            <span>OUR WORKING PROCESS</span>
                            <h2>From idea to solution.</h2>
                            <p>
                                Every project follows a clear process designed
                                around your business requirements.
                            </p>
                        </div>

                        <div className="project-workflow-grid">
                            {workflowSteps.map((step, index) => {
                                const Icon = step.icon;

                                return (
                                    <motion.div
                                        className="project-workflow-card"
                                        key={step.number}
                                        initial={{ opacity: 0, y: 18 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.15 }}
                                        transition={{
                                            duration: 0.4,
                                            delay: index * 0.08,
                                        }}
                                    >
                                        <div className="workflow-card-top">
                                            <span>{step.number}</span>
                                            <Icon size={22} aria-hidden="true" />
                                        </div>

                                        <h3>{step.title}</h3>
                                        <p>{step.description}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* CUSTOMIZATION CTA */}
                <section className="project-custom-cta">
                    <div className="product-container">
                        <div className="custom-cta-content">
                            <span>CUSTOM SOLUTIONS</span>

                            <h2>
                                Need something built
                                <br />
                                around your business?
                            </h2>

                            <p>
                                Tell us what you need. We can customize an
                                existing solution or build something
                                specifically for your requirements.
                            </p>

                            <Link to={bookingUrl}>
                                <span>Request Customization</span>
                                <Send size={17} aria-hidden="true" />
                            </Link>
                        </div>

                        <div className="custom-cta-visual" aria-hidden="true">
                            <Workflow size={80} strokeWidth={1.2} />
                        </div>
                    </div>
                </section>

                {/* BOTTOM ORDER CTA */}
                <section className="product-bottom-cta">
                    <div className="product-container">
                        <div>
                            <span>READY TO GET STARTED?</span>
                            <h2>Let&apos;s build something meaningful.</h2>
                        </div>

                        <Link to={bookingUrl}>
                            <span>Order This Project</span>
                            <ArrowUpRight size={19} aria-hidden="true" />
                        </Link>
                    </div>
                </section>

                {/* FULLSCREEN IMAGE VIEWER */}
                {activeImage && (
                    <div
                        className="project-image-lightbox"
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${project.title} fullscreen preview`}
                        onClick={() => setActiveImage(null)}
                    >
                        <button
                            type="button"
                            className="lightbox-close"
                            onClick={() => setActiveImage(null)}
                            aria-label="Close preview"
                        >
                            <X size={24} aria-hidden="true" />
                        </button>

                        <img
                            src={activeImage}
                            alt={`${project.title} fullscreen preview`}
                            onClick={(event) => event.stopPropagation()}
                        />
                    </div>
                )}
            </main>
        </MotionConfig>
    );
}