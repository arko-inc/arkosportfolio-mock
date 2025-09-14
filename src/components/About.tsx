import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Get to know the person behind the code
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
              Who am I?
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              I&apos;m a passionate web developer with over 5 years of experience creating modern, responsive websites and web applications. I specialize in front-end development but also have solid back-end skills.
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              My journey in web development started when I was 15 years old, tinkering with HTML and CSS to customize my blog. Since then, I&apos;ve worked with startups and established companies to bring their digital visions to life.
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              When I&apos;m not coding, you can find me hiking in the mountains, reading sci-fi novels, or experimenting with new cooking recipes.
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors">
                <i className="fab fa-github text-slate-700 dark:text-slate-300"></i>
              </a>
              <a href="#" className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors">
                <i className="fab fa-linkedin-in text-slate-700 dark:text-slate-300"></i>
              </a>
              <a href="#" className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-pink-100 dark:hover:bg-pink-900 transition-colors">
                <i className="fab fa-dribbble text-slate-700 dark:text-slate-300"></i>
              </a>
              <a href="#" className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors">
                <i className="fab fa-twitter text-slate-700 dark:text-slate-300"></i>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="card-gradient p-6 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="text-4xl font-bold gradient-text mb-2">5+</div>
              <div className="text-slate-600 dark:text-slate-400">Years Experience</div>
            </div>
            <div className="card-gradient p-6 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="text-4xl font-bold gradient-text mb-2">50+</div>
              <div className="text-slate-600 dark:text-slate-400">Projects Completed</div>
            </div>
            <div className="card-gradient p-6 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="text-4xl font-bold gradient-text mb-2">30+</div>
              <div className="text-slate-600 dark:text-slate-400">Happy Clients</div>
            </div>
            <div className="card-gradient p-6 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="text-4xl font-bold gradient-text mb-2">10+</div>
              <div className="text-slate-600 dark:text-slate-400">Awards Won</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;