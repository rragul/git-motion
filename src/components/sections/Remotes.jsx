import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Laptop, ArrowUp, ArrowDown, Github } from 'lucide-react';
import Button from '../ui/Button';
import './Remotes.css';

const Remotes = () => {
    const [action, setAction] = useState(null); // 'push' or 'pull'

    return (
        <section id="remotes" className="remotes-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Remote Repositories</h2>
                    <p className="section-desc">
                        Collaborate with others by syncing your local changes with a remote server like GitHub or GitLab.
                    </p>
                </div>

                <div className="remotes-demo">
                    <div className="remotes-container">
                        {/* Local Machine */}
                        <div className="remote-box local">
                            <div className="box-icon"><Laptop size={32} /></div>
                            <h3>Local Repo</h3>
                            <div className="commit-stack">
                                <div className="commit c1"></div>
                                <div className="commit c2"></div>
                                <motion.div
                                    className="commit c3"
                                    animate={{
                                        y: action === 'push' ? -150 : 0,
                                        opacity: action === 'push' ? 0 : 1
                                    }}
                                ></motion.div>
                            </div>
                        </div>

                        {/* Connection Area */}
                        <div className="connection-area">
                            <div className="connection-line"></div>

                            {/* Push Animation */}
                            {action === 'push' && (
                                <motion.div
                                    className="transfer-packet push"
                                    initial={{ y: 50, opacity: 0 }}
                                    animate={{ y: -50, opacity: 1 }}
                                    transition={{ duration: 0.8 }}
                                    onAnimationComplete={() => setAction(null)}
                                >
                                    <ArrowUp size={20} />
                                </motion.div>
                            )}

                            {/* Pull Animation */}
                            {action === 'pull' && (
                                <motion.div
                                    className="transfer-packet pull"
                                    initial={{ y: -50, opacity: 0 }}
                                    animate={{ y: 50, opacity: 1 }}
                                    transition={{ duration: 0.8 }}
                                    onAnimationComplete={() => setAction(null)}
                                >
                                    <ArrowDown size={20} />
                                </motion.div>
                            )}
                        </div>

                        {/* Remote Server */}
                        <div className="remote-box remote">
                            <div className="box-icon"><Cloud size={32} /></div>
                            <h3>Remote (Origin)</h3>
                            <div className="commit-stack">
                                <div className="commit c1"></div>
                                <div className="commit c2"></div>
                                <motion.div
                                    className="commit c3"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: action === 'push' ? 1 : 0 }} // Simplified logic
                                    transition={{ delay: 0.8 }}
                                ></motion.div>
                            </div>
                        </div>
                    </div>

                    <div className="controls">
                        <Button
                            variant="primary"
                            onClick={() => setAction('push')}
                            disabled={action !== null}
                        >
                            <ArrowUp size={16} /> git push
                        </Button>
                        <Button
                            variant="primary"
                            onClick={() => setAction('pull')}
                            disabled={action !== null}
                        >
                            <ArrowDown size={16} /> git pull
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Remotes;
