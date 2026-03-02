import React from "react";
import { motion } from "framer-motion";

const skillsData = {
  Frontend: [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 80 },
    { name: "React", level: 85 },
    { name: "Tailwind CSS", level: 90 },
  ],
  Backend: [
    { name: "Node.js", level: 70 },
    { name: "Express.js", level: 70 },
    { name: "MongoDB", level: 65 },
    { name: "Firebase", level: 75 },
  ],
  Tools: [
    { name: "Git", level: 80 },
    { name: "GitHub", level: 85 },
    { name: "Vercel", level: 80 },
    { name: "VS Code", level: 90 },
  ],
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-10 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
    >
      <div className="container mx-auto px-6 md:px-16">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-10 text-center md:text-left"
        >
          My <span className="text-purple-500">Skills</span>
        </motion.h2>

        {/* Categories */}
        <div className="grid md:grid-cols-3 gap-10">
          {Object.entries(skillsData).map(([category, skills]) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6"
            >
              <h3 className="text-2xl font-semibold mb-6 text-purple-500 text-center">
                {category}
              </h3>

              <div className="space-y-5">
                {skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>

                    <div className="w-full bg-gray-300 dark:bg-gray-700 h-2 rounded">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.2 }}
                        viewport={{ once: true }}
                        className="bg-purple-500 h-2 rounded"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;