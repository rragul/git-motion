import React, { useState } from 'react';
import { motion } from 'framer-motion';
import MissionMap from '../components/game/MissionMap';
import UserProfile from '../components/game/UserProfile';
import MissionInterface from '../components/game/MissionInterface';
import { GameProvider } from '../context/GameContext';
import './Quest.css';

const QuestContent = () => {
    const [selectedLevel, setSelectedLevel] = useState(null);

    return (
        <div className="quest-page">
            <div className="quest-container">
                <div className="quest-header">
                    <h1 className="quest-title">
                        Git Quest Mode
                    </h1>
                    <p className="quest-subtitle">Master Git through interactive missions and challenges.</p>
                </div>

                <UserProfile />

                <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    {selectedLevel ? (
                        <MissionInterface
                            level={selectedLevel}
                            onBack={() => setSelectedLevel(null)}
                        />
                    ) : (
                        <MissionMap onSelectLevel={setSelectedLevel} />
                    )}
                </motion.div>
            </div>
        </div>
    );
};

const Quest = () => {
    return (
        <GameProvider>
            <QuestContent />
        </GameProvider>
    );
};

export default Quest;
