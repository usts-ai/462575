import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiHome, FiFileText, FiUsers, FiBarChart2, 
  FiCreditCard, FiSettings, FiHelpCircle, FiChevronLeft, FiChevronRight
} from 'react-icons/fi';

interface SidebarItemProps {
  icon: React.ReactNode;
  text: string;
  active?: boolean;
  collapsed: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, text, active = false, collapsed }) => {
  return (
    <motion.li
      whileHover={{ scale: 1.03, x: 3 }}
      whileTap={{ scale: 0.98 }}
      className={`
        flex items-center py-3 px-4 rounded-lg cursor-pointer mb-1
        ${active ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-blue-50'}
        ${collapsed ? 'justify-center' : ''}
        transition-all duration-200
      `}
    >
      <span className={`text-xl ${active ? 'text-blue-700' : ''}`}>
        {icon}
      </span>
      {!collapsed && (
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="ml-3 font-medium"
        >
          {text}
        </motion.span>
      )}
    </motion.li>
  );
};

const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  const sidebarVariants = {
    expanded: { width: '240px' },
    collapsed: { width: '70px' }
  };

  return (
    <motion.div
      className="fixed top-0 left-0 h-full bg-white border-r border-gray-200 shadow-sm z-40 pt-16"
      variants={sidebarVariants}
      animate={collapsed ? 'collapsed' : 'expanded'}
      transition={{ duration: 0.3 }}
    >
      <div className={`py-5 flex flex-col h-full ${collapsed ? 'px-2' : 'px-3'}`}>
        <div className="flex-grow">
          <ul>
            <SidebarItem icon={<FiHome />} text="Tableau de bord" active={true} collapsed={collapsed} />
            <SidebarItem icon={<FiFileText />} text="Documents" collapsed={collapsed} />
            <SidebarItem icon={<FiUsers />} text="Utilisateurs" collapsed={collapsed} />
            <SidebarItem icon={<FiBarChart2 />} text="Statistiques" collapsed={collapsed} />
            <SidebarItem icon={<FiCreditCard />} text="Abonnements" collapsed={collapsed} />
          </ul>
          
          <div className={`my-6 border-t border-gray-200 ${collapsed ? 'mx-1' : 'mx-2'}`}></div>
          
          <ul>
            <SidebarItem icon={<FiSettings />} text="Paramètres" collapsed={collapsed} />
            <SidebarItem icon={<FiHelpCircle />} text="Aide & Support" collapsed={collapsed} />
          </ul>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setCollapsed(!collapsed)}
          className={`
            flex items-center justify-center w-8 h-8 rounded-full bg-blue-50 text-blue-700
            hover:bg-blue-100 mx-auto mt-4 transition-colors
          `}
        >
          {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
