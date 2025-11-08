import React, { useState } from 'react'
import Admin from './pages/Admin'
import { Route, Routes, Link } from 'react-router-dom'
import ListPrompts from './pages/ListPrompts'

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className='flex flex-col md:flex-row h-screen'>
      {/* Mobile Menu Button */}
      <button 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-[#9823f1] text-white p-2 rounded-lg"
      >
        ☰
      </button>

      {/* Sidebar */}
      <div className={`bg-[#1b062c] w-full md:w-[20vw] p-4 flex flex-col gap-4 transition-all duration-300 ${isMenuOpen ? 'block' : 'hidden md:flex'}`}>
        <h2 className='text-xl font-bold mb-4 text-white'>Menu</h2>
        <Link
          to="/"
          onClick={() => setIsMenuOpen(false)}
          className="px-3 py-2 rounded-lg bg-[#9823f1] text-white font-bold hover:bg-[#60119c] transition text-center md:text-left"
        >
          Admin
        </Link>
        <Link
          to="/promptsList"
          onClick={() => setIsMenuOpen(false)}
          className="px-3 py-2 rounded-lg bg-[#9823f1] text-white font-bold hover:bg-[#60119c] transition text-center md:text-left"
        >
          List Prompts
        </Link>
      </div>
     
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Admin />} />
          <Route path="/promptsList" element={<ListPrompts />} />
        </Routes>
      </div>
    </div>
  )
}

export default App;