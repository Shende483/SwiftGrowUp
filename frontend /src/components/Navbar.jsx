import React, { useState } from "react";
import { Menu, X } from 'lucide-react';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const WA_NUMBER = "7972448328";

  // Home वर क्लिक केल्यावर Full Reload
  const goToHome = () => {
    window.location.href = '/';
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-green-700 text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span>🚚 Aapka Vishwas, Hamari Seva</span>
          <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">
            📱 Order on WhatsApp
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          
          {/* Logo - Click to Reload Home */}
          <div 
            onClick={goToHome}
            className="cursor-pointer flex items-center gap-2"
          >
            <img src="/logo.jpeg" alt="Logo" className="h-10 md:h-12 w-auto" />
            <div>
              <div className="text-2xl md:text-3xl font-bold text-gray-900">
                Swift<span className="text-green-600">Grow</span>Up
              </div>
              <div className="text-[10px] text-gray-500 -mt-1">WHOLESALE SUPPLY</div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 text-base font-medium">
            <button 
              onClick={goToHome}
              className={currentPage === 'home' ? "text-green-600 font-semibold" : "hover:text-green-600 transition"}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentPage('products')} 
              className={currentPage === 'products' ? "text-green-600 font-semibold" : "hover:text-green-600 transition"}
            >
              Products
            </button>
            <button 
              onClick={() => setCurrentPage('about')} 
              className={currentPage === 'about' ? "text-green-600 font-semibold" : "hover:text-green-600 transition"}
            >
              About
            </button>
            <button 
              onClick={() => setCurrentPage('contact')} 
              className={currentPage === 'contact' ? "text-green-600 font-semibold" : "hover:text-green-600 transition"}
            >
              Contact
            </button>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${WA_NUMBER}?text=Hello%20SwiftGrowUp%2C%20I%20want%20wholesale%20price%20list`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 hidden md:flex items-center gap-2 text-sm"
            >
              💬 Order Now
            </a>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-3xl p-1" 
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t py-6 shadow-lg">
            <div className="flex flex-col text-center text-lg font-medium space-y-6">
              <button onClick={() => { goToHome(); setMenuOpen(false); }}>Home</button>
              <button onClick={() => { setCurrentPage('products'); setMenuOpen(false); }}>Products</button>
              <button onClick={() => { setCurrentPage('about'); setMenuOpen(false); }}>About Us</button>
              <button onClick={() => { setCurrentPage('contact'); setMenuOpen(false); }}>Contact Us</button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;