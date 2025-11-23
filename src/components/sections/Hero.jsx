import React from 'react';
import { motion } from 'framer-motion';
import { FileCode, GitCommit, GitBranch, GitMerge, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import './Hero.css';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.5
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <section className="hero">
            <div className="container hero-content">
                <motion.div
                    className="hero-text"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="hero-title">
                        Master <span className="text-gradient">Git</span> <br />
                        Visually & Intuitively
                    </h1>
                    <p className="hero-subtitle">
                        Forget complex CLI commands. Understand the <strong>concepts</strong> behind Git through interactive animations and visual flows.
                    </p>
                    <div className="hero-actions">
                        <Button variant="primary" size="lg" href="#basics">Start Learning</Button>
                        <Button variant="outline" size="lg" href="#cheatsheet">View Cheatsheet</Button>
                    </div>
                </motion.div>

                <div className="hero-visual">
                    <motion.div
                        className="git-flow-anim"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {/* Step 1: Code */}
                        <motion.div className="flow-step" variants={itemVariants}>
                            <div className="icon-box code">
                                <FileCode size={24} />
                            </div>
                            <span className="step-label">Code</span>
                        </motion.div>

                        <motion.div className="arrow" variants={itemVariants}>
                            <ArrowRight size={20} />
                        </motion.div>

                        {/* Step 2: Commit */}
                        <motion.div className="flow-step" variants={itemVariants}>
                            <div className="icon-box commit">
                                <GitCommit size={24} />
                            </div>
                            <span className="step-label">Commit</span>
                        </motion.div>

                        <motion.div className="arrow" variants={itemVariants}>
                            <ArrowRight size={20} />
                        </motion.div>

                        {/* Step 3: Branch */}
                        <motion.div className="flow-step" variants={itemVariants}>
                            <div className="icon-box branch">
                                <GitBranch size={24} />
                            </div>
                            <span className="step-label">Branch</span>
                        </motion.div>

                        <motion.div className="arrow" variants={itemVariants}>
                            <ArrowRight size={20} />
                        </motion.div>

                        {/* Step 4: Merge */}
                        <motion.div className="flow-step" variants={itemVariants}>
                            <div className="icon-box merge">
                                <GitMerge size={24} />
                            </div>
                            <span className="step-label">Merge</span>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            <div className="hero-bg-glow"></div>
        </section>
    );
};

export default Hero;
