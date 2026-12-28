import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";

import {
    BarChart3,
    FileSpreadsheet,
    Database,
    Workflow,
    ArrowUpRight,
} from "lucide-react";

import {
    projectCategories,
    getProjectsByCategory,
} from "../../../../data/projects";

import "./ServiceCategories.css";

const icons = {
    analytics: BarChart3,
    excel: FileSpreadsheet,
    "data-management": Database,
    automation: Workflow,
};

const isDevelopment = import.meta.env.DEV;

function getVisibleProjects(categoryId) {
    return getProjectsByCategory(categoryId).filter((project) => {
        // Local development: only explicitly marked test projects.
        if (isDevelopment) {
            return project.isTest === true;
        }

        // Production: only published, genuine projects.
        return (
            project.isPublished === true &&
            project.isDemo !== true &&
            project.isTest !== true
        );
    });
}

export default function ServiceCategories() {
    return (
        <MotionConfig reducedMotion="user">
            <section
                className="service-categories"
                id="service-categories"
                aria-labelledby="service-categories-heading"
            >
                <div className="service-categories-container">
                    <div className="service-categories-heading">
                        <span className="service-categories-eyebrow">
                            WHAT WE BUILD
                        </span>

                        <h2 id="service-categories-heading">
                            Explore our <span>solutions.</span>
                        </h2>

                        <p>
                            Explore our work across data analytics, reporting,
                            data management and automation.
                        </p>
                    </div>

                    <div className="service-categories-grid">
                        {projectCategories.map((category, index) => {
                            const Icon = icons[category.id];
                            const count = getVisibleProjects(category.id).length;
                            const projectLabel = isDevelopment
                                ? "TEST PROJECTS"
                                : "PUBLISHED PROJECTS";

                            return (
                                <motion.div
                                    key={category.id}
                                    className="service-category-slot"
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
                                        to={`/work/${category.id}`}
                                        className="service-category-card"
                                    >
                                        <div className="category-card-top">
                                            <div
                                                className="category-icon"
                                                aria-hidden="true"
                                            >
                                                {Icon && <Icon size={23} />}
                                            </div>

                                            <ArrowUpRight
                                                size={19}
                                                aria-hidden="true"
                                            />
                                        </div>

                                        <span className="category-number">
                                            {category.number} / 04
                                        </span>

                                        <h3>{category.title}</h3>

                                        <p>{category.description}</p>

                                        <div className="category-card-footer">
                                            <span>
                                                {String(count).padStart(2, "0")}{" "}
                                                {projectLabel}
                                            </span>

                                            <span className="category-card-cta">
                                                VIEW PROJECTS
                                                <ArrowUpRight
                                                    size={14}
                                                    aria-hidden="true"
                                                />
                                            </span>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}