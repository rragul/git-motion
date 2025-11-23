import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitCommit, Plus } from 'lucide-react';
import Button from '../ui/Button';
import './Basics.css';

const Basics = () => {
    const [commits, setCommits] = useState([
        { id: 1, message: 'Initial commit', hash: 'a1b2c3d' },
        { id: 2, message: 'Add navbar', hash: 'e5f6g7h' },
    ]);

    const addCommit = () => {
        const newId = commits.length + 1;
        const newCommit = {
            id: newId,
            message: `Feature update ${newId}`,
            hash: Math.random().toString(16).substr(2, 7)
        };
        setCommits([...commits, newCommit]);
    };

    return (
        <section id="basics" className="basics-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Git Basics</h2>
                    <p className="section-desc">
                        Git records changes in a timeline of <strong>commits</strong>. Each commit is a snapshot of your project at a specific point in time.
                    </p>
                </div>

                <div className="timeline-demo">
                    <div className="timeline-container">
                        <div className="timeline-line"></div>
                        <AnimatePresence>
                            {commits.map((commit, index) => (
                                <motion.div
                                    key={commit.id}
                                    className="timeline-node"
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                                >
                                    <div className="node-circle">
                                        <GitCommit size={20} />
                                    </div>
                                    <div className="node-info">
                                        <span className="commit-hash">{commit.hash}</span>
                                        <span className="commit-msg">{commit.message}</span>
                                    </div>
                                    {index < commits.length - 1 && (
                                        <motion.div
                                            className="node-connector"
                                            initial={{ width: 0 }}
                                            animate={{ width: '100px' }}
                                        />
                                    )}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    <div className="demo-controls">
                        <Button onClick={addCommit} variant="primary" size="md">
                            <Plus size={18} />
                            Make Commit
                        </Button>
                        <p className="control-hint">Click to simulate adding a commit to the timeline</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Basics;
