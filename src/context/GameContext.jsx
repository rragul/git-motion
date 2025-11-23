import React, { createContext, useContext, useState, useEffect } from 'react';
import { gameLevels } from '../data/gameData';

const GameContext = createContext();

export const useGame = () => useContext(GameContext);

export const GameProvider = ({ children }) => {
    const [gameState, setGameState] = useState(() => {
        const saved = localStorage.getItem('git-quest-state');
        return saved ? JSON.parse(saved) : {
            xp: 0,
            level: 1,
            completedMissions: [],
            unlockedBadges: [],
            currentStreak: 0,
            lastLogin: new Date().toISOString()
        };
    });

    useEffect(() => {
        localStorage.setItem('git-quest-state', JSON.stringify(gameState));
    }, [gameState]);

    // Calculate level whenever completedMissions changes
    useEffect(() => {
        let calculatedLevel = 1;

        // Sort levels by ID to ensure sequential checking
        const sortedLevels = [...gameLevels].sort((a, b) => a.id - b.id);

        for (const levelData of sortedLevels) {
            const allMissionsComplete = levelData.missions.every(m =>
                gameState.completedMissions.includes(m.id)
            );

            if (allMissionsComplete) {
                calculatedLevel = levelData.id + 1;
            } else {
                // If the current level is not complete, we stop progressing
                break;
            }
        }

        // Only update if the level has actually changed to avoid infinite loops
        if (calculatedLevel !== gameState.level) {
            setGameState(prev => ({
                ...prev,
                level: calculatedLevel
            }));
        }
    }, [gameState.completedMissions, gameState.level]);

    const completeMission = (missionId, xpReward) => {
        if (gameState.completedMissions.includes(missionId)) return;

        setGameState(prev => ({
            ...prev,
            xp: prev.xp + xpReward,
            completedMissions: [...prev.completedMissions, missionId]
        }));
    };

    const unlockBadge = (badgeId) => {
        if (gameState.unlockedBadges.includes(badgeId)) return;

        setGameState(prev => ({
            ...prev,
            unlockedBadges: [...prev.unlockedBadges, badgeId]
        }));
    };

    return (
        <GameContext.Provider value={{ gameState, completeMission, unlockBadge }}>
            {children}
        </GameContext.Provider>
    );
};
