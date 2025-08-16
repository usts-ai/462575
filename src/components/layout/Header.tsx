import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiBell, FiSettings, FiUser, FiLogOut, FiMenu, FiX } from 'react-icons/fi';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [notifications] = useState(3);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 py-3'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 text-transparent bg-clip-text mr-1">FV</div>
            <div className="hidden md:block">
              <span className="font-bold text-xl text-gray-800">France</span>
              <span className="font-bold text-xl text-blue-800">Vérification</span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Search Bar */}
            <div className="relative">
              <input 
                type="text" 
                placeholder="Rechercher un document..."
                className="bg-gray-100 rounded-full py-2 pl-10 pr-4 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
              <FiSearch className="absolute left-3 top-2.5 text-gray-500" />
            </div>
            
            {/* Icons */}
            <div className="flex items-center space-x-5">
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="relative"
              >
                <FiBell size={20} className="text-gray-600 hover:text-blue-600 cursor-pointer transition-colors" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                    {notifications}
                  </span>
                )}
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.1 }}>
                <FiSettings size={20} className="text-gray-600 hover:text-blue-600 cursor-pointer transition-colors" />
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2 cursor-pointer bg-blue-50 hover:bg-blue-100 py-1.5 px-3 rounded-full transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 flex items-center justify-center text-white font-medium">
                  AD
                </div>
                <span className="font-medium text-gray-700">Admin</span>
              </motion.div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-600 focus:outline-none"
            >
              {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white border-t border-gray-100 py-3 px-4 shadow-lg"
        >
          <div className="flex items-center mb-4 border rounded-full pl-3 pr-2 py-1">
            <FiSearch className="text-gray-500 mr-2" />
            <input 
              type="text" 
              placeholder="Rechercher un document..."
              className="w-full focus:outline-none"
            />
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-2 hover:bg-blue-50 rounded-lg cursor-pointer">
              <div className="flex items-center">
                <FiBell size={18} className="text-gray-600 mr-3" />
                <span className="font-medium text-gray-700">Notifications</span>
              </div>
              {notifications > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {notifications}
                </span>
              )}
            </div>
            
            <div className="flex items-center p-2 hover:bg-blue-50 rounded-lg cursor-pointer">
              <FiSettings size={18} className="text-gray-600 mr-3" />
              <span className="font-medium text-gray-700">Paramètres</span>
            </div>
            
            <div className="flex items-center p-2 hover:bg-blue-50 rounded-lg cursor-pointer">
              <FiUser size={18} className="text-gray-600 mr-3" />
              <span className="font-medium text-gray-700">Mon compte</span>
            </div>
            
            <div className="flex items-center p-2 hover:bg-blue-50 rounded-lg cursor-pointer">
              <FiLogOut size={18} className="text-gray-600 mr-3" />
              <span className="font-medium text-gray-700">Déconnexion</span>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
