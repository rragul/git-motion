import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Quest from './pages/Quest';

function App() {
  return (
    <Router>
      <div className="app bg-gray-900 min-h-screen text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quest" element={<Quest />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
