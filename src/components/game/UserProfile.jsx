import React from 'react';
import { useGame } from '../../context/GameContext';
import { Trophy, Star, Zap } from 'lucide-react';
import './Game.css';

const UserProfile = () => {
  const { gameState } = useGame();

  return (
    <div className="user-profile">
      <div className="profile-info">
        <div className="avatar">
          Git
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Git Explorer</h2>
          <p className="text-gray-400">Level {gameState.level}</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-value text-yellow-400">
            <Star size={20} className="fill-current" />
            <span>{gameState.xp}</span>
          </div>
          <p className="stat-label">XP Earned</p>
        </div>

        <div className="stat-item">
          <div className="stat-value text-blue-400">
            <Trophy size={20} />
            <span>{gameState.completedMissions.length}</span>
          </div>
          <p className="stat-label">Missions</p>
        </div>

        <div className="stat-item">
          <div className="stat-value text-orange-400">
            <Zap size={20} className="fill-current" />
            <span>{gameState.currentStreak}</span>
          </div>
          <p className="stat-label">Day Streak</p>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
