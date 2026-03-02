import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setProjects(data));
  }, []);

  return (
    <section id="projects" className="py-10 bg-gray-100 dark:bg-gray-900">
      <div className="container mx-auto px-6 md:px-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-10 text-center md:text-left">
          My <span className="text-purple-500">Projects</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
            >
              <img
                src={project.image}
                alt={project.name}
                className="h-52 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-4">{project.name}</h3>

                <Link
                  to={`/project/${project.id}`}
                  className="bg-purple-600 text-white px-5 py-2 rounded-lg"
                >
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
