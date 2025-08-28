import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiTrendingDown, FiPercent, FiEye, FiBell, FiUsers } from 'react-icons/fi';

import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import PriceChart from '../components/PriceChart';
import DonutChart from '../components/DonutChart';
import AlertItem from '../components/AlertItem';
import ProductCard from '../components/ProductCard';

import {
  competitors,
  stats,
  priceEvolutionData,
  sentimentData,
  promotionsData,
  stockData,
  recentAlerts
} from '../data/mockData';

const Dashboard: React.FC = () => {
  // Animation variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-6 md:py-10">
        {/* Hero section */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            Tableau de Bord
          </h1>
          <p className="text-gray-600">
            Surveillez en temps réel l'activité de vos concurrents et recevez des alertes personnalisées.
          </p>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <StatCard 
            title="Prix Moyen du Marché" 
            value={`${stats.prixMoyenDuMarché} €`} 
            icon={<FiTrendingDown className="w-6 h-6" />}
            change={{ value: stats.variationPrixHebdo, isPositive: stats.variationPrixHebdo > 0 }}
            delay={0.1}
          />
          <StatCard 
            title="Produits Surveillés" 
            value={stats.produitsSurveillés} 
            icon={<FiEye className="w-6 h-6" />}
            delay={0.2}
          />
          <StatCard 
            title="Alertes Aujourd'hui" 
            value={stats.alertesAujourdhui} 
            icon={<FiBell className="w-6 h-6" />}
            delay={0.3}
          />
          <StatCard 
            title="Concurrents Actifs" 
            value={stats.concurrentsActifs} 
            icon={<FiUsers className="w-6 h-6" />}
            delay={0.4}
          />
          <StatCard 
            title="Promotions Actives" 
            value={`${promotionsData.datasets[0].data.reduce((a, b) => a + b, 0) - promotionsData.datasets[0].data[0]}`}
            icon={<FiPercent className="w-6 h-6" />}
            delay={0.5}
          />
        </div>

        {/* Main charts section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <ChartCard 
            title="Évolution des Prix" 
            subtitle="30 derniers jours"
            fullWidth={true}
            className="lg:col-span-3"
          >
            <PriceChart data={priceEvolutionData} />
          </ChartCard>
          
          <ChartCard 
            title="Sentiment des Avis" 
            subtitle="Répartition globale"
            delay={0.2}
          >
            <DonutChart data={sentimentData} />
          </ChartCard>
          
          <ChartCard 
            title="Types de Promotions" 
            subtitle="Répartition actuelle"
            delay={0.3}
          >
            <DonutChart data={promotionsData} />
          </ChartCard>
          
          <ChartCard 
            title="État des Stocks" 
            subtitle="Tous produits confondus"
            delay={0.4}
          >
            <DonutChart data={stockData} />
          </ChartCard>
        </div>

        {/* Recent alerts and product lists */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Recent alerts */}
          <motion.div 
            className="lg:col-span-1"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <ChartCard title="Alertes Récentes" subtitle="Dernières 24 heures">
              <div className="space-y-3 mt-2">
                {recentAlerts.map((alert, index) => (
                  <AlertItem 
                    key={alert.id}
                    type={alert.type as 'price' | 'stock' | 'promo' | 'review'}
                    message={alert.message}
                    date={alert.date}
                    priority={alert.priority as 'high' | 'medium' | 'low'}
                    index={index}
                  />
                ))}
                <motion.div 
                  className="mt-4 text-center"
                  variants={itemVariants}
                >
                  <button className="text-blue-600 text-sm font-medium hover:text-blue-800 transition-colors">
                    Voir toutes les alertes →
                  </button>
                </motion.div>
              </div>
            </ChartCard>
          </motion.div>

          {/* Products section */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Produits Surveillés</h2>
              <button className="text-sm text-blue-600 font-medium hover:text-blue-800 transition-colors">
                Voir tous les produits
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {competitors.slice(0, 4).map((competitor, index) => (
                competitor.products.map(product => (
                  <ProductCard 
                    key={product.id}
                    product={product}
                    competitorName={competitor.name}
                    index={index}
                  />
                ))
              ))}
            </div>
          </div>
        </div>

        {/* Call to action */}
        <motion.div 
          className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center text-white shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl md:text-2xl font-bold mb-2">Optimisez votre veille concurrentielle</h3>
            <p className="text-blue-100 max-w-xl">
              Ajoutez plus de concurrents à surveiller et personnalisez vos alertes pour ne manquer aucune opportunité commerciale.
            </p>
          </div>
          <motion.button 
            className="bg-white text-blue-600 font-medium px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Ajouter un concurrent
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
