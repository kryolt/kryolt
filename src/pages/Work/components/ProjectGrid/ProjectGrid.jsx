import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { Link } from "react-router-dom";

import {
    projectCategories,
    getProjectsByCategory,
} from "../../../../data/projects";

import "./ProjectGrid.css";

export default function ProjectGrid({ activeCategory }) {
    const category = projectCategories.find(
        (item) => item.id === activeCategory
    );

    const categoryProjects = getProjectsByCategory(activeCategory);

    if (!category) return null;

    return (
        <MotionConfig reducedMotion="user">
            <section
                className="project-grid-section"
                id="category-projects"
                aria-labelledby="project-grid-heading"
            >
                <div className="project-grid-container">
                    <div className="project-grid-heading">
                        <div>
                            <span className="project-grid-eyebrow">
                                OUR PORTFOLIO
                            </span>

                            <h2 id="project-grid-heading">
                                {category.title}
                                <span> Projects.</span>
                            </h2>

                            <p>
                                Explore projects and solutions from this
                                category.
                            </p>
                        </div>

                        <span className="project-total">
                            {String(categoryProjects.length).padStart(2, "0")}{" "}
                            PROJECTS
                        </span>
                    </div>

                    {categoryProjects.length > 0 ? (
                        <div className="project-grid">
                            {categoryProjects.map((project, index) => (
                                <motion.article
                                    className="project-card"
                                    key={project.id}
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
                                        to={`/work/${project.slug}`}
                                        className="project-card-link"
                                    >
                                        <div className="project-card-visual">
                                            <img
                                                src={project.thumbnail}
                                                alt={project.title}
                                                loading="lazy"
                                            />

                                            <span className="project-image-category">
                                                {category.title}
                                            </span>

                                            <span
                                                className="project-image-arrow"
                                                aria-hidden="true"
                                            >
                                                <ArrowUpRight size={19} />
                                            </span>
                                        </div>

                                        <div className="project-card-content">
                                            <span className="project-category">
                                                {project.technologies?.join(
                                                    " · "
                                                )}
                                            </span>

                                            <h3>{project.title}</h3>

                                            <p>{project.description}</p>

                                            <div className="project-card-footer">
                                                <span>VIEW PROJECT</span>
                                                <ArrowUpRight
                                                    size={17}
                                                    aria-hidden="true"
                                                />
                                            </div>
                                        </div>
                                    </Link>
                                </motion.article>
                            ))}
                        </div>
                    ) : (
                        <div className="project-empty-state">
                            <div
                                className="project-empty-icon"
                                aria-hidden="true"
                            >
                                <FolderOpen size={28} />
                            </div>

                            <h3>Projects coming soon.</h3>

                            <p>
                                We&apos;re preparing projects for this category.
                                Check back soon to explore our work.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </MotionConfig>
    );
}