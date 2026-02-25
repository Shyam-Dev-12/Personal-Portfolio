import React from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export const Footer = () => {
  return (
    <footer className="bg-green-950 text-white py-6 mt-10 border border-gray-300 shadow-accent-content rounded-t">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4">
        {/* Left: copyright */}
        <div className="text-center md:text-left  font-semibold mb-4 md:mb-0 font-sans text-decoration underline">
          © {new Date().getFullYear()} Shyam Dev. All rights reserved.
        </div>

        {/* Right: social links with glowing hover */}
        <div className="flex gap-4">
          {/* GitHub */}
          <a
            href="https://github.com/Shyam-Dev-12"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-10 h-10 flex justify-center items-center border-2 border-white text-white rounded-full text-lg bg-green-900 transition-all duration-300 hover:bg-white hover:text-green-900 hover:shadow-[0_0_12px_rgba(34,197,94,0.8)]"
          >
            <FaGithub className="transition-all duration-300 group-hover:text-green-900" />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/shyam-12af/"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-10 h-10 flex justify-center items-center border-2 border-white text-white rounded-full text-lg bg-green-900 transition-all duration-300 hover:bg-white hover:text-green-900 hover:shadow-[0_0_12px_rgba(34,197,94,0.8)]"
          >
            <FaLinkedin className="transition-all duration-300 group-hover:text-green-900" />
          </a>
        </div>
      </div>
    </footer>
  )
}