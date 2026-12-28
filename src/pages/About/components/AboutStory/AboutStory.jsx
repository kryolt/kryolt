import { motion, MotionConfig } from "framer-motion";
import "./AboutStory.css";

const highlights = [
    { value: "Practical", label: "Real-world workflows" },
    { value: "Clarity", label: "Decision-ready data" },
    { value: "Reliable", label: "Maintainable builds" },
];

export default function AboutStory() {
    return (
        <MotionConfig reducedMotion="user">
            <section
                className="about-story"
                id="our-story"
                aria-labelledby="about-story-heading"
            >
                <div className="about-story-container">
                    <motion.div
                        className="about-story-left"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.55,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <span className="about-story-eyebrow">OUR STORY</span>

                        <h2 id="about-story-heading">
                            Making technology
                            <br />
                            <span>work for business.</span>
                        </h2>

                        <div className="about-story-highlights">
                            {highlights.map((item) => (
                                <div
                                    key={item.value}
                                    className="about-story-pill"
                                >
                                    <strong>{item.value}</strong>
                                    <span>{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-story-right"
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.6,
                            delay: 0.08,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <p className="about-story-lead">
                            KRYOLT is a technology and digital solutions company
                            focused on helping businesses work smarter through
                            practical solutions.
                        </p>

                        <p>
                            We believe technology should simplify work, not make
                            it more complicated. From understanding business data
                            to improving everyday workflows, our goal is to
                            solve real problems with thoughtful and reliable
                            solutions.
                        </p>

                        <p>
                            We bring together analytical thinking, technology
                            and a practical approach to create solutions that
                            make a meaningful difference to businesses.
                        </p>

                        <div className="about-story-signature">
                            <span
                                className="about-story-line"
                                aria-hidden="true"
                            />
                            <span>KRYOLT — Digital Solutions</span>
                        </div>
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}