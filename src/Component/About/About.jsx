import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "TailwindCSS",
  "UI/UX Design",
];

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const textVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } },
  };

  const skillContainerVariant = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const skillItemVariant = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 bg-background-dark text-gray-300"
    >
      <div className="container mx-auto px-6 md:px-16 text-center md:text-left">
        {/* Title */}
        <motion.h2
          variants={textVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          About <span className="text-purple-500">Me</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={textVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-lg md:text-xl max-w-3xl mb-10 mx-auto md:mx-0 text-gray-300"
        >
         <p>
            I started my programming journey with curiosity and a strong desire
            to understand how websites work behind the scenes. What began with
            simple HTML and CSS experiments gradually evolved into a passion
            for building modern web applications.
          </p><br />

          <p>
            I specialize in frontend development using React and Tailwind CSS.
            I enjoy transforming ideas into clean, responsive, and
            user-friendly interfaces. Creating smooth interactions and solving
            real-world problems through code motivates me every day.
          </p>
        </motion.p>

        {/* Skills */}
        <motion.div
          variants={skillContainerVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-wrap justify-center md:justify-start gap-4"
        >
          {skills.map((skill, index) => (
            <motion.span
              key={index}
              variants={skillItemVariant}
              whileHover={{
                scale: 1.1,
                backgroundColor: "#7c3aed",
                color: "#fff",
              }}
              className="px-4 py-2 border border-purple-500 rounded-full text-sm font-medium transition-colors cursor-default"
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
