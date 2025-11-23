import React from 'react';
import { GitBranch, Heart } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <div className="logo">
                        <GitBranch size={20} color="var(--accent-cyan)" />
                        <span className="logo-text">GitMotion</span>
                    </div>
                    <p className="footer-desc">
                        Master Git through interactive visualizations and animations.
                    </p>
                </div>

                <div className="footer-links">
                    <div className="link-group">
                        <h4>Learn</h4>
                        <a href="#basics">Basics</a>
                        <a href="#branching">Branching</a>
                        <a href="#advanced">Advanced</a>
                    </div>
                    <div className="link-group">
                        <h4>Resources</h4>
                        <a href="#cheatsheet">Cheatsheet</a>
                        <a href="#mistakes">Common Mistakes</a>
                        <a href="#cli">CLI Commands</a>
                    </div>
                    <div className="link-group">
                        <h4>Project</h4>
                        <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
                        <a href="#">About</a>
                        <a href="#">Contact</a>
                    </div>
                </div>
            </div>

            <div className="container footer-bottom">
                <p>&copy; {new Date().getFullYear()} GitMotion. All rights reserved.</p>
                <p className="made-with">
                    Made with <Heart size={14} fill="var(--accent-red)" color="var(--accent-red)" /> for developers.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
