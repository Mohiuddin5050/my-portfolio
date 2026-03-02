import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaFacebook, FaWhatsapp } from "react-icons/fa";
import mohiuddin from "../../assets/Mohiuddin (2).jpg"
import { BiLogoGmail } from "react-icons/bi";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

 const socialLinks = [
    {
      icon: <FaFacebook />,
      href: "https://www.facebook.com/md.mohiuddin.491820",
    },
    {
      icon: <FaLinkedin />,
      href: "https://www.linkedin.com/in/km-mohiuddin/",
    },
    { icon: <FaGithub />, href: "https://github.com/Mohiuddin5050" },
    {
      icon: <BiLogoGmail />,
      href: "https://kmmohiuddin5050@gmail.com",
    },
  ];

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 bg-gradient-to-b from-gray-900 to-gray-800 text-white overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-16 flex flex-col-reverse md:flex-row items-center justify-between gap-12">

        {/* Text Content */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex-1 text-center md:text-left"
        >
          <motion.h2
            variants={item}
            className="text-3xl md:text-5xl font-bold leading-tight"
          >
            Hi, I'm <span className="text-purple-500">Mohiuddin</span>
          </motion.h2>

          <motion.h3
            variants={item}
            className="text-xl md:text-2xl mt-4 text-gray-300"
          >
            Frontend Developer
          </motion.h3>

          <motion.p
            variants={item}
            className="mt-6 text-gray-400 max-w-lg"
          >
            I build modern, responsive web applications with smooth UI
            and engaging user experiences.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={item}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://drive.google.com/file/d/1fzihhuXS3Qabp6uY9Rw7j-MDogEFa0od/view?usp=sharing"
              download
              className="bg-purple-600 px-6 py-3 rounded-lg font-semibold transition"
            >
              Download Resume
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="border border-purple-500 px-6 py-3 rounded-lg font-semibold hover:bg-purple-500 transition"
            >
              Contact Me
            </motion.a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            variants={item}
            className="flex gap-6 mt-8 justify-center md:justify-start text-2xl"
          >
            {socialLinks.map(
              (Icon, index) => (
                <motion.a
                  key={index}
                  whileHover={{ y: -5, scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  href={Icon.href}
                  target="_blank"
                  className="hover:text-purple-500"
                >
                  {Icon.icon}
                </motion.a>
              )
            )}
          </motion.div>
        </motion.div>

        {/* Profile Image with Floating Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex-1 flex justify-center"
        >
          <motion.img
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            src={mohiuddin}
            alt="Profile"
            className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-purple-500 shadow-xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;