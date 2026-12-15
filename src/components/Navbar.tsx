import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  const handleLinkClick = (label: string) => {
    setActiveLink(label);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[1fr_auto_1fr] md:flex items-center justify-between h-16 gap-2">
          {/* Mobile Left: Hamburger */}
          <div className="flex md:hidden justify-self-start">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className="p-2 -ml-1 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Brand Logo (Centered on Mobile, Left on Desktop) */}
          <a
            href="#home"
            onClick={() => handleLinkClick('Home')}
            className="justify-self-center md:justify-self-start flex items-center gap-2 shrink-0 whitespace-nowrap"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-brand flex items-center justify-center text-white font-extrabold text-xs sm:text-sm tracking-tight shadow-xs">
              DS
            </div>
            <span className="font-bold text-base sm:text-xl tracking-tight text-slate-900">
              Dev <span className="text-brand">Stack</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-7 lg:space-x-8 text-sm font-medium text-slate-600">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => handleLinkClick(link.label)}
                className={`transition-colors ${
                  activeLink === link.label
                    ? 'text-pink-600 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Buttons */}
          <div className="justify-self-end flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              className="whitespace-nowrap text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 px-1.5 sm:px-3 py-1.5 sm:py-2 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              className="whitespace-nowrap text-xs sm:text-sm font-semibold text-white bg-brand px-3 sm:px-5 py-1.5 sm:py-2 rounded-full shadow-sm shadow-pink-500/20 hover:opacity-90 transition-all cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-2 pb-4 space-y-1 text-sm font-medium text-slate-700 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => handleLinkClick(link.label)}
              className={`block rounded-lg px-3 py-2 transition-colors ${
                activeLink === link.label
                  ? 'bg-pink-50 text-pink-600 font-semibold'
                  : 'hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};