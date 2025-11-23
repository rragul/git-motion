import React from 'react';
import TerminalGame from './TerminalGame';
import DragDropGame from './DragDropGame';
import { X } from 'lucide-react';
import './Game.css';

const MissionPlayground = ({ mission, onComplete, onExit }) => {
    return (
        <div className="mission-playground">
            <div className="playground-header">
                <div>
                    <h2 className="text-xl font-bold text-white">{mission.title}</h2>
                    <p className="text-gray-400 text-sm">{mission.description}</p>
                </div>
                <button onClick={onExit} className="exit-btn">
                    <X size={20} />
                </button>
            </div>

            <div className="playground-content">
                {mission.type === 'command' && (
                    <TerminalGame mission={mission} onComplete={onComplete} />
                )}
                {mission.type === 'drag-drop' && (
                    <DragDropGame mission={mission} onComplete={onComplete} />
                )}
                {/* Fallback for unimplemented types */}
                {!['command', 'drag-drop'].includes(mission.type) && (
                    <div className="text-center text-gray-400 p-12">
                        Mission type not yet implemented.
                        <button
                            onClick={onComplete}
                            className="block mx-auto mt-4 px-4 py-2 bg-purple-600 rounded text-white"
                        >
                            Auto Complete
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MissionPlayground;
