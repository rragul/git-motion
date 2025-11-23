import React from 'react';
import { AlertTriangle, Terminal, CheckCircle } from 'lucide-react';
import './Cheatsheet.css';

const Cheatsheet = () => {
    const mistakes = [
        {
            title: 'Committed to wrong branch',
            fix: 'git reset HEAD~1',
            desc: 'Undoes the last commit but keeps changes in working directory.'
        },
        {
            title: 'Forgot to add a file',
            fix: 'git commit --amend',
            desc: 'Adds changes to the previous commit without creating a new one.'
        },
        {
            title: 'Messy commit history',
            fix: 'git rebase -i HEAD~3',
            desc: 'Interactively squash, edit, or reorder the last 3 commits.'
        }
    ];

    const commands = [
        { cmd: 'git init', desc: 'Initialize a new repository' },
        { cmd: 'git clone [url]', desc: 'Download a remote repo' },
        { cmd: 'git status', desc: 'Check file status' },
        { cmd: 'git add .', desc: 'Stage all changes' },
        { cmd: 'git commit -m "msg"', desc: 'Save changes with message' },
        { cmd: 'git branch', desc: 'List branches' },
        { cmd: 'git checkout -b [name]', desc: 'Create and switch branch' },
        { cmd: 'git merge [branch]', desc: 'Combine branch into current' },
        { cmd: 'git push origin [main]', desc: 'Upload changes to remote' },
        { cmd: 'git pull', desc: 'Download and merge changes' },
    ];

    return (
        <section id="cheatsheet" className="cheatsheet-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Cheatsheet & Fixes</h2>
                    <p className="section-desc">
                        Quick reference for essential commands and solutions to common problems.
                    </p>
                </div>

                <div className="cheatsheet-grid">
                    {/* Common Mistakes */}
                    <div className="card-group">
                        <h3 className="group-title">
                            <AlertTriangle size={20} color="var(--accent-orange)" />
                            Common Mistakes
                        </h3>
                        <div className="mistakes-list">
                            {mistakes.map((item, index) => (
                                <div key={index} className="mistake-card">
                                    <h4>{item.title}</h4>
                                    <div className="code-block">
                                        <Terminal size={14} />
                                        <code>{item.fix}</code>
                                    </div>
                                    <p>{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Reference */}
                    <div className="card-group">
                        <h3 className="group-title">
                            <CheckCircle size={20} color="var(--accent-green)" />
                            Quick Reference
                        </h3>
                        <div className="commands-list">
                            {commands.map((item, index) => (
                                <div key={index} className="command-row">
                                    <code>{item.cmd}</code>
                                    <span>{item.desc}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Cheatsheet;
