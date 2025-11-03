import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";


const projects = [
  {
    title: "RideEase - Full Stack Ride Booking App",
    description:
      "A MERN-based full-stack ride booking web app with user login/signup, price prediction, and MongoDB backend.",
    github: "https://github.com/pavan7544/RideEase",
    live: "https://rideease.vercel.app", // optional, leave blank if not deployed
  },
  {
    title: "DIGITAL SECURE SYSTEM",
    description:
      "This project focuses on implementing digital security systems in colleges with ID card-based authentication, facial recognition, and access control. It ensures strong data protection and enhances campus safety through secure and efficient verification methods. ",
    github: "https://github.com/pavan7544/portfolio-projects/tree/main/DIGITAL%20SECURE%20SYSTEM",
    live: "",
  },
  {
    title: "TIME ROAD ACCIDENT DETECTION USING ADVANCED DEEPLEARNING ARCHITECTURE nerator",
    description:
      "This project uses content-based filtering to suggest projects that match students’ interests.It simplifies decision-making by providing personalized and automated recommendations.  ",
    github: "https://github.com/pavan7544/portfolio-projects/tree/main/REAL-TIME%20ROAD%20ACCIDENT%20DETECTION%20USING%20ADVANCED%20DEEP",
    live: "",
  },
  {
    title: "PROJECT RECOMMENDATION SYSTEM USING CONTENT BASED FILTERING ",
    description:
      "This project focuses on implementing digital security systems in colleges with ID card-based authentication, facial recognition, and access control. It ensures strong data protection and enhances campus safety through secure and efficient verification methods. ",
    github: "https://github.com/pavan7544/portfolio-projects/blob/main/PROJECT%20RECOMMENDATION%20SYSTEM%20USING%20CONTENT%20BASED%20FILTERING",
    live: "",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-indigo-400">
          My Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-indigo-500/30 transition"
            >
              <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
              <p className="text-gray-400 mb-4">{project.description}</p>
              <div className="flex space-x-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-lg transition"
                  >
                    <FaGithub className="text-xl" />
                    <span>Code</span>
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 px-3 py-2 rounded-lg transition"
                  >
                    <FaExternalLinkAlt className="text-xl" />
                    <span>Live</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
