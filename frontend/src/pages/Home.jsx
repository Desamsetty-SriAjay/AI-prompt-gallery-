import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen text-white">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-4 md:px-6 py-20 md:py-32">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 md:mb-6">
          Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">AI Prompt Gallery</span>
        </h1>

        <p className="text-base md:text-lg lg:text-2xl font-light text-purple-200 max-w-2xl mb-6 md:mb-10 px-4">
          Turn <span className="text-purple-400 font-semibold">words</span> into
          stunning <span className="text-pink-400 font-semibold">visuals</span>{" "}
          with the power of AI.
        </p>

        <Link 
          to="/gallery"
          className="px-6 md:px-10 py-3 md:py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-105 text-white text-base md:text-lg font-semibold rounded-full shadow-2xl"
        >
          Get Started
        </Link>
      </section>
    </div>
  );
};

export default Home;