import React, { useState, useEffect } from 'react';
import { Search, Bell, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'TV Shows', 'Movies', 'New & Popular', 'My List'];

  return (
    <nav
      className={`fixed top-0 z-50 w-full px-4 py-4 transition-colors duration-300 md:px-12 ${
        isScrolled ? 'bg-black/90 shadow-xl' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-bold tracking-tighter text-red-600 md:text-3xl">
            STREAMLY
          </h1>
          <ul className="hidden items-center gap-6 text-sm font-medium text-gray-300 md:flex">
            {navLinks.map((link) => (
              <li
                key={link}
                className="cursor-pointer transition-colors hover:text-white"
              >
                {link}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-4 text-white md:gap-6">
          <Search className="h-5 w-5 cursor-pointer transition-opacity hover:opacity-80" />
          <Bell className="h-5 w-5 cursor-pointer transition-opacity hover:opacity-80" />
          <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded bg-red-600 font-bold">
            <User className="h-5 w-5" />
          </div>
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute left-0 top-full flex w-full flex-col gap-4 bg-black/95 p-6 text-gray-300 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-lg font-medium hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;