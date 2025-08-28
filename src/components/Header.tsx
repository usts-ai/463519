import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiBell, FiSettings, FiUser, FiSearch, FiMenu, FiX } from 'react-icons/fi';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 shadow-md backdrop-blur-sm' : 'bg-transparent'
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-3 md:py-4 flex justify-between items-center">
        <motion.div 
          className="flex items-center"
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-400 text-transparent bg-clip-text">
            VeilleCompet<span className="text-blue-600">AI</span>
          </span>
        </motion.div>

        {/* Navigation desktop */}
        <motion.nav 
          className="hidden md:flex items-center space-x-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, staggerChildren: 0.1 }}
        >
          <motion.a 
            href="#dashboard" 
            className="font-medium text-gray-800 hover:text-blue-600 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Dashboard
          </motion.a>
          <motion.a 
            href="#concurrents" 
            className="font-medium text-gray-800 hover:text-blue-600 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Concurrents
          </motion.a>
          <motion.a 
            href="#produits" 
            className="font-medium text-gray-800 hover:text-blue-600 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Produits
          </motion.a>
          <motion.a 
            href="#alertes" 
            className="font-medium text-gray-800 hover:text-blue-600 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Alertes
          </motion.a>
          <motion.a 
            href="#rapports" 
            className="font-medium text-gray-800 hover:text-blue-600 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Rapports
          </motion.a>
        </motion.nav>

        {/* Action buttons */}
        <motion.div 
          className="hidden md:flex items-center space-x-4"
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <motion.button 
            className="p-2 rounded-full text-gray-600 hover:bg-gray-100 transition-colors duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiSearch className="w-5 h-5" />
          </motion.button>
          <motion.button 
            className="p-2 rounded-full text-gray-600 hover:bg-gray-100 transition-colors duration-300 relative"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiBell className="w-5 h-5" />
            <span className="absolute top-0 right-0 block w-2 h-2 bg-red-500 rounded-full"></span>
          </motion.button>
          <motion.button 
            className="p-2 rounded-full text-gray-600 hover:bg-gray-100 transition-colors duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiSettings className="w-5 h-5" />
          </motion.button>
          <motion.button 
            className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white"
            whileHover={{ scale: 1.1, backgroundColor: "#2563EB" }}
            whileTap={{ scale: 0.9 }}
          >
            <FiUser className="w-4 h-4" />
          </motion.button>
        </motion.div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <motion.button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-full text-gray-600 hover:bg-gray-100 transition-colors duration-300"
            whileTap={{ scale: 0.9 }}
          >
            {isMobileMenuOpen ? (
              <FiX className="w-6 h-6" />
            ) : (
              <FiMenu className="w-6 h-6" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <motion.div 
          className="md:hidden bg-white shadow-lg py-4 px-6"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col space-y-3">
            <a href="#dashboard" className="py-2 text-gray-800 hover:text-blue-600">Dashboard</a>
            <a href="#concurrents" className="py-2 text-gray-800 hover:text-blue-600">Concurrents</a>
            <a href="#produits" className="py-2 text-gray-800 hover:text-blue-600">Produits</a>
            <a href="#alertes" className="py-2 text-gray-800 hover:text-blue-600">Alertes</a>
            <a href="#rapports" className="py-2 text-gray-800 hover:text-blue-600">Rapports</a>
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
            <div className="flex space-x-4">
              <button className="p-2 rounded-full text-gray-600 hover:bg-gray-100">
                <FiSearch className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-full text-gray-600 hover:bg-gray-100 relative">
                <FiBell className="w-5 h-5" />
                <span className="absolute top-0 right-0 block w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 rounded-full text-gray-600 hover:bg-gray-100">
                <FiSettings className="w-5 h-5" />
              </button>
            </div>
            <button className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white">
              <FiUser className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
