import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { motion } from 'framer-motion';

// Enregistrement des composants Chart.js nécessaires
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface SubscriptionChartProps {
  labels: string[];
  standard: number[];
  premium: number[];
  entreprise: number[];
}

const SubscriptionChart: React.FC<SubscriptionChartProps> = ({ 
  labels, 
  standard, 
  premium, 
  entreprise 
}) => {
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Standard',
        data: standard,
        backgroundColor: 'rgba(96, 165, 250, 0.8)',
        borderWidth: 0,
        borderRadius: 4,
        barPercentage: 0.6,
        categoryPercentage: 0.7,
      },
      {
        label: 'Premium',
        data: premium,
        backgroundColor: 'rgba(37, 99, 235, 0.8)',
        borderWidth: 0,
        borderRadius: 4,
        barPercentage: 0.6,
        categoryPercentage: 0.7,
      },
      {
        label: 'Entreprise',
        data: entreprise,
        backgroundColor: 'rgba(30, 64, 175, 0.8)',
        borderWidth: 0,
        borderRadius: 4,
        barPercentage: 0.6,
        categoryPercentage: 0.7,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        align: 'end' as const,
        labels: {
          boxWidth: 12,
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 20,
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        titleColor: '#1e293b',
        bodyColor: '#1e293b',
        bodyFont: {
          size: 13
        },
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        padding: 12,
        borderColor: 'rgba(0, 0, 0, 0.05)',
        borderWidth: 1,
        boxPadding: 5,
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 12
          },
          color: '#64748b'
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.06)',
          drawBorder: false
        },
        ticks: {
          font: {
            size: 12
          },
          color: '#64748b',
          callback: function(value: any) {
            return value;
          }
        }
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm h-full"
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Évolution des abonnements</h3>
      <div className="h-72">
        <Bar data={chartData} options={options as any} />
      </div>
    </motion.div>
  );
};

export default SubscriptionChart;
