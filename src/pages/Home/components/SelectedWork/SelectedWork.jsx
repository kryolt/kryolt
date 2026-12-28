import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
    ArrowUpRight,
    ArrowRight,
    BriefcaseBusiness,
} from "lucide-react";

import {
    projects,
    projectCategories,
} from "../../../../data/projects";

import "./SelectedWork.css";


const publishedProjects = projects
    .filter((project) => (
        project.isPublished === true &&
        project.isDemo !== true &&
        project.isTest !== true
    ))
    .slice(0, 4);


export default function SelectedWork() {

    return (
        <section className="home-selected-work" id="selected-work">

            <div className="home-selected-container">

                {/* SECTION HEADING */}

                <motion.div
                    className="selected-work-heading"
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55 }}
                >

                    <div>

                        <span className="selected-work-eyebrow">
                            OUR WORK
                        </span>

                        <h2>
                            Ideas into
                            <br />
                            <span>meaningful work.</span>
                        </h2>

                    </div>


                    <div className="selected-work-intro">

                        <p>
                            Explore our analytical projects, digital
                            solutions and practical work designed
                            around real business requirements.
                        </p>

                        <Link
                            to="/work"
                            className="selected-view-all"
                        >
                            View All Projects
                            <ArrowUpRight size={18} />
                        </Link>

                    </div>

                </motion.div>


                {/* PROJECT GRID */}

                {publishedProjects.length > 0 ? (

                    <div className="selected-project-grid">

                        {publishedProjects.map((project, index) => {

                            const category = projectCategories.find(
                                (item) => item.id === project.category
                            );

                            return (

                                <motion.article
                                    key={project.id || project.slug}
                                    className="selected-project-card"
                                    initial={{
                                        opacity: 0,
                                        y: 25,
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    viewport={{
                                        once: true,
                                        amount: 0.15,
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.08,
                                    }}
                                >

                                    <Link
                                        to={`/work/project/${project.slug}`}
                                        className="selected-project-link"
                                    >

                                        {/* PROJECT IMAGE */}

                                        <div className="selected-project-image">

                                            <div className="selected-project-fallback">
                                                <strong>KRYOLT</strong>
                                                <span>PROJECT PREVIEW</span>
                                            </div>

                                            {project.thumbnail && (
                                                <img
                                                    src={project.thumbnail}
                                                    alt={project.title}
                                                    loading="lazy"
                                                    onError={(event) => {
                                                        event.currentTarget.style.display = "none";
                                                    }}
                                                />
                                            )}

                                            <span className="selected-project-arrow">
                                                <ArrowUpRight size={22} />
                                            </span>

                                        </div>


                                        {/* PROJECT INFORMATION */}

                                        <div className="selected-project-info">

                                            <span className="selected-project-category">
                                                {category?.title || "KRYOLT PROJECT"}
                                            </span>

                                            <div className="selected-project-title">

                                                <h3>{project.title}</h3>

                                                <ArrowUpRight size={21} />

                                            </div>

                                            <p>
                                                {project.description}
                                            </p>

                                            <span className="selected-project-explore">
                                                EXPLORE PROJECT
                                            </span>

                                        </div>

                                    </Link>

                                </motion.article>

                            );

                        })}

                    </div>

                ) : (

                    /* EMPTY STATE */

                    <motion.div
                        className="selected-work-empty"
                        initial={{
                            opacity: 0,
                            y: 18,
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                        }}
                        viewport={{
                            once: true,
                        }}
                        transition={{
                            duration: 0.5,
                        }}
                    >

                        <div className="selected-empty-icon">
                            <BriefcaseBusiness size={27} />
                        </div>

                        <span>PROJECT SHOWCASE</span>

                        <h3>
                            Our work is taking shape.
                        </h3>

                        <p>
                            We are preparing practical projects and
                            demonstrations. Our published work will
                            appear here soon.
                        </p>

                        <Link to="/work">
                            Explore Our Work
                            <ArrowRight size={18} />
                        </Link>

                    </motion.div>

                )}


                {/* BOTTOM CTA */}

                <div className="selected-work-footer">

                    <span>
                        HAVE A PROJECT IN MIND?
                    </span>

                    <Link to="/contact">
                        Let's Talk
                        <ArrowUpRight size={18} />
                    </Link>

                </div>

            </div>

        </section>
    );
}