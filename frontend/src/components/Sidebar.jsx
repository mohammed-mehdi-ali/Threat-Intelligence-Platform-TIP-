import React from 'react';
import { NavLink } from 'react-router-dom';
import { ShieldAlert, Activity, Shield, Settings, Server, GitBranch } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-[#1e1e24] border-r border-gray-800 flex flex-col fixed left-0 top-0">
      <div className="h-16 flex items-center px-6 border-b border-gray-800">
        <Shield className="w-8 h-8 text-cyan-400 mr-3" />
        <h1 className="text-xl font-bold text-white tracking-wider">THREAT<span className="text-cyan-400">INTEL</span></h1>
      </div>
      
      <nav className="flex-1 py-6 flex flex-col gap-2 px-4">
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => 
            `flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-cyan-900/30 text-cyan-400 border border-cyan-800/50' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`
          }
        >
          <Activity className="w-5 h-5 mr-3" />
          Dashboard
        </NavLink>
        
        <NavLink 
          to="/indicators" 
          className={({ isActive }) => 
            `flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-cyan-900/30 text-cyan-400 border border-cyan-800/50' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`
          }
        >
          <Server className="w-5 h-5 mr-3" />
          Indicators
        </NavLink>

        <NavLink 
          to="/alerts" 
          className={({ isActive }) => 
            `flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-red-900/30 text-red-400 border border-red-800/50' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`
          }
        >
          <ShieldAlert className="w-5 h-5 mr-3" />
          Alerts
        </NavLink>

        <NavLink 
          to="/graph" 
          className={({ isActive }) => 
            `flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-purple-900/30 text-purple-400 border border-purple-800/50' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`
          }
        >
          <GitBranch className="w-5 h-5 mr-3" />
          Graph
        </NavLink>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <button className="flex items-center text-gray-400 hover:text-white w-full px-4 py-2 transition-colors">
          <Settings className="w-5 h-5 mr-3" />
          Settings
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
