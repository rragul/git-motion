import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Archive, ArrowDown, ArrowUp, FileText } from 'lucide-react';
import Button from '../ui/Button';
import './Advanced.css';

const Advanced = () => {
    const [stashed, setStashed] = useState(false);

    return (
        <section id="advanced" className="advanced-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Advanced Workflows</h2>
                    <p className="section-desc">
                        Master powerful tools like <strong>Stash</strong> to manage your work in progress without committing.
                    </p>
                </div>

                <div className="advanced-demo">
                    <div className="stash-container">
                        {/* Working Directory */}
                        <div className="workspace-box">
                            <h3>Working Directory</h3>
                            <div className="file-slot">
                                <AnimatePresence>
                                    {!stashed && (
                                        <motion.div
                                            className="work-file"
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            layoutId="stash-file"
                                        >
                                            <FileText size={20} />
                                            <span>WIP Changes</span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Stash Shelf */}
                        <div className="stash-shelf">
                            <div className="shelf-icon"><Archive size={32} /></div>
                            <h3>Stash</h3>
                            <div className="shelf-slot">
                                <AnimatePresence>
                                    {stashed && (
                                        <motion.div
                                            className="stashed-file"
                                            initial={{ opacity: 0, y: -20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            layoutId="stash-file"
                                        >
                                            <FileText size={20} />
                                            <span>WIP Changes</span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    <div className="controls">
                        <Button
                            variant="primary"
                            onClick={() => setStashed(true)}
                            disabled={stashed}
                        >
                            <ArrowDown size={16} /> git stash
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => setStashed(false)}
                            disabled={!stashed}
                        >
                            <ArrowUp size={16} /> git stash pop
                        </Button>
                    </div>

                    <p className="control-hint">
                        Use <code>git stash</code> to save changes temporarily and clean your working directory.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Advanced;
