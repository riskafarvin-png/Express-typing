
import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-[#001f3f]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-2xl font-black tracking-tighter text-white">
                EXPRESS<span className="text-blue-400">TYPING</span>
              </span>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="hover:text-blue-400 px-3 py-2 text-sm font-medium transition-colors">Home</a>
              <a href="#services" className="hover:text-blue-400 px-3 py-2 text-sm font-medium transition-colors">Services</a>
              <a href="#translate" className="hover:text-blue-400 px-3 py-2 text-sm font-medium transition-colors">Instant Translate</a>
              <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all transform hover:scale-105">Contact Us</a>
            </div>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-blue-400 focus:outline-none"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#001f3f] border-b border-white/10 px-2 pt-2 pb-3 space-y-1 sm:px-3 animate-fade-in-down">
          <a href="#home" className="block hover:bg-blue-900/50 px-3 py-2 rounded-md text-base font-medium">Home</a>
          <a href="#services" className="block hover:bg-blue-900/50 px-3 py-2 rounded-md text-base font-medium">Services</a>
          <a href="#translate" className="block hover:bg-blue-900/50 px-3 py-2 rounded-md text-base font-medium">Instant Translate</a>
          <a href="#contact" className="block w-full text-center bg-blue-600 px-3 py-2 rounded-md text-base font-bold">Contact Us</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
