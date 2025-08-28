import React from 'react';
import { motion } from 'framer-motion';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  delay?: number;
  className?: string;
  fullWidth?: boolean;
}

const ChartCard: React.FC<ChartCardProps> = ({ 
  title, 
  subtitle,
  children, 
  delay = 0,
  className = '',
  fullWidth = false
}) => {
  return (
    <motion.div 
      className={`bg-white p-5 md:p-6 rounded-xl shadow-sm border border-gray-100 ${fullWidth ? 'col-span-full' : ''} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ 
        y: -5, 
        boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.1)', 
        transition: { duration: 0.3 } 
      }}
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      </div>
      <div className="w-full">
        {children}
      </div>
    </motion.div>
  );
};

export default ChartCard;
