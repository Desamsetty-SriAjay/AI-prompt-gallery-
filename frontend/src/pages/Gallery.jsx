import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Gallery = () => {
  const [prompts, setPrompts] = useState([]);
  const [filteredPrompts, setFilteredPrompts] = useState([]);
  const [expandedPromptIds, setExpandedPromptIds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // Fetch prompts from backend
  useEffect(() => {
    const fetchPrompts = async () => {
      try {
        setIsLoading(true);
        // Use import.meta.env for Vite instead of process.env
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';
        const res = await axios.get(`${API_URL}/api/prompts/all`);
        setPrompts(res.data);
        setFilteredPrompts(res.data);
      } catch (err) {
        console.error("Error fetching prompts:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPrompts();
  }, []);

  // Search functionality
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredPrompts(prompts);
    } else {
      const filtered = prompts.filter(prompt =>
        prompt.promptText.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredPrompts(filtered);
    }
  }, [searchTerm, prompts]);

  // Function to copy prompt text
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        const notification = document.createElement('div');
        notification.className = 'copy-notification';
        notification.textContent = '✓ Prompt Copied!';
        notification.style.cssText = `
          position: fixed;
          top: 20px;
          right: 20px;
          background: rgba(34, 197, 94, 0.9);
          color: white;
          padding: 12px 20px;
          border-radius: 8px;
          font-weight: bold;
          z-index: 1000;
          animation: slideIn 0.3s ease-out;
        `;
        document.body.appendChild(notification);
        setTimeout(() => {
          document.body.removeChild(notification);
        }, 2000);
      })
      .catch((err) => console.error("Failed to copy:", err));
  };

  // Toggle Read More / Read Less
  const toggleReadMore = (id) => {
    if (expandedPromptIds.includes(id)) {
      setExpandedPromptIds(expandedPromptIds.filter((pid) => pid !== id));
    } else {
      setExpandedPromptIds([...expandedPromptIds, id]);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#090010] via-[#1a0033] to-[#090010] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center">
          <div className="relative">
            <div className="w-16 h-16 md:w-20 md:h-20 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 border-4 border-pink-500/20 border-b-pink-500 rounded-full animate-spin" style={{animationDirection: 'reverse'}}></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 md:w-3 md:h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
          </div>
          <p className="text-purple-200/80 text-base md:text-lg font-medium mt-4 md:mt-6">Loading prompts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#090010] via-[#1a0033] to-[#090010] py-6 md:py-10 px-4 md:px-6 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(#ec4899 1px, transparent 1px), linear-gradient(90deg, #ec4899 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10">
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-6 md:mb-10 px-2 md:px-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search prompts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-purple-900/20 border border-purple-500/30 rounded-2xl py-3 md:py-4 px-4 md:px-6 text-white placeholder-purple-300/60 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 backdrop-blur-sm transition-all duration-300 text-sm md:text-base"
            />
            <div className="absolute right-3 md:right-4 top-1/2 transform -translate-y-1/2">
              <svg 
                className="w-4 h-4 md:w-5 md:h-5 text-purple-400/60" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                />
              </svg>
            </div>
          </div>
          {searchTerm && (
            <p className="text-purple-300/80 text-xs md:text-sm mt-2 md:mt-3 text-center">
              Found {filteredPrompts.length} prompt{filteredPrompts.length !== 1 ? 's' : ''} matching "{searchTerm}"
            </p>
          )}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {filteredPrompts.map((prompt, index) => {
            const isExpanded = expandedPromptIds.includes(prompt.id);
            const displayText = isExpanded
              ? prompt.promptText
              : prompt.promptText.length > 100
              ? prompt.promptText.substring(0, 100) + "..."
              : prompt.promptText;

            return (
              <div
                key={prompt.id}
                className="group relative bg-gradient-to-br from-purple-900/20 via-pink-900/10 to-indigo-900/20 rounded-xl md:rounded-2xl overflow-hidden border border-purple-500/20 backdrop-blur-sm hover:border-purple-400/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10 h-full flex flex-col">
                  <div className="relative overflow-hidden">
                    <img
                      src={prompt.imageUrl}
                      alt={prompt.promptText}
                      className="w-full h-48 sm:h-56 md:h-64 lg:h-72 xl:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  <div className="p-3 md:p-4 flex flex-col">
                    <h3 className="text-white font-bold text-xs md:text-sm mb-2 flex items-center">
                      <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-2"></span>
                      PROMPT
                    </h3>
                    
                    <div className="mb-2 md:mb-3">
                      <p className="text-purple-100 text-xs md:text-sm leading-relaxed">
                        {displayText}
                      </p>

                      {prompt.promptText.length > 100 && (
                        <button
                          onClick={() => toggleReadMore(prompt.id)}
                          className="text-xs font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text hover:from-purple-400 hover:to-pink-400 transition-all duration-300 mt-1 md:mt-2 flex items-center"
                        >
                          {isExpanded ? (
                            <>
                              <span>Read Less</span>
                              <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                              </svg>
                            </>
                          ) : (
                            <>
                              <span>Read More</span>
                              <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleCopy(prompt.promptText)}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-2 px-3 md:px-4 rounded-lg md:rounded-xl hover:from-purple-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-105 border border-white/10 shadow-lg flex items-center justify-center gap-1 md:gap-2 text-xs md:text-sm"
                      >
                        <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        COPY PROMPT
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredPrompts.length === 0 && searchTerm && (
          <div className="text-center py-8 md:py-12">
            <div className="text-purple-300/60 text-base md:text-lg mb-3 md:mb-4">
              No prompts found matching "{searchTerm}"
            </div>
            <button
              onClick={() => setSearchTerm("")}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-2 px-4 md:px-6 rounded-xl hover:from-purple-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-105 text-sm md:text-base"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .copy-notification {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Gallery;