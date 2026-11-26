import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '@radix-ui/react-tabs';

type NavTabsProps = {
  activeTab: 'board' | 'heatmap' | 'contractors';
  setActiveTab: (tab: 'board' | 'heatmap' | 'contractors') => void;
};

const NavTabs: React.FC<NavTabsProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="bg-dark-card px-4 py-2 shadow-inner">
      <ul className="flex space-x-6 text-sm font-medium">
        <li>
          <button
            className={`pb-2 border-b-2 ${activeTab === 'board' ? 'border-emerald-500 text-white' : 'border-transparent text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('board')}
          >
            Pothole Master Board ({/* count placeholder */})
          </button>
        </li>
        <li>
          <button
            className={`pb-2 border-b-2 ${activeTab === 'heatmap' ? 'border-emerald-500 text-white' : 'border-transparent text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('heatmap')}
          >
            GIS Repair Heatmap
          </button>
        </li>
        <li>
          <button
            className={`pb-2 border-b-2 ${activeTab === 'contractors' ? 'border-emerald-500 text-white' : 'border-transparent text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('contractors')}
          >
            Contractors &amp; Crews ({/* count placeholder */})
          </button>
        </li>
      </ul>
    </div>
  );
};

export default NavTabs;
