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

interface CommercialChartProps {
  labels: string[];
  commissions: number[];
}

const CommercialChart: React.FC<CommercialChartProps> = ({ labels, commissions }) => {
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Commissions (€)',
        data: commissions,
        backgroundColor: [
          'rgba(37, 99, 235, 0.85)', 
          'rgba(59, 130, 246, 0.85)', 
          'rgba(96, 165, 250, 0.85)',
          'rgba(147, 197, 253, 0.85)',
          'rgba(191, 219, 254, 0.85)'
        ],
        borderWidth: 0,
        borderRadius: 4,
        barPercentage: 0.7,
        categoryPercentage: 0.7,
      }
    ]
  };

  const options = {
    indexAxis: 'y' as const,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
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
        callbacks: {
          label: function(context: any) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.x !== null) {
              label += new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(context.parsed.x);
            }
            return label;
          }
        }
      }
    },
    scales: {
      x: {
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
            return value + ' €';
          }
        }
      },
      y: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 12,
            weight: 'medium'
          },
          color: '#1e293b'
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
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Top commerciaux (commissions)</h3>
      <div className="h-72">
        <Bar data={chartData} options={options as any} />
      </div>
    </motion.div>
  );
};

export default CommercialChart;
