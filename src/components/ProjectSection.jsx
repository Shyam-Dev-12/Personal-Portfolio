import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

export const ProjectSection = () => {
  const projects = [
    {
      name: 'Weather App',
      description: 'Weather app using API and JavaScript. Simple UI to check weather details of any city.',
      tech: ['JavaScript', 'BootstrapCSS', 'OpenWeatherApi'],
      github: 'https://github.com/Shyam-Dev-12/WEATHER_APPLICATION',
      live: '#'
    },
    {
      name: 'To-Do App',
      description: 'MERN stack CRUD operations for managing tasks with MongoDB backend and React frontend.',
      tech: ['MongoDB', 'Express', 'React', 'Node.js'],
      github: 'https://github.com/Shyam-Dev-12/TO-DO_APPLICATION',
      live: '#'
    },
    {
      name: 'Shopping Cart',
      description: 'Shopping cart with authentication using Redux, Axios, MERN, and React useContext.',
      tech: ['React', 'Redux', 'Axios', 'MERN', 'useContext'],
      github: 'https://github.com/Shyam-Dev-12/Shopping_Cart',
      live: '#'
    },
    {
      name: 'Travel App',
      description: 'Booking and travel app with user authentication and booking management using MERN + RTK Query.',
      tech: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/Shyam-Dev-12/Travel-Application',
      live: '#'
    },
    {
      name: 'Tailwind Login Form',
      description: 'Simple login form storing user data in localStorage.',
      tech: ['Tailwind CSS', 'React Vite', 'localStorage'],
      github: 'https://github.com/Shyam-Dev-12/LOGIN_SIGN-UP_APPLICATION',
      live: '#'
    },
  ];

  return (
    <div id="projects" className="container mx-auto mt-16 px-4">
      {/* HEADING */}
      <div className="flex items-center justify-center mb-10">
        <div className="h-px w-50 bg-green-500"></div>
        <div className="mx-4 w-70 px-6 py-2 bg-green-900 text-white font-bold text-center rounded">
          PROJECTS
        </div>
        <div className="h-px w-50 bg-green-500"></div>
      </div>

      {/* PROJECT CARDS */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 + idx * 0.1 }}
            viewport={{ once: true }}
            className="relative p-4 rounded-lg bg-white overflow-hidden"
          >
            {/* BORDER ANIMATION */}
            <div className="absolute inset-0 rounded-lg border border-gray-300 pointer-events-none">
              <div className="absolute inset-0 border border-gray-400 rounded-lg animate-border-line"></div>
            </div>

            {/* CONTENT */}
            <div className="relative z-10">
              {/* HEADING */}
              <div className="bg-gray-500 text-white font-bold text-center py-2 text-lg font-serif italic rounded mb-3">
                {project.name}
              </div>

              {/* DESCRIPTION */}
              <div className="font-sans font-bold tracking-tight text-justify mb-3">
                <p className="text-gray-700 text-sm">{project.description}</p>
              </div>

              {/* TECH STACK */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-green-200 text-green-900 px-4 py-1 border border-green-200 text-xs font-semibold rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-green-950 text-white rounded hover:bg-green-900 transition"
                >
                  <FaGithub /> GitHub
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 border border-green-950 text-green-950 rounded hover:bg-green-950 hover:text-white transition"
                >
                  <FaExternalLinkAlt/> Live Demo
                </a>
              </div>
            </div>

            {/* INLINE KEYFRAMES FOR ANTICLOCKWISE BORDER LIGHT */}
            <style>
              {`
                @keyframes border-line-anim {
                  0% { background-position: 0 0; }
                  100% { background-position: 400% 0; }
                }

                .animate-border-line {
                  background: linear-gradient(90deg, transparent, #34d399, #10b981, transparent);
                  background-size: 400% 100%;
                  border: 2px solid transparent;
                  animation: border-line-anim 4s linear infinite;
                  -webkit-mask: 
                    linear-gradient(#fff 0 0) content-box, 
                    linear-gradient(#fff 0 0);
                  -webkit-mask-composite: xor;
                  mask-composite: exclude;
                }
              `}
            </style>
          </motion.div>
        ))}
      </div>
    </div>
  );
};