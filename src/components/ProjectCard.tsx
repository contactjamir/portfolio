"use client";
import React from "react";
import { motion } from "framer-motion";

// ✅ Type Definition
type ProjectCardProps = {
  title: string;
  description: string;
  image: string;
  link?: string;
};

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  image,
  link,
}) => {
  return (
    <motion.div
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 30px rgba(249,115,22,0.3)",
      }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="group relative overflow-hidden rounded-2xl bg-slate-800/40 backdrop-blur-md border border-slate-700 hover:border-orange-500 transition-all duration-500"
    >
      {/* 🖼️ Project Image */}
      <div className="overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          className="w-full h-52 object-cover rounded-t-2xl"
        />
      </div>

      {/* 🌌 Overlay Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* ✨ Content */}
      <div className="p-6 relative z-10 text-center">
        {/* 🌈 Title with animated underline + blur fade */}
        <motion.h3
          initial={{ opacity: 0, y: 15, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-xl font-semibold bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-500 bg-clip-text text-transparent mb-3 group-hover:from-orange-500 group-hover:to-yellow-300 transition-all duration-500 relative inline-block"
        >
          {title}
          {/* Underline motion effect */}
          <motion.span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-orange-400 to-yellow-300 rounded-full group-hover:w-full transition-all duration-500" />
        </motion.h3>

        {/* 🪶 Description with smooth fade + blur */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
          className="text-[15px] text-slate-300 leading-relaxed tracking-wide max-w-xs mx-auto"
        >
          {description}
        </motion.p>

        {/* 🔗 Link */}
        {link && (
          <motion.a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block mt-5 text-orange-400 font-medium hover:text-orange-300 hover:underline transition-colors"
          >
            Live Preview →
          </motion.a>
        )}
      </div>

      {/* 🔆 Subtle Glow Pulse */}
      <motion.div
        className="absolute -bottom-16 -right-16 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
    </motion.div>
  );
};

export default ProjectCard;
