import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export const ContactSection = () => {
  return (
    <div id="contact" className="flex flex-col">
      {/* Center container */}
      <div
        className="flex-grow flex justify-center items-center px-4"
        style={{ minHeight: 'calc(100vh - 64px)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative w-full max-w-md p-1 rounded-2xl" // Increased width
        >
          {/* Glowing border */}
          <div className="absolute -inset-1 bg-gradient-to-r from-green-400 via-green-200 to-green-400 rounded-2xl blur animate-pulse"></div>

          {/* Card */}
          <div className="relative w-full bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center"> {/* Reduced padding from 10 → 8 */}
            {/* Heading */}
            <div className="w-full text-center bg-green-900 text-white font-bold t py-3 rounded-lg shadow-md mb-6">
              CONTACT
            </div>

            {/* Contact info: label + value inline */}
            <div className="w-full flex flex-col gap-3 mb-4"> {/* Slightly reduced gap */}
              <div className="flex gap-2 bg-green-100 px-4 py-2 rounded-lg shadow-sm">
                <span className="font-bold text-gray-600 font-sans">Name:</span>
                <span className="text-gray-800 font-bold font-serif">Shyam Dev</span>
              </div>
              <div className="flex gap-2 bg-green-100 px-4 py-2 rounded-lg shadow-sm">
                <span className="font-bold text-gray-600 font-sans">Email:</span>
                <span className="text-gray-800 font-bold font-serif">sshyamdevkumar12@gmail.com</span>
              </div>
              <div className="flex gap-2 bg-green-100 px-4 py-2 rounded-lg shadow-sm">
                <span className="font-bold text-gray-600 font-sans">Location:</span>
                <span className="text-gray-800 font-bold font-serif text-sm">
                  Marthandam, KanniyaKumari, Tamil Nadu
                </span>
              </div>
            </div>

            {/* Social icons as outline buttons */}
            <div className="flex gap-6 mt-3">
              <a
                href="https://github.com/Shyam-Dev-12"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex justify-center items-center border-2 border-green-900 text-green-900 rounded text-3xl bg-white hover:bg-green-900 hover:text-white transition-all"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/shyam-12af/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex justify-center items-center border-2 border-green-900 text-green-900 rounded text-3xl bg-white hover:bg-green-900 hover:text-white transition-all"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}