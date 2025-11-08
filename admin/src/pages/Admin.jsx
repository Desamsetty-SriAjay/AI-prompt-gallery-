import React, { useState } from "react";
import axios from "axios";

const Admin = () => {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("prompt", prompt);
    formData.append("image", image);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';
      const res = await axios.post(`${API_URL}/api/admin/add-prompt`, formData);
      alert("Prompt added successfully!");
      setPrompt("");
      setImage(null);
    } catch (err) {
      console.error(err);
      alert("Error uploading prompt");
    }
  };

  return (
    <div className="min-h-screen bg-[#090010] flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-[#1a0a2c] p-4 md:p-8 rounded-xl shadow-lg flex flex-col gap-4 w-full max-w-md">
        <h2 className="text-xl md:text-2xl font-bold text-white text-center">Add New Prompt</h2>
        <input
          type="text"
          placeholder="Enter prompt text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="p-3 rounded-md bg-gray-800 text-white text-sm md:text-base"
          required
        />
        <p className="text-white font-bold text-sm md:text-base">upload image</p>
        <input
          type="file"
          id="fileInput"
          onChange={(e) => setImage(e.target.files[0])}
          className="hidden"
          required
        />
        <label htmlFor="fileInput" className="cursor-pointer flex border h-20 md:h-40 text-white rounded-2xl justify-center items-center text-sm md:text-base">
          <button type="button" className="border-0 font-extrabold cursor-pointer"> 
            <span className="text-purple-600 font-extrabold">choose image</span> or drop here
          </button>
        </label>
        <button
          type="submit"
          className="bg-purple-500 hover:bg-purple-600 transition-all duration-300 text-white py-3 rounded-full font-semibold text-sm md:text-base"
        >
          Add Prompt
        </button>
      </form>
    </div>
  );
};

export default Admin;