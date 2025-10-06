"use client";
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { ArrowRight, Facebook, Github, Linkedin } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import { TypeAnimation } from "react-type-animation";

const Home: React.FC = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-6 md:px-16
      bg-gradient-to-br from-orange-50 via-pink-50 to-yellow-50 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950
      transition-colors duration-700"
    >
      {/* ---------- Animated background glow ---------- */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,150,100,0.2),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(100,150,255,0.15),transparent_70%)]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.8, 1, 0.8],
          rotate: [0, 15, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* ---------- Left Side ---------- */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 text-center md:text-left relative z-10"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-snug text-gray-900 dark:text-white">
          Hello, <span className="whitespace-nowrap">I'm</span>
          <br />
          <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent block">
            Jamiruddin
          </span>
        </h1>

        <div className="text-2xl md:text-3xl font-semibold h-12 mb-6 text-gray-700 dark:text-gray-300">
          <TypeAnimation
            sequence={[
              "Web Developer 💻",
              2000,
              "Frontend Developer ⚡",
              2000,
              "React Enthusiast 🚀",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>

        {/* ---------- Social Icons ---------- */}
        <div className="flex justify-center md:justify-start gap-5 mb-8">
          <a
            href="https://github.com/your-github"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-orange-500 hover:text-white transition"
          >
            <Github size={22} />
          </a>
          <a
            href="https://facebook.com/your-facebook"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-orange-500 hover:text-white transition"
          >
            <Facebook size={22} />
          </a>
          <a
            href="https://x.com/your-x"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-orange-500 hover:text-white transition"
          >
            <FaXTwitter size={20} />
          </a>
          <a
            href="https://linkedin.com/in/your-linkedin"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-orange-500 hover:text-white transition"
          >
            <Linkedin size={22} />
          </a>
        </div>

        {/* ---------- Buttons ---------- */}
        <div className="flex flex-wrap justify-center md:justify-start gap-4">
          <Link
            to="projects"
            smooth={true}
            duration={600}
            offset={-70}
            className="bg-orange-500 text-white px-6 py-3 rounded-lg cursor-pointer flex items-center gap-2 hover:bg-orange-600 transition shadow-md"
          >
            View My Projects <ArrowRight size={18} />
          </Link>

          <Link
            to="contact"
            smooth={true}
            duration={600}
            offset={-70}
            className="border border-orange-500 text-orange-500 px-6 py-3 rounded-lg cursor-pointer hover:bg-orange-50 dark:hover:bg-gray-800 transition shadow-sm"
          >
            Contact Me
          </Link>
        </div>
      </motion.div>

      {/* ---------- Right Side (Live Typing Code Box) ---------- */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 flex justify-center relative z-10"
      >
        <motion.div
          animate={{
            x: [-8, 8, -8], // 👈 ডানে-বামে দুলবে
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative w-full max-w-md p-6 rounded-xl border shadow-xl font-mono text-sm text-green-400 h-[280px] 
          bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 
          dark:from-[#0d1b2a] dark:via-[#1b263b] dark:to-[#0d1b2a] border-gray-700 overflow-hidden"
        >
          <TypeAnimation
            sequence={[
              `const coder = {`,
              800,
              `const coder = {\n  name: 'Jamiruddin',`,
              800,
              `const coder = {\n  name: 'Jamiruddin',\n  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],`,
              800,
              `const coder = {\n  name: 'Jamiruddin',\n  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],\n  hardWorker: true,`,
              800,
              `const coder = {\n  name: 'Jamiruddin',\n  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],\n  hardWorker: true,\n  quickLearner: true,`,
              800,
              `const coder = {\n  name: 'Jamiruddin',\n  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],\n  hardWorker: true,\n  quickLearner: true,\n  problemSolver: true,`,
              800,
              `const coder = {\n  name: 'Jamiruddin',\n  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],\n  hardWorker: true,\n  quickLearner: true,\n  problemSolver: true,\n  hireable() {`,
              800,
              `const coder = {\n  name: 'Jamiruddin',\n  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],\n  hardWorker: true,\n  quickLearner: true,\n  problemSolver: true,\n  hireable() {\n    return this.hardWorker && this.problemSolver && this.skills.length >= 5;`,
              800,
              `const coder = {\n  name: 'Jamiruddin',\n  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],\n  hardWorker: true,\n  quickLearner: true,\n  problemSolver: true,\n  hireable() {\n    return this.hardWorker && this.problemSolver && this.skills.length >= 5;\n  }\n};`,
              2000,
              "",
            ]}
            speed={60}
            deletionSpeed={40}
            repeat={Infinity}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Home;
