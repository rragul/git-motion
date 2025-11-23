import React from 'react';
import { motion } from 'framer-motion';
import { gameLevels } from '../../data/gameData';
import { useGame } from '../../context/GameContext';
import { Lock, CheckCircle, MapPin } from 'lucide-react';
import './Game.css';

const MissionMap = ({ onSelectLevel }) => {
    const { gameState } = useGame();

    return (
        <div className="mission-map">
            <h2 className="text-2xl font-bold mb-6 text-white">Mission Map</h2>
            <div className="mission-grid">
                {gameLevels.map((level, index) => {
                    const isLocked = index + 1 > gameState.level;
                    const isCompleted = gameState.level > level.id; // Simplified logic

                    return (
                        <motion.div
                            key={level.id}
                            whileHover={!isLocked ? { scale: 1.05 } : {}}
                            className={`level-card ${isLocked ? 'locked' : ''}`}
                            onClick={() => !isLocked && onSelectLevel(level)}
                        >
                            <div className="level-header">
                                <div className="level-icon">
                                    {isLocked ? <Lock size={24} color="#9ca3af" /> : <MapPin size={24} color="#a78bfa" />}
                                </div>
                                {isCompleted && <CheckCircle size={24} color="#34d399" />}
                            </div>

                            <h3 className="level-title">{level.title}</h3>
                            <p className="level-world">{level.world}</p>
                            <p className="text-gray-300 text-sm">{level.description}</p>

                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: isCompleted ? '100%' : '0%' }}
                                />
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default MissionMap;
