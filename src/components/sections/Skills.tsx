import React from "react";
import { motion } from "framer-motion";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiBootstrap,
  SiGit,
} from "react-icons/si";

const skills = [
  { name: "HTML", icon: <SiHtml5 className="text-orange-500" /> },
  { name: "CSS", icon: <SiCss3 className="text-blue-500" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
  { name: "React", icon: <SiReact className="text-sky-400" /> },
  {
    name: "Next.js",
    icon: <SiNextdotjs className="text-gray-900 dark:text-white" />,
  },
  { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-400" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
  { name: "Bootstrap", icon: <SiBootstrap className="text-purple-600" /> },
  { name: "Git", icon: <SiGit className="text-orange-600" /> },
];

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-20 py-24 overflow-hidden
                 bg-gradient-to-b from-sky-100 via-blue-200 to-sky-100 dark:from-[#0a192f] dark:via-[#0b1e3b] dark:to-[#081526]"
    >
      {/* ✨ Animated starry background */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        {[...Array(60)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white dark:bg-white"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              opacity: Math.random() * 0.8 + 0.2,
            }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: Math.random() * 6 + 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* 🌈 Animated Gradient Glow Title */}
      <motion.h2
        className="text-5xl md:text-7xl font-extrabold tracking-wide uppercase mb-16 
                   bg-gradient-to-r from-orange-400 via-pink-500 to-red-500 bg-clip-text text-transparent
                   drop-shadow-[0_0_10px_rgba(255,100,0,0.5)]"
        animate={{
          backgroundPosition: ["0%", "100%", "0%"],
          filter: [
            "drop-shadow(0 0 10px rgba(255,100,0,0.5))",
            "drop-shadow(0 0 20px rgba(255,150,50,0.8))",
            "drop-shadow(0 0 10px rgba(255,100,0,0.5))",
          ],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        Skills
      </motion.h2>

      {/* ⚡ Smooth Infinite Loop with wave */}
      <div className="relative w-full overflow-hidden py-10">
        <motion.div
          className="flex items-center gap-10 md:gap-16 text-gray-900 dark:text-white text-lg md:text-2xl font-bold whitespace-nowrap"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            duration: 50,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...skills, ...skills].map((skill, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center justify-center px-8 py-6 rounded-xl 
                         border border-gray-300 dark:border-white/20 bg-white/40 dark:bg-white/10 
                         shadow-md dark:shadow-[0_0_10px_rgba(255,255,255,0.1)] 
                         backdrop-blur-lg hover:scale-110 transition-all duration-300"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 3,
                delay: (index % skills.length) * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="text-6xl mb-3 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                {skill.icon}
              </div>
              <span className="text-lg md:text-xl font-semibold">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
