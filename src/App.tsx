import React from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App min-h-screen flex flex-col">
      <Header />
      <motion.main 
        className="flex-grow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Dashboard />
      </motion.main>
      <Footer />
    </div>
  );
}

export default App;
