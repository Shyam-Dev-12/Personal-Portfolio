import React from 'react';
import { motion, useAnimation } from 'framer-motion';

import {
  FaHtml5,
  FaJs,
  FaReact,
  FaNodeJs,
  FaTools,
  FaGithub,
  FaGitAlt,
  FaNpm,
  FaUserTie
} from 'react-icons/fa';

import {
  SiRedux,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiPostman,
  SiAxios,
//   SiVisualstudiocode
} from 'react-icons/si';

export const SkillsSection = () => {
  const controls = useAnimation();

  const techSkills = [
    { name: 'HTML5', icon: <FaHtml5 /> },
    {
      name: (
        <div className="flex flex-col items-start">
          <span>JavaScript</span>
          <span className="text-xs">(ES6+)</span>
        </div>
      ),
      icon: <FaJs />
    },
    { name: 'React', icon: <FaReact /> },
    { name: 'Redux', icon: <SiRedux /> },
    { name: 'Context API', icon: null },
    { name: 'RTK Query', icon: null },
    { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
    { name: 'Axios', icon: <SiAxios /> },
    { name: 'Node.js', icon: <FaNodeJs /> },
    { name: 'Express', icon: <SiExpress /> },
    { name: 'Mongoose', icon: null },
    { name: 'MongoDB', icon: <SiMongodb /> }
  ];

  const tools = [
    // { name: 'VS Code', icon: <SiVisualstudiocode /> },
    { name: 'Postman', icon: <SiPostman /> },
    { name: 'Git', icon: <FaGitAlt /> },
    { name: 'GitHub', icon: <FaGithub /> },
    { name: 'NPM', icon: <FaNpm /> }
  ];

  return (
    <div id="skills" className="container mx-auto mt-20 px-4">
      <div className="border border-gray-200 rounded-2xl shadow-lg p-10">
        {/* HEADING */}
        <div className="flex items-center justify-center mb-12">
          <div className="h-px w-50 bg-green-500"></div>
          <div className="mx-4 px-9 py-4 rounded bg-green-900 text-white font-bold">
            SKILLS & TOOLS
          </div>
          <div className="h-px w-50 bg-green-500"></div>
        </div>

        {/* TECH SKILLS */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-5 text-green-900 font-bold">
            <FaReact />
            Tech Skills
          </div>

          <div className="overflow-hidden">
            <motion.div
              animate={controls}
              initial={{ x: 0 }}
              onMouseEnter={() => controls.stop()} // Stop on hover
              onMouseLeave={() =>
                controls.start({
                  x: ['0%', '-50%'],
                  transition: { repeat: Infinity, duration: 30, ease: 'linear' } // slower
                })
              }
              className="flex gap-6 w-max"
            >
              {[...techSkills, ...techSkills].map((skill, index) => (
                <div
                  key={index}
                  className={`group flex items-center gap-4 px-7 py-5 rounded-xl border border-green-300 bg-white transition-all duration-100 cursor-pointer
                              hover:bg-green-800 hover:border-green-100 hover:shadow-[0_0_18px_rgba(22,163,74,0.35),inset_0_0_18px_rgba(22,163,74,0.55)]`}
                >
                  {/* ICON */}
                  {skill.icon && (
                    <div className="text-2xl text-green-900 transition-all duration-300 group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]">
                      {skill.icon}
                    </div>
                  )}

                  {/* TEXT */}
                  <div className={`text-base font-semibold text-green-900 whitespace-nowrap transition-all duration-300
                                   group-hover:text-white group-hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]`}>
                    {skill.name}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* TOOLS */}
        <div>
          <div className="flex items-center gap-2 mb-5 text-green-900 font-bold">
            <FaTools />
            Tools
          </div>

          <div className="flex justify-center gap-6 flex-wrap">
            {tools.map((tool, index) => (
              <div
                key={index}
                className={`group flex items-center gap-4 px-7 py-5 rounded-xl border border-green-300 bg-white transition-all duration-300 cursor-pointer
                            hover:bg-green-900 hover:border-green-300 hover:shadow-[0_0_18px_rgba(22,163,74,0.35),inset_0_0_18px_rgba(22,163,74,0.55)]`}
              >
                {tool.icon && (
                  <div className="text-2xl text-green-900 transition-all duration-300 group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]">
                    {tool.icon}
                  </div>
                )}
                <div className="text-base font-semibold text-green-900 transition-all duration-300 group-hover:text-white group-hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]">
                  {tool.name}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* soft skills */}
        <div className="mt-10">
            <h3 className="text-green-900 font-bold mb-4 flex items-center gap-2">
                <FaUserTie /> Soft Skills
            </h3>
            <div className="flex justify-center flex-wrap gap-3">
                {['Communication', 'Teamwork', 'Problem Solving', 'Time Management', 'Adaptability'].map((skill, idx) => (
                <span key={idx} className="bg-green-100 text-green-900 px-5 py-3 rounded text-sm font-semibold">
                    {skill}
                </span>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};