import React from "react";
import { motion } from "motion/react";
import { PiReadCvLogoBold } from "react-icons/pi";
import { FaFolderOpen } from "react-icons/fa";

export const HeroSection = () => {
  return (
    <div id="home" className="hero min-h-screen pt-16">
      <div className="container mx-auto">
        
        {/* GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="card bg-white text-green-900 shadow-xl border-1 border-gray-300 ">
                <div className="card-body">
                    
                    <h2 className="card-title text-3xl font-serif text-shadow-lg ">
                    Crafting Modern Digital Experiences with MERN
                    </h2>

                    <p className="opacity-70 text-gray-800 font-semibold indent-5 text-justify">
                    I design and build responsive, high-performance web applications 
                    focused on clean UI, smooth user experience, and scalable architecture.
                    </p>

                    <div className="card-actions justify-center mt-6">
                    <div className="flex flex-col lg:flex-row gap-3 w-full">
                        
                        <button
                            onClick={() => {
                                const section = document.getElementById("projects");
                                if (section) section.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="btn btn-outline border-green-900 text-green-900 hover:bg-green-900 hover:text-white lg:w-1/2"
                            >
                            View Projects <FaFolderOpen className="text-2xl" />
                        </button>
                
                        <button
                            onClick={() => window.open("/MERN-DEVELOPER (RESUME).pdf", "_blank")}
                            className="btn bg-green-900 text-white hover:bg-green-800 lg:w-1/2"
                            >
                            Get Resume <PiReadCvLogoBold className="text-2xl"/>
                        </button>

                    </div>
                    </div>

                </div>
            </div>
          </motion.div>

            {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <a className="hover-3d cursor-pointer">
                {/* CARD */}
                <div className="card w-96 bg-white text-green-900 shadow-2xl border-1 border-gray-300
                                bg-[radial-gradient(circle_at_bottom_left,#ffffff08_35%,transparent_36%),
                                radial-gradient(circle_at_top_right,#ffffff08_35%,transparent_36%)]
                                bg-size-[4.95em_4.95em]">

                    <div className="card-body">

                    {/* Header */}
                    <div className="flex justify-between mb-4">
                        <div className="font-bold opacity-60">Portfolio</div>
                        <div className="text-xl opacity-20">{ }</div>
                    </div>

                    {/* Inner Code Box */}
                    <div className="bg-white shadow-lg border-2 rounded-lg p-4">

                        <div className="space-y-2 text-sm">

                            <div>
                                <span className="opacity-40">01</span>
                                <span className="ml-3 opacity-70 font-semibold">
                                    const developer = {"{"}
                                </span>
                            </div>

                            <div>
                                <span className="opacity-40">02</span>
                                <span className="ml-3 font-semibold">name:</span>
                                <span className="ml-2 opacity-90 font-semibold text-gray-500">'Shyam Dev'</span>,
                            </div>

                            <div>
                                <span className="opacity-40">03</span>
                                <span className="ml-3 font-semibold">role:</span>
                                <span className="ml-2 opacity-90 font-semibold text-gray-500">
                                    'MERN Stack Developer'
                                </span>,
                            </div>

                            <div>
                                <span className="opacity-40">04</span>
                                <span className="ml-3 font-semibold">experience:</span>
                                <span className="ml-2 opacity-90 font-semibold text-gray-500">
                                    '6 Months'
                                </span>,
                            </div>

                            <div>
                                <span className="opacity-40">05</span>
                                <span className="ml-3 font-semibold">skills:</span>
                                <span className="ml-2 opacity-90 font-semibold text-gray-500">
                                    ['MongoDB', 'Express', 'React', 'Node']
                                </span>
                            </div>

                            <div>
                                <span className="opacity-40">06</span>
                                <span className="ml-3 opacity-70 font-semibold">{"}"}</span>
                            </div>

                            <div>
                                <span className="opacity-40">07</span>
                                <span className="ml-3 opacity-70 font-semibold">
                                    developer.showcase()
                                </span>
                            </div>

                        </div>
                    </div>

                    </div>
                </div>
                {/* 3D Effect Divs */}
                <div></div><div></div><div></div><div></div>
                <div></div><div></div><div></div><div></div>
            </a>
          </motion.div>

        </div>
      </div>
    </div>
  );
};