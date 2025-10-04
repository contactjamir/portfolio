"use client";
import React from "react";
import { motion } from "framer-motion";
import ProjectCard from "../ProjectCard";
import ParticleBackground from "../ParticleBackground"; // 👈 import particles

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio website built with React, TypeScript, TailwindCSS, and ShadCN UI.",
    image: "/projects/portfolio.png",
    link: "https://your-portfolio-link.com",
  },
  {
    title: "E-commerce App",
    description:
      "A modern e-commerce web app that allows users to browse and order products easily.",
    image: "/projects/ecommerce.png",
    link: "https://your-ecommerce-link.com",
  },
  {
    title: "Task Manager",
    description:
      "A productivity app built using React and Firebase to help users manage daily tasks efficiently.",
    image: "/projects/taskmanager.png",
    link: "https://your-taskmanager-link.com",
  },
];

const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative py-20 bg-gray-50 dark:bg-slate-900 overflow-hidden"
    >
      {/* 🌌 Particle Background */}
      <div className="absolute inset-0 z-0">
        <ParticleBackground />
      </div>

      {/* 🌟 Actual Content */}
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-4xl font-bold text-center text-slate-800 dark:text-white mb-12"
        >
          My <span className="text-orange-500">Projects</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              image={project.image}
              link={project.link}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
