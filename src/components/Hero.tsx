import React from 'react';
import { motion } from 'framer-motion';
import { Github as GitHub, Linkedin, Mail, FileText } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="md:min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white overflow-hidden `${darkMode ? 'dark' : ''">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Left Side */}
          <motion.div
            className="md:w-1/2 mb-8 md:mb-0"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Hi, I'm <span className="text-yellow-300">Muhammd Tauseef Raza</span>
            </motion.h1>

            <motion.h2
              className="text-2xl md:text-3xl font-semibold mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Software Developer
            </motion.h2>

            <motion.p
              className="text-lg md:text-xl mb-8 text-gray-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              I build exceptional digital experiences with a focus on performance and user experience.
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <a
                href="#contact"
                className="bg-white text-indigo-600 px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors"
              >
                Contact Me
              </a>
              <a
                href="https://drive.google.com/file/d/1tykaQ6Sb_7EiVKI1Pzm8pBWxA1esj5Gk/view?usp=drive_link"
                target="_blank"
                className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-full font-medium hover:bg-white hover:text-indigo-600 transition-colors flex items-center gap-2"
              >
                <FileText size={18} />
                Resume
              </a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              className="flex mt-8 space-x-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
            >
              <a href="https://github.com/tauseef0786/tauseef0786" target="_blank" className="text-white hover:text-yellow-300 transition-colors">
                <GitHub size={24} />
              </a>
              <a href="https://www.linkedin.com/in/md-tauseef-r0786/" target="_blank" className="text-white hover:text-yellow-300 transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="#contact" className="text-white hover:text-yellow-300 transition-colors">
                <Mail size={24} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Side (Profile Image) */}
          <motion.div
            className="md:w-1/2 flex justify-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl">
              <img
                src="profile.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
