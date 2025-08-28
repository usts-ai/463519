import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingDown, FiPackage, FiGift, FiMessageSquare } from 'react-icons/fi';

interface AlertItemProps {
  type: 'price' | 'stock' | 'promo' | 'review';
  message: string;
  date: string;
  priority: 'high' | 'medium' | 'low';
  index: number;
}

const AlertItem: React.FC<AlertItemProps> = ({ type, message, date, priority, index }) => {
  const getIcon = () => {
    switch (type) {
      case 'price':
        return <FiTrendingDown className="w-5 h-5" />;
      case 'stock':
        return <FiPackage className="w-5 h-5" />;
      case 'promo':
        return <FiGift className="w-5 h-5" />;
      case 'review':
        return <FiMessageSquare className="w-5 h-5" />;
      default:
        return <FiTrendingDown className="w-5 h-5" />;
    }
  };

  const getIconBgColor = () => {
    switch (type) {
      case 'price':
        return 'bg-red-100 text-red-600';
      case 'stock':
        return 'bg-amber-100 text-amber-600';
      case 'promo':
        return 'bg-purple-100 text-purple-600';
      case 'review':
        return 'bg-blue-100 text-blue-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getPriorityColor = () => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'medium':
        return 'bg-amber-100 text-amber-700';
      case 'low':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <motion.div 
      className="flex items-center gap-4 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors duration-200"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <div className={`flex-shrink-0 p-2 rounded-lg ${getIconBgColor()}`}>
        {getIcon()}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800 truncate">{message}</p>
        <p className="text-xs text-gray-500">{date}</p>
      </div>
      <span className={`px-2 py-1 text-xs font-medium rounded ${getPriorityColor()}`}>
        {priority === 'high' ? 'Urgent' : priority === 'medium' ? 'Important' : 'Info'}
      </span>
    </motion.div>
  );
};

export default AlertItem;
