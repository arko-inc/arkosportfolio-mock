"use client";

import { useState, useEffect } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const closeMenu = () => {
    setIsMenuOpen(false);
  }

  return (
    <nav className="fixed w-full z-50 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <a href="#home" className="text-xl font-bold gradient-text">DEVX</a>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="nav-link relative text-slate-700 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400">Home</a>
            <a href="#about" className="nav-link relative text-slate-700 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400">About</a>
            <a href="#skills" className="nav-link relative text-slate-700 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400">Skills</a>
            <a href="#projects" className="nav-link relative text-slate-700 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400">Projects</a>
            <a href="#contact" className="nav-link relative text-slate-700 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400">Contact</a>
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                <i className="fas fa-moon dark:hidden"></i>
                <i className="fas fa-sun hidden dark:block"></i>
            </button>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>
      </div>

      <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800`}>
        <div className="px-2 pt-2 pb-3 space-y-1">
            <a href="#home" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Home</a>
            <a href="#about" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">About</a>
            <a href="#skills" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Skills</a>
            <a href="#projects" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Projects</a>
            <a href="#contact" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Contact</a>
            <button onClick={() => { toggleTheme(); closeMenu(); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
                Toggle Theme
            </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;