import { useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Projects", to: "projects" },
    { name: "Services", to: "services" },
    { name: "Contact", to: "contact" },
  ];

  // 🔥 Instant jump-to-section
  const jumpToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: "instant", // ক্লিক করলে সাথে সাথে যাবে
        block: "start",
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between py-2 px-6 md:py-3">
        {/* Logo */}
        <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent select-none">
          Jamiruddin
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <li key={link.to}>
              <button
                onClick={() => jumpToSection(link.to)}
                className="relative cursor-pointer font-medium text-gray-800 dark:text-gray-200 px-2 py-1 transition duration-300 
                  hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-yellow-400 hover:via-orange-500 hover:to-red-500
                  before:content-[''] before:absolute before:left-0 before:bottom-0 before:w-full before:h-[2px] before:bg-gradient-to-r 
                  before:from-yellow-400 before:via-orange-500 before:to-red-500 before:scale-x-0 before:origin-left 
                  hover:before:scale-x-100 before:transition-transform before:duration-300"
              >
                {link.name}
              </button>
            </li>
          ))}
        </ul>

        {/* Theme & Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-md bg-transparent hover:ring-2 hover:ring-orange-400/60 transition duration-300"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-gray-800" />
            )}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-800 dark:text-gray-200 text-2xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* 🔥 Beautiful Animated Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-lg border-t border-gray-300/20 dark:border-gray-700/20"
          >
            <ul className="flex flex-col items-center space-y-4 py-4">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <button
                    onClick={() => {
                      jumpToSection(link.to);
                      setIsOpen(false);
                    }}
                    className="relative cursor-pointer font-medium text-gray-800 dark:text-gray-200 px-3 py-2 rounded-lg transition duration-300 
                      hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-yellow-400 hover:via-orange-500 hover:to-red-500
                      hover:ring-2 hover:ring-orange-400/40"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
