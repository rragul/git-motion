import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight } from 'lucide-react';
import './Game.css';

const DragDropGame = ({ mission, onComplete }) => {
    const [files, setFiles] = useState([
        { id: 1, name: 'index.html', status: 'working' },
        { id: 2, name: 'style.css', status: 'working' },
        { id: 3, name: 'script.js', status: 'working' }
    ]);

    const moveFile = (id) => {
        setFiles(files.map(f =>
            f.id === id ? { ...f, status: 'staging' } : f
        ));

        // Check completion
        const remaining = files.filter(f => f.id !== id && f.status === 'working');
        if (remaining.length === 0) {
            setTimeout(() => onComplete(), 1000);
        }
    };

    return (
        <div className="drag-drop-game">
            <div className="area working-area">
                <h3>Working Directory</h3>
                <div className="file-list">
                    {files.filter(f => f.status === 'working').map(f => (
                        <motion.div
                            key={f.id}
                            layoutId={f.id}
                            className="file-item"
                            onClick={() => moveFile(f.id)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FileText size={24} />
                            <span>{f.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="arrow-divider">
                <ArrowRight size={32} />
                <span>git add</span>
            </div>

            <div className="area staging-area">
                <h3>Staging Area</h3>
                <div className="file-list">
                    {files.filter(f => f.status === 'staging').map(f => (
                        <motion.div
                            key={f.id}
                            layoutId={f.id}
                            className="file-item staged"
                        >
                            <FileText size={24} />
                            <span>{f.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DragDropGame;
