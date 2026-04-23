import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div className="flex bg-[#121212] min-h-screen text-gray-200 font-sans">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col">
        {/* Header placeholder if needed */}
        <header className="h-16 border-b border-gray-800 bg-[#1a1a1f] flex items-center px-8 justify-between z-10 sticky top-0">
          <div className="flex items-center text-sm text-gray-400 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 mr-3 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
            System Online &nbsp;·&nbsp; Workers Active
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-white">Admin User</p>
              <p className="text-xs text-gray-500">Security Analyst</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-cyan-900 border border-cyan-500 flex items-center justify-center text-cyan-400 font-bold shadow-[0_0_10px_rgba(6,182,212,0.3)]">
              AD
            </div>
          </div>
        </header>
        
        <main className="p-8 flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
