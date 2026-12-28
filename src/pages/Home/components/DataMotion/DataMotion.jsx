import React from "react";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    BarChart3,
    Database,
    TrendingUp,
    Zap,
    Activity,
    CircleCheck,
} from "lucide-react";
import "./DataMotion.css";

const bars = [35, 48, 42, 62, 55, 76, 65, 84, 72, 95, 80, 100];

const chartLabels = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN"];

export default function DataMotion() {
    return (
        <section className="data-motion" aria-labelledby="data-motion-heading">
            <div className="data-motion-container">
                <motion.div
                    className="data-motion-heading"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="data-motion-eyebrow">
                        <span className="eyebrow-dot" aria-hidden="true" />
                        INSIGHTS THAT DRIVE PROGRESS
                    </span>

                    <h2 id="data-motion-heading">
                        Better Data.
                        <span> Better Decisions.</span>
                    </h2>

                    <p>
                        We help businesses bring clarity to their data, simplify
                        everyday processes and make decisions with greater
                        confidence.
                    </p>
                </motion.div>

                <div className="motion-visual">
                    <div className="motion-grid-bg" aria-hidden="true" />
                    <div className="motion-glow motion-glow-one" aria-hidden="true" />
                    <div className="motion-glow motion-glow-two" aria-hidden="true" />

                    {/* Animated connection lines */}
                    <svg
                        className="motion-connections"
                        viewBox="0 0 1100 470"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        <motion.path
                            d="M150 120 C300 120 300 235 490 235"
                            initial={{ pathLength: 0, opacity: 0 }}
                            whileInView={{ pathLength: 1, opacity: 0.65 }}
                            viewport={{ once: true }}
                            transition={{ duration: 2 }}
                        />
                        <motion.path
                            d="M610 235 C800 235 800 120 960 120"
                            initial={{ pathLength: 0, opacity: 0 }}
                            whileInView={{ pathLength: 1, opacity: 0.65 }}
                            viewport={{ once: true }}
                            transition={{ duration: 2, delay: 0.3 }}
                        />
                        <motion.path
                            d="M550 290 C550 360 750 360 850 360"
                            initial={{ pathLength: 0, opacity: 0 }}
                            whileInView={{ pathLength: 1, opacity: 0.5 }}
                            viewport={{ once: true }}
                            transition={{ duration: 2, delay: 0.5 }}
                        />
                    </svg>

                    {/* Central visualization */}
                    <motion.div
                        className="data-core"
                        aria-hidden="true"
                        animate={{ rotate: 360 }}
                        transition={{
                            duration: 45,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    >
                        <div className="core-orbit orbit-one" />
                        <div className="core-orbit orbit-two" />
                        <div className="core-orbit orbit-three" />

                        <span className="orbit-node node-one" />
                        <span className="orbit-node node-two" />
                        <span className="orbit-node node-three" />

                        <div className="core-center">
                            <Database size={34} strokeWidth={1.7} />
                        </div>
                    </motion.div>

                    {/* Top left floating card */}
                    <motion.div
                        className="floating-card floating-card-top"
                        animate={{ y: [0, -9, 0] }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <div className="floating-icon blue-icon" aria-hidden="true">
                            <TrendingUp size={19} />
                        </div>
                        <div>
                            <small>Business Intelligence</small>
                            <strong>Clearer Insights</strong>
                        </div>
                        <span className="card-status" aria-hidden="true">
                            <CircleCheck size={14} />
                        </span>
                    </motion.div>

                    {/* Bottom left floating card */}
                    <motion.div
                        className="floating-card floating-card-bottom"
                        animate={{ y: [0, 9, 0] }}
                        transition={{
                            duration: 4.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <div className="floating-icon purple-icon" aria-hidden="true">
                            <Zap size={19} />
                        </div>
                        <div>
                            <small>Workflow Solutions</small>
                            <strong>Smarter Processes</strong>
                        </div>
                    </motion.div>

                    {/* Main chart */}
                    <motion.div
                        className="chart-card"
                        initial={{ opacity: 0, x: 35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="chart-card-header">
                            <div>
                                <span className="chart-label">
                                    ANALYTICS OVERVIEW
                                </span>
                                <h3>Business Performance</h3>
                            </div>
                            <div className="chart-header-icon" aria-hidden="true">
                                <BarChart3 size={20} />
                            </div>
                        </div>

                        <div className="chart-summary">
                            <div>
                                <span>Performance Trend</span>
                                <strong>Data Visualization</strong>
                            </div>
                            <span className="chart-live">
                                <i aria-hidden="true" /> LIVE PREVIEW
                            </span>
                        </div>

                        <div className="animated-chart">
                            <div className="chart-y-labels" aria-hidden="true">
                                <span>100</span>
                                <span>75</span>
                                <span>50</span>
                                <span>25</span>
                                <span>0</span>
                            </div>

                            <div className="chart-plot">
                                <div className="chart-lines" aria-hidden="true">
                                    {[1, 2, 3, 4, 5].map((item) => (
                                        <span key={item} />
                                    ))}
                                </div>

                                <div className="chart-bars">
                                    {bars.map((height, index) => (
                                        <motion.div
                                            className="chart-bar"
                                            key={`${height}-${index}`}
                                            initial={{ height: 0 }}
                                            whileInView={{
                                                height: `${height}%`,
                                            }}
                                            viewport={{ once: true }}
                                            transition={{
                                                duration: 1.1,
                                                delay: index * 0.07,
                                                ease: "easeOut",
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="chart-months">
                            {chartLabels.map((label) => (
                                <span key={label}>{label}</span>
                            ))}
                        </div>

                        <div className="chart-card-footer">
                            <span>
                                <i aria-hidden="true" /> Analytics
                            </span>
                            <span>
                                <i aria-hidden="true" /> Reporting
                            </span>
                            <span>
                                <i aria-hidden="true" /> Insights
                            </span>
                        </div>
                    </motion.div>

                    {/* Bottom right automation card */}
                    <motion.div
                        className="automation-card"
                        animate={{ y: [0, -7, 0] }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <div className="automation-icon" aria-hidden="true">
                            <Activity size={18} />
                        </div>
                        <div>
                            <small>Connected Workflows</small>
                            <strong>Data to Decisions</strong>
                        </div>
                        <ArrowUpRight size={17} aria-hidden="true" />
                    </motion.div>

                    <motion.span
                        className="data-particle particle-one"
                        aria-hidden="true"
                        animate={{
                            y: [0, -14, 0],
                            opacity: [0.3, 1, 0.3],
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                    />

                    <motion.span
                        className="data-particle particle-two"
                        aria-hidden="true"
                        animate={{
                            y: [0, 12, 0],
                            opacity: [0.3, 1, 0.3],
                        }}
                        transition={{ duration: 3.5, repeat: Infinity }}
                    />
                </div>

                <motion.div
                    className="data-motion-bottom"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="motion-step">
                        <span className="step-icon" aria-hidden="true">
                            <Database size={17} />
                        </span>
                        <span>Structured Data</span>
                    </div>

                    <ArrowUpRight className="step-arrow" size={17} aria-hidden="true" />

                    <div className="motion-step">
                        <span className="step-icon" aria-hidden="true">
                            <BarChart3 size={17} />
                        </span>
                        <span>Meaningful Insights</span>
                    </div>

                    <ArrowUpRight className="step-arrow" size={17} aria-hidden="true" />

                    <div className="motion-step">
                        <span className="step-icon" aria-hidden="true">
                            <Zap size={17} />
                        </span>
                        <span>Smarter Decisions</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}