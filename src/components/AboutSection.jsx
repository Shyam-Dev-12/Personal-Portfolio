import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

import { FaGraduationCap } from "react-icons/fa";
import { FaCertificate } from "react-icons/fa";
import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const CountUp = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 1000
    const increment = target / (duration / 16)

    const counter = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(counter)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(counter)
  }, [target])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export const AboutSection = () => {
  return (
    <div id="about" className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="border border-gray-200 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
      >

        {/* Heading */}
        <div className="w-full px-6 py-3 rounded bg-green-900 text-white font-bold text-lg shadow-md text-center">
          ABOUT ME
        </div>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-6 text-gray-500 leading-relaxed indent-10 font-semibold font-serif italic text-justify"
        >
          <span className="text-4xl leading-none">"</span>
          I’m Shyam Dev, a creative and dedicated MERN Stack Developer with a solid
          foundation in full-stack web development. Skilled in building responsive user
          interfaces with React, backend logic with Node.js and Express, and managing
          data efficiently using MongoDB. I am a quick learner, strong problem solver,
          and passionate about transforming ideas into clean, modern, and user-friendly
          web applications.
          <span className="text-4xl leading-none">"</span>
        </motion.p>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-10 border border-gray-200 rounded-xl p-5 shadow-sm bg-gray-50"
        >
            <div className="text-2xl text-green-900 font-bold flex items-center gap-2">
             <span className="bg-green-200 p-2 rounded-full"><FaGraduationCap className="text-2xl" /></span>EDUCATION
            </div>
            <div className='flex justify-between px-5'>
                <p className='text-lg text-gray-700 font-serif font-bold mt-3'>Master Of Computer Application</p>
                <p className='text-lg text-gray-700 font-serif font-bold mt-3'>2023 - 2025</p>
            </div>
            <p className='text-sm text-gray-600 font-serif font-bold mt-3 ms-5 ps-5'>Nesamony Memorial Christian College, Marthandam</p>
            <div className='flex justify-between px-5'>
                <p className='text-lg text-gray-700 font-serif font-bold mt-3'>Bachelor of Computer Science</p>
                <p className='text-lg text-gray-700 font-serif font-bold mt-3'>2020 - 2023</p>
            </div>
            <p className='text-sm text-gray-600 font-serif font-bold mt-3 ms-5 ps-5'>Nesamony Memorial Christian College, Marthandam</p>
            
        </motion.div>
        {/* Certificates */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-10 border border-gray-300 rounded-xl p-5 shadow-sm bg-gray-50"
        >
          <div className="text-2xl text-green-900 font-bold flex items-center gap-2">
            <span className="bg-green-200 p-2 rounded-full"><FaCertificate className='text-2xl'/></span>CERTIFICATES</div>

          {/* Python Django Workshop */}
          <div className="flex flex-col md:flex-row md:justify-between items-start mt-3 px-5 gap-3">
            {/* Optional image */}
            <div className="flex-1">
              <p className="text-lg text-gray-700 font-serif font-bold">
                Python Django Workshop
              </p>
              <div className='flex justify-between'>   
                <p className="text-sm text-gray-600 font-serif mt-1 font-bold">
                  Nesamony Memorial Christian College & Networkz Systems, Marthandam
                </p>
                <p className="text-sm text-gray-600 font-serif mt-1 font-bold">
                  19 Sept 2024 – 25 Sept 2024
                </p>
              </div>
              <p className="text-sm text-gray-600 font-serif mt-1 indent-5 font-bold">
                Participated in a five-day hands-on workshop on Python Django.
              </p>
              
            </div>
             {/* <img
              src="/certificates/python-django.png" // add your certificate image here
              alt="Python Django Workshop Certificate"
              className="w-32 h-32 object-cover rounded shadow-sm"
            /> */}
          </div>
        </motion.div>

        {/* Stats */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">

          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03, backgroundColor: 'rgba(220, 252, 231, 0.8)' }} // hover effect
            className="border border-gray-300 rounded p-5 shadow-sm text-center transition-all duration-300"
          >
            <div className="text-sm text-gray-400 font-semibold">EXPERIENCE</div>
            <div className="text-2xl font-bold text-green-900 mt-1">
              <CountUp target={6} suffix=" Months" />
            </div>
          </motion.div>

          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03, backgroundColor: 'rgba(220, 252, 231, 0.8)' }} // hover effect
            className="border border-gray-300 rounded p-5 shadow-sm text-center transition-all duration-300"
          >
            <div className="text-sm text-gray-400 font-semibold">PROJECTS</div>
            <div className="text-2xl font-bold text-green-900 mt-1">
              <CountUp target={3} suffix="+" />
            </div>
          </motion.div>

          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03, backgroundColor: 'rgba(220, 252, 231, 0.8)' }} // hover effect
            className="border border-gray-300 rounded p-5 shadow-sm text-center transition-all duration-300"
          >
            <div className="text-sm text-gray-400 font-semibold">TECH STACK</div>
            <div className="text-2xl font-bold text-green-900 mt-1">
              <CountUp target={4} />
            </div>
            <div className="text-xs text-gray-500 font-bold">
              • MongoDB • Express • React • Node
            </div>
          </motion.div>

        </div>

      </motion.div>
    </div>
  )
}