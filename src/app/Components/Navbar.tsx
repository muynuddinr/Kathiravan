"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isScrolled ? 'bg-white shadow-md' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-black tracking-tight">Kathiravan</span>
              <span className="ml-2 w-1 h-1 bg-black rounded-full"></span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-800 hover:text-black px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/About" className="text-gray-800 hover:text-black px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group">
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/Projects" className="text-gray-800 hover:text-black px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group">
              Projects
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/Contact" className="ml-2 bg-black text-white px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-gray-800">
              Contact
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 hover:text-black focus:outline-none transition duration-300"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg rounded-b-lg mx-2 mt-1">
          <div className="px-2 pt-2 pb-4 space-y-1">
            <Link href="/" className="text-gray-800 hover:text-black block px-4 py-3 rounded-md text-base font-medium transition-all duration-300 hover:bg-gray-100">
              Home
            </Link>
            <Link href="/About" className="text-gray-800 hover:text-black block px-4 py-3 rounded-md text-base font-medium transition-all duration-300 hover:bg-gray-100">
              About
            </Link>
            <Link href="/Projects" className="text-gray-800 hover:text-black block px-4 py-3 rounded-md text-base font-medium transition-all duration-300 hover:bg-gray-100">
              Projects
            </Link>
            <Link href="/Contact" className="text-gray-800 hover:text-black block px-4 py-3 rounded-md text-base font-medium transition-all duration-300 hover:bg-gray-100">
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;