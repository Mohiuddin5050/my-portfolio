import React from "react";
import { FaGithub, FaLinkedin, FaFacebook, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left Side */}
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">
            Mohiuddin
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Frontend Developer | React Enthusiast
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-5 text-xl">
          <motion.a
            whileHover={{ scale: 1.2 }}
            href="https://github.com/Mohiuddin5050"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-purple-500"
          >
            <FaGithub />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.2 }}
            href="https://www.linkedin.com/in/km-mohiuddin/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-purple-500"
          >
            <FaLinkedin />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.2 }}
            href="https://www.facebook.com/md.mohiuddin.491820"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-purple-500"
          >
            <FaFacebook />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.2 }}
            href="mailto:kmmohiuddin@gmail.com"
            className="text-gray-600 dark:text-gray-400 hover:text-purple-500"
          >
            <FaEnvelope />
          </motion.a>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-sm text-gray-500 dark:text-gray-400 py-4 border-t border-gray-200 dark:border-gray-700">
        © {new Date().getFullYear()} Mohiuddin. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;