import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

const ProjectDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
  fetch("/data.json")
    .then((res) => res.json())
    .then((data) => {
      console.log("URL id:", id);
      console.log("Data:", data);
      const found = data.find((item) => item.id === id);
      console.log("Found:", found);
      setProject(found);
    });
}, [id]);

  if (!project) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  return (
    <div className="min-h-screen py-24 px-6 md:px-16">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">

        <h2 className="text-3xl font-bold mb-6 text-purple-500">
          {project.name}
        </h2>

        <img
          src={project.image}
          alt={project.name}
          className="w-full h-64 object-cover rounded mb-6"
        />

        <p className="mb-4">{project.description}</p>

        <h3 className="font-semibold mt-6">Tech Stack:</h3>
        <div className="flex flex-wrap gap-2 mt-2">
          {project.tech.map((tech, index) => (
            <span
              key={index}
              className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        <h3 className="font-semibold mt-6">Challenges:</h3>
        <p>{project.challenges}</p>

        <h3 className="font-semibold mt-6">Future Plans:</h3>
        <p>{project.future}</p>

        <div className="flex gap-4 mt-6">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-purple-600 text-white px-5 py-2 rounded-lg"
          >
            Live Project
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-purple-600 px-5 py-2 rounded-lg"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;