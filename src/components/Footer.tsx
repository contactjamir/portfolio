import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="fixed bottom-4 left-0 w-full z-40 pointer-events-none">
      <div className="max-w-6xl mx-auto text-center pointer-events-auto">
        <div className="inline-block px-4 py-2 rounded-md bg-white/60 dark:bg-slate-900/60 text-sm text-slate-700 dark:text-slate-300 shadow">
          © {new Date().getFullYear()} Jamiruddin Abdullah
        </div>
      </div>
    </footer>
  );
};

export default Footer;
