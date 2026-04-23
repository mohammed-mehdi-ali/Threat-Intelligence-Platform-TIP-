import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Shield, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, highRisk: 0 });
  const [indicators, setIndicators] = useState([]);
  
  // Dummy data for charts until we aggregate backend stats properly
  const timelineData = [
    { time: '00:00', threats: 12 },
    { time: '04:00', threats: 19 },
    { time: '08:00', threats: 45 },
    { time: '12:00', threats: 82 },
    { time: '16:00', threats: 65 },
    { time: '20:00', threats: 35 },
    { time: '24:00', threats: 50 },
  ];

  const pieData = [
    { name: 'AbuseIPDB', value: 400 },
    { name: 'URLHaus', value: 300 },
    { name: 'OpenPhish', value: 100 },
  ];
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

  useEffect(() => {
    // Fetch real stats
    axios.get('http://localhost:8080/api/indicators')
      .then(res => {
        setIndicators(res.data);
        const highRisk = res.data.filter(i => i.riskScore > 50).length;
        setStats({ total: res.data.length, highRisk });
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Security Overview</h2>
        <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors text-sm font-semibold flex items-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
          <Activity className="w-4 h-4 mr-2" /> Live Feed Active
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stat Cards */}
        <div className="bg-[#1a1a1f] p-6 rounded-xl border border-gray-800 flex items-center shadow-lg relative overflow-hidden group hover:border-gray-700 transition-colors">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-cyan-500/20 transition-all"></div>
          <div className="p-4 bg-gray-900/80 rounded-lg mr-4 border border-gray-800 shadow-[0_0_10px_rgba(6,182,212,0.1)]">
            <Shield className="w-8 h-8 text-cyan-400" />
          </div>
          <div>
            <p className="text-sm text-gray-400 font-medium">Total Indicators</p>
            <p className="text-3xl font-bold text-white mt-1">{stats.total}</p>
          </div>
        </div>

        <div className="bg-[#1a1a1f] p-6 rounded-xl border border-gray-800 flex items-center shadow-lg relative overflow-hidden group hover:border-gray-700 transition-colors">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-red-500/20 transition-all"></div>
          <div className="p-4 bg-gray-900/80 rounded-lg mr-4 border border-gray-800 shadow-[0_0_10px_rgba(239,68,68,0.1)]">
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
          <div>
            <p className="text-sm text-gray-400 font-medium">High Risk Threats</p>
            <p className="text-3xl font-bold text-white mt-1">{stats.highRisk}</p>
          </div>
        </div>

        <div className="bg-[#1a1a1f] p-6 rounded-xl border border-gray-800 flex items-center shadow-lg relative overflow-hidden group hover:border-gray-700 transition-colors">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-green-500/20 transition-all"></div>
          <div className="p-4 bg-gray-900/80 rounded-lg mr-4 border border-gray-800 shadow-[0_0_10px_rgba(34,197,94,0.1)]">
            <ShieldCheck className="w-8 h-8 text-green-400" />
          </div>
          <div>
            <p className="text-sm text-gray-400 font-medium">Mitigated Incidents</p>
            <p className="text-3xl font-bold text-white mt-1">1,240</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="bg-[#1a1a1f] p-6 rounded-xl border border-gray-800 col-span-2 shadow-lg">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
            Threat Activity Timeline
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <defs>
                  <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="time" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}
                  itemStyle={{ color: '#06b6d4' }}
                />
                <Area type="monotone" dataKey="threats" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorThreats)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1a1a1f] p-6 rounded-xl border border-gray-800 shadow-lg">
          <h3 className="text-lg font-semibold text-white mb-4">Intelligence Sources</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-3 mt-4">
            {pieData.map((item, i) => (
              <div key={i} className="flex justify-between items-center text-sm px-2">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-3 shadow-md" style={{backgroundColor: COLORS[i]}}></div>
                  <span className="text-gray-300 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-white bg-gray-800 px-2 py-0.5 rounded-md">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
