import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <motion.div 
            className="col-span-1 md:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 text-transparent bg-clip-text mb-4">
              VeilleCompet<span className="text-blue-400">AI</span>
            </h3>
            <p className="text-gray-400 mb-4">
              Solution intelligente de veille concurrentielle pour e-commerce. Suivez les prix, les stocks, les avis et les promotions de vos concurrents.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="#" 
                className="text-gray-400 hover:text-white transition-colors duration-300"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiTwitter className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors duration-300"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiLinkedin className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors duration-300"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiGithub className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Navigation links */}
          <motion.div 
            className="col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <a href="#dashboard" className="text-gray-400 hover:text-white transition-colors duration-300">Dashboard</a>
              </li>
              <li>
                <a href="#concurrents" className="text-gray-400 hover:text-white transition-colors duration-300">Concurrents</a>
              </li>
              <li>
                <a href="#produits" className="text-gray-400 hover:text-white transition-colors duration-300">Produits</a>
              </li>
              <li>
                <a href="#alertes" className="text-gray-400 hover:text-white transition-colors duration-300">Alertes</a>
              </li>
              <li>
                <a href="#rapports" className="text-gray-400 hover:text-white transition-colors duration-300">Rapports</a>
              </li>
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div 
            className="col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-4">Ressources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Documentation</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Tutoriels</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">API</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Partenaires</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Blog</a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div 
            className="col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <p className="text-gray-400 mb-2">
              <FiMail className="inline-block mr-2" /> contact@veillecompet-ai.fr
            </p>
            <p className="text-gray-400 mb-4">
              Paris, France
            </p>
            <div>
              <motion.button 
                className="bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Nous contacter
              </motion.button>
            </div>
          </motion.div>
        </div>
        
        <motion.hr 
          className="border-gray-800 my-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        />
        
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} VeilleCompetAI. Tous droits réservés.
          </p>
          <div className="flex space-x-4 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors duration-300">Mentions légales</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition-colors duration-300">CGU</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
