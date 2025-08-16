import React from 'react';
import { motion } from 'framer-motion';
import { FiTwitter, FiLinkedin, FiFacebook, FiMail } from 'react-icons/fi';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const socialIcons = [
    { icon: <FiTwitter size={20} />, label: "Twitter" },
    { icon: <FiLinkedin size={20} />, label: "LinkedIn" },
    { icon: <FiFacebook size={20} />, label: "Facebook" },
    { icon: <FiMail size={20} />, label: "Email" }
  ];
  
  return (
    <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="col-span-1 md:col-span-2"
          >
            <div className="flex items-center mb-4">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 text-transparent bg-clip-text mr-1">FV</div>
              <div>
                <span className="font-bold text-lg text-gray-800">France</span>
                <span className="font-bold text-lg text-blue-800">Vérification</span>
              </div>
            </div>
            <p className="text-gray-600 mb-4">
              France Vérification, la solution SaaS innovante qui utilise l'intelligence artificielle pour vérifier l'authenticité des documents administratifs français en quelques secondes.
            </p>
            <div className="flex space-x-4">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-50 hover:bg-blue-100 text-blue-700 p-2 rounded-full transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="col-span-1"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Liens utiles</h3>
            <ul className="space-y-2 text-gray-600">
              <li>
                <a href="#" className="hover:text-blue-600 transition-colors">À propos</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition-colors">Fonctionnalités</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition-colors">Tarifs</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition-colors">Témoignages</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition-colors">Centre d'aide</a>
              </li>
            </ul>
          </motion.div>
          
          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="col-span-1"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-600">
              <li>
                contact@franceverification.fr
              </li>
              <li>
                01 23 45 67 89
              </li>
              <li>
                8 rue de la Vérification <br />
                75008 Paris, France
              </li>
            </ul>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
            >
              Nous contacter
            </motion.button>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="border-t border-gray-200 pt-6 mt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm"
        >
          <p>&copy; {currentYear} France Vérification. Tous droits réservés.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-blue-600 transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-blue-600 transition-colors">CGU</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Mentions légales</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
