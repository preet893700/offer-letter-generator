import React from 'react';
import { Link } from 'react-router-dom';
import hekaosLogo from '../assets/Hekaos Insta Logo.png';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <img 
              src={hekaosLogo} 
              alt="HEKAOS Logo" 
              className="h-10 w-auto object-contain"
            />
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-900">HEKAOS</span>
              <p className="text-xs text-gray-500 italic hidden sm:block -mt-0.5">
                Where Cutting-Edge Tech Awakens Ancient Lore
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <button className="text-[#D32F2F] font-medium hover:underline transition-all">
              Sign In
            </button>
            <button className="bg-[#D32F2F] text-white px-5 py-2 rounded-md hover:bg-[#b71c1c] transition-all font-medium shadow-sm hover:shadow-md">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;