
import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './views/Home';
import About from './views/About';
import FutureMaker from './views/FutureMaker';
import CustomCursor from './components/CustomCursor';

const App: React.FC = () => {
  return (
    <Router>
      <div className="relative min-h-screen flex flex-col text-purple-900 hand-drawn selection:bg-purple-200">
        <CustomCursor />
        
        <header className="p-6 md:p-10 flex flex-col md:flex-row justify-between items-center z-10">
          <Link to="/" className="group mb-4 md:mb-0">
            <h1 className="text-4xl md:text-5xl hand-drawn-bold font-bold tracking-tight text-purple-800 transform group-hover:scale-105 transition-transform">
              PURPLE PENNYTECH
            </h1>
            <p className="text-sm italic opacity-70">Awo's Engineering Logbook v1.0</p>
          </Link>
          
          <nav className="flex space-x-6 md:space-x-8 text-lg font-bold">
            <NavLink to="/">Logbook Home</NavLink>
            <NavLink to="/about">About Violette</NavLink>
            <NavLink to="/future-maker">Future Maker</NavLink>
          </nav>
        </header>

        <main className="flex-grow container mx-auto px-4 pb-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/future-maker" element={<FutureMaker />} />
          </Routes>
        </main>

        <footer className="w-full bg-white/30 backdrop-blur-sm border-t-2 border-dashed border-purple-300 py-10">
          <div className="container mx-auto px-4 text-center opacity-80">
            <p className="mb-2">© 2024 Purple Pennytech. Built with ❤️ in Accra.</p>
            <p className="text-xs font-mono text-purple-600">AWS Region: af-south-1 (Cape Town) - Samuel says hi!</p>
          </div>
        </footer>
      </div>
    </Router>
  );
};

const NavLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <Link 
    to={to} 
    className="relative group py-2 hover:text-purple-600 transition-colors"
  >
    {children}
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
    {/* Refactored to use a CSS class defined in index.html for better stability */}
    <div className="absolute -bottom-2 left-0 w-full h-2 underline-scribble opacity-0 group-hover:opacity-100 transition-opacity"></div>
  </Link>
);

export default App;
