import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
    BarChart3,
    FileSpreadsheet,
    Database,
    Workflow,
    ArrowUpRight,
    Check,
} from "lucide-react";

import "./ServiceList.css";

const services = [
    {
        number: "01",
        categoryId: "analytics",
        icon: BarChart3,
        title: "Data Analytics &",
        highlight: "Business Intelligence",
        description:
            "Turn raw business data into meaningful insights through interactive dashboards, reports and visual analytics.",
        features: [
            "Power BI Dashboards",
            "Business Performance Reports",
            "Data Visualization",
        ],
        tag: "INSIGHTS & DECISIONS",
    },
    {
        number: "02",
        categoryId: "excel",
        icon: FileSpreadsheet,
        title: "Excel &",
        highlight: "MIS Reporting",
        description:
            "Simplify everyday reporting with organized Excel solutions, automated reports and professional MIS systems.",
        features: [
            "Advanced Excel Solutions",
            "MIS Reporting",
            "Excel Dashboards",
        ],
        tag: "REPORTING & CONTROL",
    },
    {
        number: "03",
        categoryId: "data-management",
        icon: Database,
        title: "Data Cleaning &",
        highlight: "Management",
        description:
            "Make your business data accurate, consistent and ready for reporting, analysis and better decision-making.",
        features: [
            "Data Cleaning",
            "Data Organization",
            "Data Transformation",
        ],
        tag: "ACCURACY & QUALITY",
    },
    {
        number: "04",
        categoryId: "automation",
        icon: Workflow,
        title: "Data & Workflow",
        highlight: "Automation",
        description:
            "Reduce repetitive manual work with practical automation solutions that improve efficiency and save time.",
        features: [
            "Report Automation",
            "Workflow Automation",
            "Process Improvement",
        ],
        tag: "EFFICIENCY & GROWTH",
    },
];

export default function ServiceList() {
    return (
        <section
            id="service-list"
            className="service-list-section"
            aria-labelledby="service-list-heading"
        >
            <div className="service-list-container">
                <div className="service-list-heading">
                    <div>
                        <span className="service-list-eyebrow">
                            WHAT WE OFFER
                        </span>

                        <h2 id="service-list-heading">
                            Practical solutions.
                            <br />
                            <span>Real business value.</span>
                        </h2>
                    </div>

                    <p>
                        From organizing business data to automating everyday
                        operations, we provide solutions built around your needs.
                    </p>
                </div>

                <div className="service-cards-grid">
                    {services.map((service, index) => {
                        const Icon = service.icon;

                        return (
                            <motion.article
                                className="service-card"
                                key={service.number}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.08,
                                }}
                            >
                                <div className="service-card-top">
                                    <span className="service-card-number">
                                        {service.number}
                                    </span>

                                    <div
                                        className="service-card-icon"
                                        aria-hidden="true"
                                    >
                                        <Icon size={22} strokeWidth={1.75} />
                                    </div>
                                </div>

                                <div className="service-card-content">
                                    <span className="service-card-tag">
                                        {service.tag}
                                    </span>

                                    <h3>
                                        {service.title}
                                        <br />
                                        <span>{service.highlight}</span>
                                    </h3>

                                    <p>{service.description}</p>
                                </div>

                                <ul className="service-card-features">
                                    {service.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="service-feature"
                                        >
                                            <Check size={15} aria-hidden="true" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    to={`/work/${service.categoryId}`}
                                    className="service-card-link"
                                >
                                    <span>Explore Related Projects</span>
                                    <ArrowUpRight size={18} aria-hidden="true" />
                                </Link>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}