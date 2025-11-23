import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, GitMerge, GitPullRequest } from 'lucide-react';
import Button from '../ui/Button';
import './Branching.css';

const Branching = () => {
    const [mode, setMode] = useState('merge'); // 'merge' or 'rebase'

    return (
        <section id="branching" className="branching-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Branching & Merging</h2>
                    <p className="section-desc">
                        Branches allow you to work on features in isolation. Merging brings history together, while rebasing rewrites it for a linear history.
                    </p>
                </div>

                <div className="branching-demo">
                    <div className="mode-toggle">
                        <Button
                            variant={mode === 'merge' ? 'primary' : 'ghost'}
                            onClick={() => setMode('merge')}
                            size="sm"
                        >
                            <GitMerge size={16} /> Merge
                        </Button>
                        <Button
                            variant={mode === 'rebase' ? 'primary' : 'ghost'}
                            onClick={() => setMode('rebase')}
                            size="sm"
                        >
                            <GitPullRequest size={16} /> Rebase
                        </Button>
                    </div>

                    <div className="graph-container">
                        {/* Main Branch */}
                        <div className="branch-line main">
                            <span className="branch-label">main</span>
                            <div className="commit-node c1"></div>
                            <div className="commit-node c2"></div>
                            <div className="commit-node c3"></div>

                            {mode === 'merge' && (
                                <motion.div
                                    className="commit-node merge-commit"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 1 }}
                                >
                                    <GitMerge size={14} />
                                </motion.div>
                            )}
                        </div>

                        {/* Feature Branch */}
                        <motion.div
                            className={`branch-line feature ${mode}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <span className="branch-label">feature</span>
                            <div className="commit-node f1"></div>
                            <div className="commit-node f2"></div>
                        </motion.div>

                        {/* Connection Lines */}
                        <svg className="connections">
                            {/* Split from C2 */}
                            <path d="M 150 60 C 150 60, 180 140, 220 140" className="path-split" />

                            {mode === 'merge' ? (
                                // Merge back to Main
                                <motion.path
                                    d="M 380 140 C 420 140, 450 60, 450 60"
                                    className="path-merge"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ delay: 0.5, duration: 0.5 }}
                                />
                            ) : (
                                // Rebase: Feature moves to end of Main
                                <motion.path
                                    d="M 300 60 C 300 60, 330 140, 370 140"
                                    className="path-rebase"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                />
                            )}
                        </svg>
                    </div>

                    <div className="explanation">
                        <h3>{mode === 'merge' ? 'Git Merge' : 'Git Rebase'}</h3>
                        <p>
                            {mode === 'merge'
                                ? "Creates a new 'merge commit' that ties the two histories together. Preserves the exact history of events."
                                : "Moves the entire feature branch to begin on the tip of the main branch. Creates a linear history but rewrites commit hashes."}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Branching;
