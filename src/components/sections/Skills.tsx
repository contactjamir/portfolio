import React, { useEffect, useState } from "react";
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
  const [isMobile, setIsMobile] = useState(false);

  // ✅ Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // ✅ Motion Speeds
  const scrollDuration = isMobile ? 10 : 45; // মোবাইলে অনেক দ্রুত স্ক্রল
  const bounceDuration = isMobile ? 1.2 : 3; // মোবাইলে দ্রুত বাউন্স
  const glowPulseDuration = isMobile ? 1.5 : 3;

  return (
    <section
      id="skills"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-20 py-24 overflow-hidden
                 bg-gradient-to-b from-sky-100 via-blue-200 to-sky-100 dark:from-[#0a192f] dark:via-[#0b1e3b] dark:to-[#081526]"
    >
      {/* 🌌 Animated Star Field */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        {[...Array(80)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white dark:bg-white"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              opacity: Math.random() * 0.6 + 0.3,
              filter: "blur(0.5px)",
            }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.3, 1, 0.3],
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

      {/* 🔥 Animated Gradient Title */}
      <motion.h2
        className="text-5xl md:text-7xl font-extrabold tracking-wide uppercase mb-16 
                   bg-gradient-to-r from-orange-400 via-pink-500 to-red-500 bg-clip-text text-transparent
                   drop-shadow-[0_0_12px_rgba(255,120,40,0.6)]"
        animate={{
          backgroundPosition: ["0%", "100%", "0%"],
          filter: [
            "drop-shadow(0 0 10px rgba(255,120,40,0.6))",
            "drop-shadow(0 0 20px rgba(255,180,80,0.9))",
            "drop-shadow(0 0 10px rgba(255,120,40,0.6))",
          ],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        Skills
      </motion.h2>

      {/* ⚡ Infinite Motion Line */}
      <div className="relative w-full overflow-hidden py-10">
        <motion.div
          className="flex items-center gap-10 md:gap-16 text-gray-900 dark:text-white text-lg md:text-2xl font-bold whitespace-nowrap"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            duration: scrollDuration, // ⚡ মোবাইলে দ্রুত স্ক্রল
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...skills, ...skills].map((skill, index) => (
            <motion.div
              key={index}
              className="relative flex flex-col items-center justify-center px-8 py-6 rounded-xl 
                         border border-gray-300 dark:border-white/20 bg-white/40 dark:bg-white/10 
                         shadow-md dark:shadow-[0_0_10px_rgba(255,255,255,0.15)] 
                         backdrop-blur-lg hover:scale-110 transition-all duration-300"
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: bounceDuration, // ⚡ মোবাইলে দ্রুত নড়াচড়া
                delay: (index % skills.length) * 0.15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* 🌟 Glow Trail Effect */}
              <motion.div
                className="absolute inset-0 rounded-xl blur-md opacity-0 bg-gradient-to-r from-orange-400 via-pink-500 to-red-500"
                animate={{ opacity: [0, 0.6, 0] }}
                transition={{
                  duration: glowPulseDuration,
                  delay: (index % skills.length) * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <div className="text-6xl mb-3 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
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
