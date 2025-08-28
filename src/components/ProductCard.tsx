import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiArrowUp, FiMinus } from 'react-icons/fi';
import { Product } from '../data/mockData';

interface ProductCardProps {
  product: Product;
  competitorName: string;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, competitorName, index }) => {
  const priceChange = product.currentPrice - product.previousPrice;
  const priceChangePercent = ((priceChange / product.previousPrice) * 100).toFixed(1);
  const isPriceDown = priceChange < 0;
  const isPriceUnchanged = priceChange === 0;

  // Calculate average rating
  const averageRating = product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length;

  // Count sentiment types
  const sentimentCounts = {
    positive: product.reviews.filter(review => review.sentiment === 'positive').length,
    neutral: product.reviews.filter(review => review.sentiment === 'neutral').length,
    negative: product.reviews.filter(review => review.sentiment === 'negative').length,
  };

  // Get stock status styling
  const getStockStatusStyle = () => {
    switch (product.stock) {
      case 'En stock':
        return 'bg-green-100 text-green-700';
      case 'Stock limité':
        return 'bg-amber-100 text-amber-700';
      case 'Rupture de stock':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  // Render stars for rating
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<span key={i} className="text-amber-400">★</span>);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<span key={i} className="text-amber-400">★</span>);
      } else {
        stars.push(<span key={i} className="text-gray-300">★</span>);
      }
    }

    return stars;
  };

  return (
    <motion.div
      className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        y: -5, 
        boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.1)',
        transition: { duration: 0.3 } 
      }}
    >
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-medium text-lg text-gray-900 mb-1">{product.name}</h3>
            <p className="text-sm text-gray-500 mb-3">Chez {competitorName}</p>
          </div>
          <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStockStatusStyle()}`}>
            {product.stock}
          </span>
        </div>

        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="text-2xl font-bold text-gray-900">{product.currentPrice} €</span>
            {!isPriceUnchanged && (
              <span className={`text-sm ml-2 ${isPriceDown ? 'text-green-600' : 'text-red-600'}`}>
                {isPriceDown ? '-' : '+'}{Math.abs(priceChange)} € ({Math.abs(Number(priceChangePercent))}%)
              </span>
            )}
          </div>
          <div className={`p-2 rounded-full ${
            isPriceDown 
              ? 'bg-green-100 text-green-600' 
              : isPriceUnchanged 
              ? 'bg-gray-100 text-gray-600' 
              : 'bg-red-100 text-red-600'
          }`}>
            {isPriceDown ? (
              <FiArrowDown className="w-5 h-5" />
            ) : isPriceUnchanged ? (
              <FiMinus className="w-5 h-5" />
            ) : (
              <FiArrowUp className="w-5 h-5" />
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Avis clients</p>
            <div className="flex items-center">
              <div className="mr-2">
                {renderStars(averageRating)}
              </div>
              <span className="text-sm font-medium">{averageRating.toFixed(1)}</span>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Sentiment</p>
            <div className="flex space-x-1">
              <span className="h-2 bg-green-500 rounded" style={{ width: `${(sentimentCounts.positive / product.reviews.length) * 100}%` }}></span>
              <span className="h-2 bg-amber-400 rounded" style={{ width: `${(sentimentCounts.neutral / product.reviews.length) * 100}%` }}></span>
              <span className="h-2 bg-red-500 rounded" style={{ width: `${(sentimentCounts.negative / product.reviews.length) * 100}%` }}></span>
            </div>
          </div>
        </div>

        {product.promotions.length > 0 && (
          <div className="mt-4 p-2 bg-purple-50 border border-purple-100 rounded-lg">
            <p className="text-xs font-medium text-purple-700 mb-1">Promotion en cours</p>
            <p className="text-sm">{product.promotions[0].type}: {product.promotions[0].value}</p>
            <p className="text-xs text-gray-500 mt-1">
              Jusqu'au {new Date(product.promotions[0].endDate).toLocaleDateString('fr-FR')}
            </p>
          </div>
        )}
      </div>
      
      <div className="border-t border-gray-200">
        <button className="w-full py-3 text-sm text-blue-600 font-medium hover:bg-blue-50 transition-colors">
          Voir l'historique complet
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
