import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  trend?: {
    value: number;
    positive: boolean;
  };
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, trend }) => {
  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-gray-500 font-medium text-sm mb-1">{title}</h3>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          
          {trend && (
            <div className={`mt-2 flex items-center ${trend.positive ? 'text-green-600' : 'text-red-600'}`}>
              <span className="text-xs font-medium">
                {trend.positive ? '+' : '-'}{trend.value}%
              </span>
              <span className="ml-1 text-xs text-gray-500">vs dernier mois</span>
            </div>
          )}
        </div>
        
        <div className={`p-3 rounded-xl ${color}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
