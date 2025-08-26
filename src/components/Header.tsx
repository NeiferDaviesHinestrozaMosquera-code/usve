'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Car, Menu, X, Search, User, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { href: '/', label: 'Inicio' },
    { href: '/vehiculos', label: 'Vehículos' },
    { href: '/vender', label: 'Vender' },
    { href: '/financiacion', label: 'Financiación' },
    { href: '/contacto', label: 'Contacto' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'glass-effect backdrop-blur-md border-b border-white/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="p-2 rounded-lg neon-glow"
            >
              <Car className="h-8 w-8 text-[var(--accent-color)]" />
            </motion.div>
            <span className="text-xl lg:text-2xl font-bold gradient-text">
              AutoElite
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                <Link
                  href={item.href}
                  className="relative text-white/80 hover:text-white transition-colors duration-300 group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[var(--accent-color)] to-[var(--secondary-color)] transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg glass-effect hover:neon-glow transition-all duration-300"
            >
              <Search className="h-5 w-5 text-white/80" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg glass-effect hover:neon-glow transition-all duration-300"
            >
              <Heart className="h-5 w-5 text-white/80" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg glass-effect hover:neon-glow transition-all duration-300"
            >
              <User className="h-5 w-5 text-white/80" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-gradient-to-r from-[var(--accent-color)] to-[var(--secondary-color)] text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-[var(--accent-color)]/25 transition-all duration-300"
            >
              Publicar Vehículo
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg glass-effect"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-white" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass-effect border-t border-white/10"
          >
            <div className="container mx-auto px-4 py-4">
              <nav className="flex flex-col space-y-4">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="block text-white/80 hover:text-white transition-colors duration-300 py-2"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <div className="flex items-center space-x-4 pt-4 border-t border-white/10">
                  <button className="p-2 rounded-lg glass-effect">
                    <Search className="h-5 w-5 text-white/80" />
                  </button>
                  <button className="p-2 rounded-lg glass-effect">
                    <Heart className="h-5 w-5 text-white/80" />
                  </button>
                  <button className="p-2 rounded-lg glass-effect">
                    <User className="h-5 w-5 text-white/80" />
                  </button>
                </div>
                <button className="w-full px-6 py-3 bg-gradient-to-r from-[var(--accent-color)] to-[var(--secondary-color)] text-black font-semibold rounded-lg mt-4">
                  Publicar Vehículo
                </button>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;

