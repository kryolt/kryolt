import { Link, useParams, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    ArrowUpRight,
    BriefcaseBusiness,
    BarChart3,
    FileSpreadsheet,
    Database,
    Workflow,
} from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

import {
    projectCategories,
    getProjectsByCategory,
} from "../../data/projects";

import "./CategoryGallery.css";

const isDevelopment = import.meta.env.DEV;

const categoryVisuals = {
    analytics: {
        icon: BarChart3,
        badge: "BI & KPIs",
        bars: [86, 64, 94, 72],
        summary: "Interactive reporting & visual trends",
    },
    excel: {
        icon: FileSpreadsheet,
        badge: "MIS & Sheets",
        bars: [78, 92, 68, 84],
        summary: "Structured models & automated summaries",
    },
    "data-management": {
        icon: Database,
        badge: "Data Hygiene",
        bars: [90, 76, 82, 95],
        summary: "Clean schemas & deduplicated records",
    },
    automation: {
        icon: Workflow,
        badge: "Pipelines",
        bars: [74, 88, 91, 80],
        summary: "Repeatable flows & faster turnaround",
    },
};

function isProjectVisible(project) {
    // Local development: allow testing projects
    if (isDevelopment && project.isTest === true) {
        return true;
    }

    // Production: only published real projects
    return (
        project.isPublished === true &&
        project.isDemo !== true &&
        project.isTest !== true
    );
}

export default function CategoryGallery() {
    const { categoryId } = useParams();
    const navigate = useNavigate();

    const category = projectCategories.find(
        (item) => item.id === categoryId
    );

    if (!category) {
        return (
            <div className="gallery-not-found">
                <h2>Category not found.</h2>
                <Link to="/work">Back to Work</Link>
            </div>
        );
    }

    const categoryProjects = getProjectsByCategory(categoryId).filter(
        isProjectVisible
    );

    const visual = categoryVisuals[category.id] || {
        icon: BriefcaseBusiness,
        badge: "Solutions",
        bars: [75, 85, 70, 90],
        summary: "Practical digital & data deliverables",
    };
    const VisualIcon = visual.icon;

    return (
        <MotionConfig reducedMotion="user">
            <main className="category-gallery-page">
                {/* CATEGORY HERO */}
                <section
                    className="gallery-hero"
                    aria-labelledby="gallery-hero-heading"
                >
                    <div className="gallery-hero-grid" aria-hidden="true" />
                    <div className="gallery-hero-orb" aria-hidden="true" />

                    <div className="gallery-container">
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="gallery-back-link"
                        >
                            <ArrowLeft size={17} aria-hidden="true" />
                            <span>Go Back</span>
                        </button>

                        <div className="gallery-hero-content">
                            <motion.div
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.55,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                            >
                                <span className="gallery-eyebrow">
                                    <span
                                        className="gallery-eyebrow-dot"
                                        aria-hidden="true"
                                    />
                                    KRYOLT COLLECTION / {category.number}
                                </span>

                                <h1 id="gallery-hero-heading">
                                    {category.title}
                                    <span>.</span>
                                </h1>

                                <p>{category.description}</p>

                                <div className="gallery-count">
                                    {String(categoryProjects.length).padStart(
                                        2,
                                        "0"
                                    )}{" "}
                                    PROJECTS AVAILABLE
                                </div>
                            </motion.div>

                            <motion.aside
                                className={`gallery-visual gallery-${category.id}`}
                                aria-label={`${category.title} preview`}
                                initial={{ opacity: 0, y: 22 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.62,
                                    delay: 0.12,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                            >
                                <div className="gallery-visual-top">
                                    <span className="gallery-visual-icon" aria-hidden="true">
                                        <VisualIcon size={20} />
                                    </span>
                                    <span className="gallery-visual-badge">
                                        {visual.badge}
                                    </span>
                                </div>

                                <div className="gallery-visual-bars" aria-hidden="true">
                                    {visual.bars.map((height, idx) => (
                                        <div
                                            key={idx}
                                            className="gallery-visual-bar-wrap"
                                        >
                                            <span
                                                className="gallery-visual-bar"
                                                style={{ height: `${height}%` }}
                                            />
                                        </div>
                                    ))}
                                </div>

                                <div className="gallery-visual-meta">
                                    <strong>{category.number}</strong>
                                    <div>
                                        <span>KRYOLT</span>
                                        <small>{visual.summary}</small>
                                    </div>
                                </div>
                            </motion.aside>
                        </div>
                    </div>
                </section>

                {/* PROJECT GALLERY */}
                <section
                    className="gallery-projects"
                    aria-labelledby="gallery-projects-heading"
                >
                    <div className="gallery-container">
                        <div className="gallery-section-heading">
                            <div>
                                <span>OUR SELECTED WORK</span>
                                <h2 id="gallery-projects-heading">
                                    Explore <span>projects.</span>
                                </h2>
                            </div>
                        </div>

                        {categoryProjects.length > 0 ? (
                            <div className="gallery-project-grid">
                                {categoryProjects.map((project, index) => (
                                    <motion.article
                                        key={project.id}
                                        className="gallery-project-card"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.15 }}
                                        transition={{
                                            duration: 0.42,
                                            delay: index * 0.08,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                    >
                                        <Link
                                            to={`/work/project/${project.slug}`}
                                        >
                                            <div className="gallery-project-image">
                                                {/* Fallback preview */}
                                                <div
                                                    className="gallery-image-fallback"
                                                    aria-hidden="true"
                                                >
                                                    <strong>KRYOLT</strong>
                                                    <span>PROJECT PREVIEW</span>
                                                </div>

                                                <img
                                                    src={project.thumbnail}
                                                    alt={project.title}
                                                    loading="lazy"
                                                    onError={(event) => {
                                                        event.currentTarget.style.display =
                                                            "none";
                                                    }}
                                                />

                                                {project.isTest && (
                                                    <span className="gallery-demo-badge">
                                                        TEST PROJECT
                                                    </span>
                                                )}

                                                <span
                                                    className="gallery-project-arrow"
                                                    aria-hidden="true"
                                                >
                                                    <ArrowUpRight size={20} />
                                                </span>
                                            </div>

                                            <div className="gallery-project-info">
                                                <div className="gallery-project-tools">
                                                    {project.technologies?.join(
                                                        " · "
                                                    )}
                                                </div>

                                                <h3>{project.title}</h3>

                                                <p>{project.description}</p>

                                                <div className="gallery-project-bottom">
                                                    <span>VIEW PROJECT</span>
                                                    <ArrowUpRight
                                                        size={18}
                                                        aria-hidden="true"
                                                    />
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.article>
                                ))}
                            </div>
                        ) : (
                            <motion.div
                                className="gallery-empty"
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4 }}
                            >
                                <div
                                    className="gallery-empty-icon"
                                    aria-hidden="true"
                                >
                                    <BriefcaseBusiness size={25} />
                                </div>

                                <span>PROJECT COLLECTION</span>

                                <h3>New projects are coming soon.</h3>

                                <p>
                                    We are preparing project demonstrations for
                                    this category. You can still tell us what
                                    you need and discuss your requirements.
                                </p>

                                <Link to="/contact">
                                    <span>Discuss Your Project</span>
                                    <ArrowUpRight size={18} aria-hidden="true" />
                                </Link>
                            </motion.div>
                        )}
                    </div>
                </section>
            </main>
        </MotionConfig>
    );
}