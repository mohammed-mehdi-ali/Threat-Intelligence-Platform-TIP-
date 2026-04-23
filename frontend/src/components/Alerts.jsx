import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShieldAlert, AlertTriangle, Info, AlertCircle } from 'lucide-react';

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/alerts')
      .then(res => setAlerts(res.data))
      .catch(err => console.error(err));
  }, []);

  const getAlertIcon = (severity) => {
    switch(severity?.toUpperCase()) {
      case 'CRITICAL': return <ShieldAlert className="w-6 h-6 text-red-500" />;
      case 'HIGH': return <AlertTriangle className="w-6 h-6 text-orange-500" />;
      case 'MEDIUM': return <AlertCircle className="w-6 h-6 text-yellow-500" />;
      default: return <Info className="w-6 h-6 text-cyan-500" />;
    }
  };

  const getAlertBg = (severity) => {
    switch(severity?.toUpperCase()) {
      case 'CRITICAL': return 'bg-red-500/10 border-red-500/20';
      case 'HIGH': return 'bg-orange-500/10 border-orange-500/20';
      case 'MEDIUM': return 'bg-yellow-500/10 border-yellow-500/20';
      default: return 'bg-cyan-500/10 border-cyan-500/20';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center">
            <ShieldAlert className="w-6 h-6 mr-3 text-red-400" />
            Active Alerts
          </h2>
          <p className="text-gray-400 mt-1 text-sm">Real-time threat notifications and system alerts.</p>
        </div>
      </div>

      <div className="space-y-4">
        {alerts.length === 0 ? (
          <div className="bg-[#1a1a1f] p-12 rounded-xl border border-gray-800 flex flex-col items-center justify-center text-gray-500 shadow-lg">
            <ShieldAlert className="w-16 h-16 mb-4 text-gray-700" />
            <p className="text-lg">No active alerts at this time.</p>
            <p className="text-sm mt-2">Your system is currently secure.</p>
          </div>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className={`p-5 rounded-xl border ${getAlertBg(alert.severity)} flex items-start shadow-lg backdrop-blur-sm transition-all hover:scale-[1.01]`}>
              <div className="mr-4 mt-1">
                {getAlertIcon(alert.severity)}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-white font-semibold text-lg">{alert.severity} Risk Detected</h3>
                  <span className="text-xs text-gray-400">{new Date(alert.createdAt).toLocaleString()}</span>
                </div>
                <p className="text-gray-300 mt-2">{alert.message}</p>
                <div className="mt-4 flex gap-3">
                  <button className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-white text-xs font-medium rounded transition-colors border border-gray-600">
                    Acknowledge
                  </button>
                  <button className="px-3 py-1.5 bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-400 text-xs font-medium rounded transition-colors border border-cyan-500/30">
                    Investigate
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Alerts;
