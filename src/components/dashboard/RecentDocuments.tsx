import React from 'react';
import { motion } from 'framer-motion';
import { Document } from '../../data/documentsData';
import { FiFileText, FiCheckCircle, FiXCircle, FiClock, FiEye } from 'react-icons/fi';

interface RecentDocumentsProps {
  documents: Document[];
}

const RecentDocuments: React.FC<RecentDocumentsProps> = ({ documents }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'authentique':
        return <FiCheckCircle className="text-green-500" size={18} />;
      case 'falsifié':
        return <FiXCircle className="text-red-500" size={18} />;
      case 'en cours':
        return <FiClock className="text-blue-500" size={18} />;
      default:
        return <FiClock className="text-gray-400" size={18} />;
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'authentique':
        return 'bg-green-50 text-green-700';
      case 'falsifié':
        return 'bg-red-50 text-red-700';
      case 'en cours':
        return 'bg-blue-50 text-blue-700';
      default:
        return 'bg-gray-50 text-gray-700';
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: 'tween' } }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm h-full"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Documents récents</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center"
        >
          Voir tous <FiEye className="ml-1" size={16} />
        </motion.button>
      </div>

      <div className="overflow-hidden">
        <div className="overflow-x-auto">
          <motion.table 
            className="min-w-full" 
            variants={container}
            initial="hidden"
            animate="show"
          >
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Document</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Utilisateur</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <motion.tr 
                  key={doc.id} 
                  className="border-b border-gray-50 hover:bg-gray-50/50"
                  variants={item}
                >
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="mr-3 bg-blue-100 p-2 rounded-lg">
                        <FiFileText className="text-blue-700" />
                      </div>
                      <span className="font-medium text-gray-700 text-sm">{doc.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-sm text-gray-600">{doc.type}</td>
                  <td className="py-3 px-4 whitespace-nowrap text-sm text-gray-600">{doc.date}</td>
                  <td className="py-3 px-4 whitespace-nowrap text-sm text-gray-600">{doc.user}</td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClass(doc.status)}`}>
                        {getStatusIcon(doc.status)}
                        <span className="ml-1.5">{doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}</span>
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-sm">
                    {doc.score ? (
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2.5 mr-2">
                          <div 
                            className={`h-2.5 rounded-full ${doc.score > 80 ? 'bg-green-500' : doc.score > 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                            style={{ width: `${doc.score}%` }}
                          ></div>
                        </div>
                        <span className="text-gray-700 font-medium">{doc.score}%</span>
                      </div>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </motion.table>
        </div>
      </div>
    </motion.div>
  );
};

export default RecentDocuments;
