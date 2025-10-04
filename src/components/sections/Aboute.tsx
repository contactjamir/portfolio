import React from "react";
import { motion, easeInOut } from "framer-motion";

const About: React.FC = () => {
  // ✅ Type-safe float motion
  const floatMotion = {
    y: [0, -10, 0],
    rotate: [-3, 3, -3],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: easeInOut, // ✅ এখানে ফাংশন ব্যবহার
    },
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 py-20 gap-12 overflow-hidden"
    >
      {/* 🌈 Background blob */}
      <motion.div
        className="absolute w-[400px] h-[400px] bg-gradient-to-r from-orange-400 to-pink-500 rounded-full blur-3xl opacity-20 -z-10"
        animate={{
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: easeInOut, // ✅ ফাংশন ব্যবহার
        }}
      />

      {/* 🖼️ Image */}
      <motion.div
        className="relative w-44 h-44 md:w-52 md:h-52 rounded-xl shadow-2xl overflow-hidden"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        animate={floatMotion} // ✅ এখন আর কোনো টাইপ এরর হবে না
      >
        <motion.img
          src="/images/jamirr.jpg"
          alt="Frontend Developer - Jamiruddin Abdullah"
          className="object-cover w-full h-full rounded-xl"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        />

        {/* Glow border */}
        <motion.div
          className="absolute inset-0 rounded-xl border border-transparent bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 opacity-50"
          style={{ mixBlendMode: "overlay" }}
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: easeInOut }}
        />
      </motion.div>

      {/* 📝 Content */}
      <motion.div
        className="max-w-xl text-center md:text-left"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: easeInOut }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
            About Me
          </span>
        </h2>

        <p className="text-gray-700 dark:text-gray-300 text-sm md:text-base leading-relaxed mb-5">
          I’m{" "}
          <span className="font-semibold text-orange-500">
            Jamiruddin Abdullah
          </span>
          , a <strong>Frontend Developer</strong> passionate about crafting
          modern, fast, and elegant web interfaces that blend design with
          performance.
        </p>

        <p className="text-gray-700 dark:text-gray-300 text-sm md:text-base leading-relaxed mb-5">
          I turn creative ideas into interactive digital experiences using{" "}
          <strong>React</strong>, <strong>TypeScript</strong>, and{" "}
          <strong>Tailwind CSS</strong>.
        </p>

        <motion.a
          href="#skills"
          className="inline-block px-5 py-2.5 bg-orange-500 text-white text-sm font-semibold rounded-md shadow-md hover:scale-105 transition-transform"
          whileHover={{ y: -2 }}
        >
          View My Skills
        </motion.a>
      </motion.div>
    </section>
  );
};

export default About;
