import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    BarChart3,
    FileSpreadsheet,
    Database,
    Workflow,
    ArrowUpRight,
} from "lucide-react";

import "./ServicesOverview.css";

const services = [
    {
        number: "01",
        categoryId: "analytics",
        title: "Data Analytics & BI",
        description:
            "Turn complex business data into clear dashboards, reports and actionable insights.",
        icon: BarChart3,
        tags: ["Power BI", "SQL", "Python"],
    },
    {
        number: "02",
        categoryId: "excel",
        title: "Excel & MIS Reporting",
        description:
            "Build structured Excel dashboards, automated reports and reliable MIS systems.",
        icon: FileSpreadsheet,
        tags: ["Excel", "Dashboards", "MIS"],
    },
    {
        number: "03",
        categoryId: "data-management",
        title: "Data Cleaning & Management",
        description:
            "Organize, clean and structure business data for better accuracy and usability.",
        icon: Database,
        tags: ["Data Cleaning", "Formatting", "Validation"],
    },
    {
        number: "04",
        categoryId: "automation",
        title: "Data & Workflow Automation",
        description:
            "Simplify repetitive tasks and improve everyday business workflows through automation.",
        icon: Workflow,
        tags: ["Automation", "Workflows", "Reporting"],
    },
];

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 22,
    },
    visible: (index) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.45,
            delay: index * 0.08,
            ease: "easeOut",
        },
    }),
};

export default function ServicesOverview() {
    return (
        <section
            className="home-services"
            id="home-services"
            aria-labelledby="home-services-heading"
        >
            <div className="home-services-container">
                {/* SECTION HEADING */}
                <motion.div
                    className="home-services-heading"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                >
                    <div>
                        <span className="home-section-eyebrow">WHAT WE DO</span>

                        <h2 id="home-services-heading">
                            Practical solutions.
                            <br />
                            <span>Meaningful results.</span>
                        </h2>
                    </div>

                    <p>
                        From business intelligence to workflow automation, we build
                        practical digital solutions that help businesses work
                        smarter and make better decisions.
                    </p>
                </motion.div>

                {/* SERVICES GRID */}
                <div className="home-services-grid">
                    {services.map((service, index) => {
                        const Icon = service.icon;

                        return (
                            <motion.div
                                key={service.categoryId}
                                className="home-service-card"
                                custom={index}
                                variants={cardVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{
                                    once: true,
                                    amount: 0.15,
                                }}
                            >
                                <Link
                                    to={`/work/${service.categoryId}`}
                                    className="home-service-link"
                                    aria-label={`Explore ${service.title} projects`}
                                >
                                    {/* CARD TOP */}
                                    <div className="home-service-top">
                                        <div
                                            className="home-service-icon"
                                            aria-hidden="true"
                                        >
                                            <Icon size={23} strokeWidth={1.75} />
                                        </div>

                                        <span className="home-service-number">
                                            {service.number}
                                        </span>
                                    </div>

                                    {/* CARD CONTENT */}
                                    <div className="home-service-content">
                                        <h3>{service.title}</h3>
                                        <p>{service.description}</p>
                                    </div>

                                    {/* SERVICE TAGS */}
                                    <ul className="home-service-tags">
                                        {service.tags.map((tag) => (
                                            <li key={tag}>{tag}</li>
                                        ))}
                                    </ul>

                                    {/* CARD FOOTER */}
                                    <div className="home-service-bottom">
                                        <span>EXPLORE RELATED PROJECTS</span>
                                        <ArrowUpRight
                                            size={18}
                                            strokeWidth={2}
                                            aria-hidden="true"
                                        />
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>

                {/* SECTION FOOTER */}
                <div className="home-services-footer">
                    <span>FIND THE RIGHT SOLUTION FOR YOUR BUSINESS</span>

                    <Link to="/services">
                        <span>Explore All Services</span>
                        <ArrowUpRight
                            size={18}
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                    </Link>
                </div>
            </div>
        </section>
    );
}