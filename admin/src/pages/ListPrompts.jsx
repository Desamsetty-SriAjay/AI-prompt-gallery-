import axios from 'axios';
import React, { useEffect, useState } from 'react'

const ListPrompts = () => {
  const [prompts, setPrompts] = useState([]);

  const fetchPrompts = async () => {
    // Use import.meta.env for Vite
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';
    const response = await axios.get(`${API_URL}/api/admin/all-prompts`);
    setPrompts(response.data);
  }

  const handleDelete = async (id) => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';
    await axios.delete(`${API_URL}/api/admin/delete-prompt/${id}`);
    fetchPrompts(); // refresh list
  };

  useEffect(() => {
    fetchPrompts();
  }, []);

  return (
    <div className="p-4 md:p-6 bg-[#0a0011] h-full overflow-auto">
      <h2 className="text-xl md:text-2xl font-bold mb-4 text-white">List of Prompts</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {prompts.map((prompt) => (
          <div
            key={prompt.id}
            className="border p-4 rounded-lg shadow hover:shadow-lg transition bg-[#8e68a9]"
          >
            <img
              src={prompt.imageUrl}
              alt={prompt.promptText}
              className="w-full h-32 md:h-40 object-cover rounded-md mb-2"
            />
            <p className="text-sm font-medium break-words">{prompt.promptText}</p>
            <button
              onClick={() => handleDelete(prompt.id)}
              className="bg-[#0a0011] text-white px-3 py-1 mt-2 rounded hover:bg-[#36025b] text-sm md:text-base"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ListPrompts;