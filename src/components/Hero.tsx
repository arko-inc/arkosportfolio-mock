import React from "react";
export default function Hero() {
  return (
    <section id="home" className="bg-gray-100 dark:bg-gray-900 text-center py-20">
      <div className="container mx-auto">
        <h1 className="text-5xl font-bold mb-4">Hi, I'm Arko</h1>
        <h2 className="text-3xl mb-6">Creative Web Developer</h2>
        <p className="text-lg mb-8">
          I build exceptional digital experiences that are fast, accessible, and visually appealing. Let's create something amazing together!
        </p>
        <div className="space-x-4">
          <a href="#contact" className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600">Get In Touch</a>
          <a href="#projects" className="bg-transparent border border-blue-500 text-blue-500 px-6 py-3 rounded hover:bg-blue-500 hover:text-white">View Work</a>
        </div>
      </div>
    </section>
  );
}