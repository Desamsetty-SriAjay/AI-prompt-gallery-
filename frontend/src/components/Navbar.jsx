import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-center mt-6 md:mt-7 px-4 sm:px-6">
      <div
        className="
        backdrop-blur-lg bg-white/10 
        border border-white/20 
        rounded-full 
        flex items-center justify-between 
        px-4 sm:px-6 md:px-10 
        py-3 md:py-0 
        h-auto md:h-[9vh] 
        w-full max-w-4xl
        shadow-lg
      "
      >
        {/* Logo - Adjusted for mobile */}
        <h1 className="text-xl sm:text-2xl md:text-2xl font-bold text-white tracking-wide whitespace-nowrap">
          <span className="text-purple-400">AI</span>
          {/* Show full text on all screens */}
          <span className="ml-1">Prompt Gallery</span>
        </h1>

        {/* Links - Adjusted spacing for mobile */}
        <div className="flex gap-3 sm:gap-4 md:gap-8 text-white text-sm sm:text-base md:text-lg">
          <a
            href="/"
            className="hover:text-purple-400 transition-colors duration-300 whitespace-nowrap"
          >
            Home
          </a>
          <a
            href="/gallery"
            className="hover:text-purple-400 transition-colors duration-300 whitespace-nowrap"
          >
            Gallery
          </a>
        </div>  
      </div>
    </nav>
  );
};

export default Navbar;