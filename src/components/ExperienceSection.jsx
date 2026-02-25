import React from 'react'
import { motion } from 'framer-motion'
import { FaBriefcase } from 'react-icons/fa'

export const ExperienceSection = () => {
  return (
    <div id="experience" className="container mx-auto mt-20 px-4">

      {/* SECTION WRAPPER */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="border border-gray-200 rounded-2xl shadow-lg p-10
                   hover:shadow-xl transition-all duration-300 max-w-6xl mx-auto"
      >

        {/* HEADING WITH LINES */}
        <div className="flex items-center justify-center mb-12">
          <div className="h-px w-50 bg-green-500"></div>
          <div className="mx-4 px-9 py-2 rounded bg-green-900 text-white font-bold tracking-wide">
            EXPERIENCE
          </div>
          <div className="h-px w-50 bg-green-500"></div>
        </div>

        {/* CONTENT AREA */}
        <div className="flex gap-8">

          {/* ICON + LINE */}
          <div className="flex flex-col items-center">
            <div className="bg-green-100 p-3 rounded-full text-green-900 shadow-sm">
              <FaBriefcase size={18} />
            </div>

            {/* Brighter Line */}
            <div className="w-px h-full bg-green-700 mt-2"></div>

            {/* Dot */}
            <div className="w-3 h-3 bg-green-700 rounded-full mt-2"></div>
          </div>

          {/* EXPERIENCE CARD */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="flex-1 border border-gray-200 rounded-xl p-6
                       transition-all duration-300
                       hover:shadow-[0_0_18px_rgba(22,163,74,0.70)]"
          >
            <h3 className="font-bold font-serif text-green-900 text-lg">
              MERN Stack Development Training
            </h3>

            <p className="text-sm font-bold text-gray-500 mt-1">
              Edure Learning – Trivandrum
            </p>

            <p className="text-sm font-bold text-gray-500 mb-4">
              May 2025 – Present
            </p>

            <ul className="text-gray-600 space-y-2 text-sm leading-relaxed font-sans font-bold">
              <li>• Built full-stack web applications using MongoDB, Express.js, React.js, and Node.js.</li>
              <li>• Implemented real-time features to enhance responsiveness and user interaction.</li>
              <li>• Designed responsive and reusable UI components using React.js.</li>
              <li>• Integrated RESTful APIs for efficient client-server communication.</li>
            </ul>
          </motion.div>

        </div>
      </motion.div>
    </div>
  )
}