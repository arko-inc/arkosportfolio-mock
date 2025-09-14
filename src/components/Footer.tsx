import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <a href="#" className="text-xl font-bold gradient-text mb-4 inline-block">DEVX</a>
            <p className="mb-6">
              Creating digital experiences that are fast, accessible, and visually stunning.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 hover:bg-indigo-900 transition-colors">
                <i className="fab fa-github"></i>
              </a>
              <a href="#" className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 hover:bg-blue-900 transition-colors">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#" className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 hover:bg-pink-900 transition-colors">
                <i className="fab fa-dribbble"></i>
              </a>
              <a href="#" className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 hover:bg-blue-900 transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-indigo-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-indigo-400 transition-colors">About</a></li>
              <li><a href="#skills" className="hover:text-indigo-400 transition-colors">Skills</a></li>
              <li><a href="#projects" className="hover:text-indigo-400 transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Web Development</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Mobile Apps</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Consulting</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Maintenance</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-12 pt-8 text-center">
          <p>&copy; 2025 DevX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;