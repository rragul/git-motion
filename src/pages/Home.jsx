import React from 'react';
import Hero from '../components/sections/Hero';
import Basics from '../components/sections/Basics';
import Branching from '../components/sections/Branching';
import Internals from '../components/sections/Internals';
import Remotes from '../components/sections/Remotes';
import Advanced from '../components/sections/Advanced';
import Cheatsheet from '../components/sections/Cheatsheet';

const Home = () => {
    return (
        <main>
            <Hero />
            <Basics />
            <Branching />
            <Internals />
            <Remotes />
            <Advanced />
            <Cheatsheet />
            {/* Other sections will go here */}
        </main>
    );
};

export default Home;
