import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Play } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import MissionPlayground from './MissionPlayground';
import './Game.css';

const MissionInterface = ({ level, onBack }) => {
    const { completeMission } = useGame();
    const [activeMission, setActiveMission] = useState(null);

    const handleComplete = () => {
        if (activeMission) {
            completeMission(activeMission.id, activeMission.xp);
            setActiveMission(null);
        }
    };

    if (activeMission) {
        return (
            <MissionPlayground
                mission={activeMission}
                onComplete={handleComplete}
                onExit={() => setActiveMission(null)}
            />
        );
    }

    return (
        <div className="mission-interface">
            <button
                onClick={onBack}
                className="back-button"
            >
                <ArrowLeft size={16} /> Back to Map
            </button>

            <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">{level.title}</h2>
                <p className="text-gray-400">{level.description}</p>
            </div>

            <div className="mission-list">
                {level.missions.map((mission) => (
                    <motion.div
                        key={mission.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mission-card"
                    >
                        <div>
                            <h3 className="text-xl font-bold text-white mb-1">{mission.title}</h3>
                            <p className="text-gray-400 text-sm mb-2">{mission.description}</p>
                            <div className="mission-tag">
                                Objective: {mission.objective}
                            </div>
                        </div>

                        <div className="flex flex-col items-end gap-2">
                            <span className="text-yellow-400 font-bold text-sm">+{mission.xp} XP</span>
                            <button
                                onClick={() => setActiveMission(mission)}
                                className="start-btn"
                            >
                                <Play size={16} /> Start
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default MissionInterface;
