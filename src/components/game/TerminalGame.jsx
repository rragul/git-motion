import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Check, X } from 'lucide-react';
import './Game.css';

const TerminalGame = ({ mission, onComplete }) => {
    const [history, setHistory] = useState([
        { type: 'system', content: 'Welcome to Git Terminal v1.0' },
        { type: 'system', content: `Mission: ${mission.objective}` }
    ]);
    const [input, setInput] = useState('');
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const cmd = input.trim();
            if (!cmd) return;

            const newHistory = [...history, { type: 'user', content: cmd }];

            // Simple validation logic
            if (cmd === mission.expectedCommand) {
                newHistory.push({ type: 'success', content: 'Success! Command executed.' });
                setHistory(newHistory);
                setInput('');
                setTimeout(() => onComplete(), 1500);
            } else {
                newHistory.push({ type: 'error', content: `Error: Command not recognized. Try '${mission.expectedCommand}'` });
                setHistory(newHistory);
                setInput('');
            }
        }
    };

    return (
        <div className="terminal-game">
            <div className="terminal-header">
                <Terminal size={16} />
                <span>bash — 80x24</span>
            </div>
            <div className="terminal-body">
                {history.map((line, i) => (
                    <div key={i} className={`terminal-line ${line.type}`}>
                        {line.type === 'user' && <span className="prompt">$ </span>}
                        {line.content}
                    </div>
                ))}
                <div className="input-line">
                    <span className="prompt">$ </span>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleCommand}
                        autoFocus
                        className="terminal-input"
                        placeholder="Type command..."
                    />
                    <button
                        onClick={() => handleCommand({ key: 'Enter' })}
                        className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded text-xs text-white ml-2"
                    >
                        Run
                    </button>
                </div>
                <div ref={bottomRef} />
            </div>
        </div>
    );
};

export default TerminalGame;
