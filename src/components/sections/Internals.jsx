import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, Database, Layers } from 'lucide-react';
import Button from '../ui/Button';
import './Internals.css';

const Internals = () => {
    const [fileState, setFileState] = useState('working'); // 'working', 'staging', 'repo'

    const moveFile = (newState) => {
        setFileState(newState);
    };

    return (
        <section id="internals" className="internals-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Git Internals: The Three States</h2>
                    <p className="section-desc">
                        Git manages your files in three main areas. Understanding this flow is key to mastering Git.
                    </p>
                </div>

                <div className="states-demo">
                    <div className="states-container">
                        {/* Working Directory */}
                        <div className={`state-box working ${fileState === 'working' ? 'active' : ''}`}>
                            <div className="state-icon"><FileText size={24} /></div>
                            <h3>Working Directory</h3>
                            <p>Where you edit files</p>
                        </div>

                        <ArrowRight className="state-arrow" size={24} />

                        {/* Staging Area */}
                        <div className={`state-box staging ${fileState === 'staging' ? 'active' : ''}`}>
                            <div className="state-icon"><Layers size={24} /></div>
                            <h3>Staging Area</h3>
                            <p>Prepares for commit</p>
                        </div>

                        <ArrowRight className="state-arrow" size={24} />

                        {/* Repository */}
                        <div className={`state-box repo ${fileState === 'repo' ? 'active' : ''}`}>
                            <div className="state-icon"><Database size={24} /></div>
                            <h3>Repository</h3>
                            <p>Permanent history</p>
                        </div>

                        {/* Animated File */}
                        <motion.div
                            className="moving-file"
                            animate={{
                                x: fileState === 'working' ? -250 : fileState === 'staging' ? 0 : 250,
                                scale: fileState === 'repo' ? 0.8 : 1
                            }}
                            transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        >
                            <FileText size={20} />
                            <span>file.txt</span>
                        </motion.div>
                    </div>

                    <div className="controls">
                        <Button
                            variant={fileState === 'working' ? 'primary' : 'outline'}
                            onClick={() => moveFile('working')}
                            disabled={fileState === 'working'}
                        >
                            Reset
                        </Button>
                        <Button
                            variant={fileState === 'working' ? 'primary' : 'outline'}
                            onClick={() => moveFile('staging')}
                            disabled={fileState !== 'working'}
                        >
                            git add
                        </Button>
                        <Button
                            variant={fileState === 'staging' ? 'primary' : 'outline'}
                            onClick={() => moveFile('repo')}
                            disabled={fileState !== 'staging'}
                        >
                            git commit
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Internals;
