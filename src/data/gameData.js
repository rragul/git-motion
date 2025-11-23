
export const gameLevels = [
    {
        id: 1,
        title: "The Basics",
        world: "Commit Forest",
        description: "Learn the fundamental movements of Git.",
        missions: [
            {
                id: "1-1",
                title: "First Steps",
                description: "Initialize a repository.",
                xp: 100,
                type: "command",
                objective: "Run git init",
                expectedCommand: "git init"
            },
            {
                id: "1-2",
                title: "Staging Area",
                description: "Move files to the staging area.",
                xp: 150,
                type: "drag-drop",
                objective: "Move files to staging"
            }
        ]
    },
    {
        id: 2,
        title: "Branching Out",
        world: "Branch Islands",
        description: "Explore parallel universes with branches.",
        missions: [
            {
                id: "2-1",
                title: "New Horizons",
                description: "Create and switch to a new branch.",
                xp: 200,
                type: "command",
                objective: "git checkout -b feature",
                expectedCommand: "git checkout -b feature"
            }
        ]
    },
    {
        id: 3,
        title: "Merging Paths",
        world: "Merge Mountain",
        description: "Combine histories and resolve conflicts.",
        missions: [
            {
                id: "3-1",
                title: "The Reunion",
                description: "Merge a feature branch back into main.",
                xp: 300,
                type: "command",
                objective: "git merge feature",
                expectedCommand: "git merge feature"
            }
        ]
    }
    // Add more levels as per the plan later
];

export const badges = [
    { id: "initiate", name: "Git Initiate", description: "Completed Level 1", icon: "🌱" },
    { id: "branch-master", name: "Branch Master", description: "Completed Level 2", icon: "🌿" },
    { id: "merge-wizard", name: "Merge Wizard", description: "Completed Level 3", icon: "🧙‍♂️" }
];
