import React, { useState } from 'react';
import { Layers, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Mobile Left: Hamburger */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-500 via-pink-500 to-purple-600 flex items-center justify-center text-white font-black text-lg shadow-sm">
              <Layers className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">
              Dev <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">Stack</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
            <a href="#home" className="text-slate-900 font-semibold hover:text-purple-600 transition-colors">Home</a>
            <a href="#technologies" className="hover:text-purple-600 transition-colors">Technologies</a>
            <a href="#projects" className="hover:text-purple-600 transition-colors">Projects</a>
            <a href="#about" className="hover:text-purple-600 transition-colors">About</a>
            <a href="#contact" className="hover:text-purple-600 transition-colors">Contact</a>
          </div>

          {/* Right Buttons */}
          <div className="flex items-center space-x-3">
            <button className="text-sm font-semibold text-slate-700 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
              Sign In
            </button>
            <button className="text-sm font-semibold text-white bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 px-5 py-2 rounded-full shadow-md shadow-pink-500/20 hover:opacity-95 transition-all transform hover:-translate-y-0.5">
              Sign Up
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-2 pb-4 space-y-2 text-sm font-medium text-slate-700">
          <a href="#home" className="block py-2 hover:text-purple-600">Home</a>
          <a href="#technologies" className="block py-2 hover:text-purple-600">Technologies</a>
          <a href="#projects" className="block py-2 hover:text-purple-600">Projects</a>
          <a href="#about" className="block py-2 hover:text-purple-600">About</a>
          <a href="#contact" className="block py-2 hover:text-purple-600">Contact</a>
        </div>
      )}
    </nav>
  );
};