import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, Server, Shield } from 'lucide-react';

const Indicators = () => {
  const [indicators, setIndicators] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8080/api/indicators')
      .then(res => setIndicators(res.data))
      .catch(err => console.error(err));
  }, []);

  const filtered = indicators.filter(i => 
    i.value.toLowerCase().includes(searchTerm.toLowerCase()) || 
    i.source.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRiskColor = (score) => {
    if (score > 80) return 'text-red-400 bg-red-400/10 border-red-400/20';
    if (score > 40) return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
    return 'text-green-400 bg-green-400/10 border-green-400/20';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Server className="w-6 h-6 mr-3 text-cyan-400" />
            Indicators of Compromise (IoC)
          </h2>
          <p className="text-gray-400 mt-1 text-sm">Manage and analyze threat indicators collected from active feeds.</p>
        </div>
      </div>

      <div className="bg-[#1a1a1f] p-6 rounded-xl border border-gray-800 shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between mb-6 gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-5 h-5 absolute left-3 top-2.5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search by IP, URL, Hash, or Source..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 text-white pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder-gray-600"
            />
          </div>
          <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white rounded-lg transition-colors flex items-center font-medium">
            <Filter className="w-4 h-4 mr-2" /> Filter
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-800">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-900 border-b border-gray-800 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                <th className="p-4">Type</th>
                <th className="p-4">Value</th>
                <th className="p-4">Source</th>
                <th className="p-4">Risk Score</th>
                <th className="p-4">Last Seen</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filtered.map((item, index) => (
                <tr key={item.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors group">
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-gray-800 text-gray-300 border border-gray-700">
                      {item.type}
                    </span>
                  </td>
                  <td className="p-4 font-mono text-gray-300 group-hover:text-cyan-400 transition-colors">{item.value}</td>
                  <td className="p-4 text-gray-400">{item.source}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${getRiskColor(item.riskScore)}`}>
                      {item.riskScore}
                    </span>
                  </td>
                  <td className="p-4 text-gray-500">{new Date(item.lastSeen).toLocaleString()}</td>
                  <td className="p-4">
                    <button className="text-cyan-500 hover:text-cyan-400 transition-colors font-medium">
                      Investigate
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">
                    <Shield className="w-12 h-12 mx-auto mb-3 text-gray-700" />
                    No indicators found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Indicators;
