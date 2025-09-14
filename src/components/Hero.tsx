import React from 'react';
import Image from 'next/image';

const Hero = () => {
  return (
    <section id="home" className="hero-bg min-h-screen flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Hi, I&apos;m <span className="gradient-text">Arko</span>
            </h1>
            <h2 className="text-2xl md:text-4xl font-semibold text-slate-600 dark:text-slate-400">
              Creative <span className="gradient-text">Web Developer</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg">
              I build exceptional digital experiences that are fast, accessible, and visually appealing. Let&apos;s create something amazing together!
            </p>
            <div className="flex space-x-4">
              <a href="#contact" className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 transform hover:-translate-y-1">
                Get In Touch
              </a>
              <a href="#projects" className="px-6 py-3 border border-indigo-500 text-indigo-500 dark:text-indigo-400 rounded-full font-medium hover:bg-indigo-500/10 transition-all duration-300 transform hover:-translate-y-1">
                View Work
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute top-20 -right-20 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
            <div className="relative z-10">
              <Image 
                src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
                alt="Developer" 
                width={1470}
                height={980}
                className="w-full h-auto rounded-2xl shadow-2xl border-4 border-white dark:border-slate-800 transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;