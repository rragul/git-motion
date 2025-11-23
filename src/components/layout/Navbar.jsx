import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GitBranch, Github, Gamepad2 } from 'lucide-react';
import Button from '../ui/Button';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();
    const isHome = location.pathname === '/';

    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    <GitBranch size={24} color="var(--accent-cyan)" />
                    <span className="logo-text">GitMotion</span>
                </Link>

                <div className="nav-links">
                    {isHome ? (
                        <>
                            <a href="#basics" className="nav-link">Basics</a>
                            <a href="#branching" className="nav-link">Branching</a>
                            <a href="#advanced" className="nav-link">Advanced</a>
                        </>
                    ) : (
                        <Link to="/" className="nav-link">Back to Home</Link>
                    )}
                </div>

                <div className="nav-actions">
                    <Link to="/quest">
                        <Button variant="secondary" size="sm" className="flex items-center gap-2">
                            <Gamepad2 size={18} />
                            <span>Quest Mode</span>
                        </Button>
                    </Link>

                    <Button
                        variant="ghost"
                        size="sm"
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Github size={20} />
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
