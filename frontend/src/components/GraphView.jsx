import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Handle,
  Position,
  useNodesState,
  useEdgesState,
  MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import axios from 'axios';
import { GitBranch, Filter } from 'lucide-react';

// Custom node component for threat indicators
const ThreatNode = ({ data }) => {
  const typeConfig = {
    IP: { bg: 'bg-blue-900/80', border: 'border-blue-500', text: 'text-blue-300', glow: 'shadow-[0_0_15px_rgba(59,130,246,0.5)]', icon: '🌐', handleColor: '#3b82f6' },
    DOMAIN: { bg: 'bg-yellow-900/80', border: 'border-yellow-500', text: 'text-yellow-300', glow: 'shadow-[0_0_15px_rgba(234,179,8,0.5)]', icon: '🏢', handleColor: '#eab308' },
    URL: { bg: 'bg-green-900/80', border: 'border-green-500', text: 'text-green-300', glow: 'shadow-[0_0_15px_rgba(34,197,94,0.5)]', icon: '🔗', handleColor: '#22c55e' },
    HASH: { bg: 'bg-purple-900/80', border: 'border-purple-500', text: 'text-purple-300', glow: 'shadow-[0_0_15px_rgba(168,85,247,0.5)]', icon: '🔑', handleColor: '#a855f7' },
  };

  const config = typeConfig[data.type] || typeConfig.IP;
  const riskScore = data.riskScore || 0;
  const isHighRisk = riskScore > 60;

  return (
    <div className={`px-4 py-3 rounded-xl border-2 ${config.bg} ${config.border} ${config.glow} backdrop-blur-sm min-w-[180px] transition-all hover:scale-105 ${isHighRisk ? 'animate-pulse' : ''}`}>
      <Handle type="target" position={Position.Top} style={{ background: config.handleColor, width: 8, height: 8, border: 'none' }} />
      <Handle type="target" position={Position.Left} id="left-target" style={{ background: config.handleColor, width: 8, height: 8, border: 'none' }} />
      <div className="flex items-center gap-2 mb-1">
        <span className="text-lg">{config.icon}</span>
        <span className={`text-[10px] font-bold uppercase tracking-widest ${config.text}`}>{data.type}</span>
        {riskScore > 0 && (
          <span className={`ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded ${riskScore > 80 ? 'bg-red-500/30 text-red-300' : riskScore > 40 ? 'bg-yellow-500/30 text-yellow-300' : 'bg-green-500/30 text-green-300'}`}>
            {riskScore}
          </span>
        )}
      </div>
      <p className="text-white text-xs font-mono truncate max-w-[200px]" title={data.label}>
        {data.label}
      </p>
      <Handle type="source" position={Position.Bottom} style={{ background: config.handleColor, width: 8, height: 8, border: 'none' }} />
      <Handle type="source" position={Position.Right} id="right-source" style={{ background: config.handleColor, width: 8, height: 8, border: 'none' }} />
    </div>
  );
};

const nodeTypes = { threat: ThreatNode };

const GraphView = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('ALL');

  useEffect(() => {
    axios.get('http://localhost:8080/api/graph')
      .then(res => {
        const { nodes: rawNodes, edges: rawEdges } = res.data;

        // Layout nodes in a force-directed-like pattern
        const angleStep = (2 * Math.PI) / Math.max(rawNodes.length, 1);
        const radius = 250;

        const flowNodes = rawNodes.map((n, i) => ({
          id: n.id,
          type: 'threat',
          data: { label: n.label, type: n.type, riskScore: n.riskScore },
          position: {
            x: 400 + radius * Math.cos(angleStep * i) + (Math.random() * 60 - 30),
            y: 300 + radius * Math.sin(angleStep * i) + (Math.random() * 60 - 30),
          },
        }));

        const edgeColors = {
          RESOLVES_TO: '#3b82f6',
          HOSTS: '#22c55e',
          DELIVERS: '#ef4444',
          LINKED_TO: '#a855f7',
        };

        const flowEdges = rawEdges.map((e, i) => ({
          id: `edge-${i}`,
          source: e.source,
          target: e.target,
          label: e.type,
          type: 'smoothstep',
          animated: true,
          style: { stroke: edgeColors[e.type] || '#06b6d4', strokeWidth: 2 },
          labelStyle: { fill: '#9ca3af', fontSize: 10, fontWeight: 600 },
          labelBgStyle: { fill: '#1a1a1f', fillOpacity: 0.9 },
          labelBgPadding: [6, 4],
          labelBgBorderRadius: 4,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: edgeColors[e.type] || '#06b6d4',
            width: 20,
            height: 20,
          },
        }));

        setNodes(flowNodes);
        setEdges(flowEdges);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch graph data:', err);
        setLoading(false);
      });
  }, []);

  const filteredNodes = useMemo(() => {
    if (filterType === 'ALL') return nodes;
    return nodes.filter(n => n.data.type === filterType);
  }, [nodes, filterType]);

  const filteredNodeIds = useMemo(() => new Set(filteredNodes.map(n => n.id)), [filteredNodes]);

  const filteredEdges = useMemo(() => {
    if (filterType === 'ALL') return edges;
    return edges.filter(e => filteredNodeIds.has(e.source) && filteredNodeIds.has(e.target));
  }, [edges, filterType, filteredNodeIds]);

  const typeCounts = useMemo(() => {
    const counts = { IP: 0, DOMAIN: 0, URL: 0, HASH: 0 };
    nodes.forEach(n => { if (counts[n.data.type] !== undefined) counts[n.data.type]++; });
    return counts;
  }, [nodes]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center">
            <GitBranch className="w-6 h-6 mr-3 text-cyan-400" />
            Threat Relationship Graph
          </h2>
          <p className="text-gray-400 mt-1 text-sm">Visualize connections between indicators of compromise.</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Legend */}
          <div className="hidden lg:flex items-center gap-4 text-xs mr-4">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-blue-500"></span><span className="text-gray-400">IP</span></span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-yellow-500"></span><span className="text-gray-400">Domain</span></span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-green-500"></span><span className="text-gray-400">URL</span></span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-purple-500"></span><span className="text-gray-400">Hash</span></span>
          </div>
          {/* Filter */}
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-gray-900 border border-gray-700 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Types</option>
            <option value="IP">IP Only</option>
            <option value="DOMAIN">Domain Only</option>
            <option value="URL">URL Only</option>
            <option value="HASH">Hash Only</option>
          </select>
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-4 gap-4">
        {Object.entries(typeCounts).map(([type, count]) => {
          const colors = { IP: 'text-blue-400', DOMAIN: 'text-yellow-400', URL: 'text-green-400', HASH: 'text-purple-400' };
          return (
            <div key={type} className="bg-[#1a1a1f] p-3 rounded-lg border border-gray-800 flex items-center justify-between">
              <span className="text-gray-400 text-xs font-medium uppercase">{type}s</span>
              <span className={`text-lg font-bold ${colors[type]}`}>{count}</span>
            </div>
          );
        })}
      </div>

      {/* Graph */}
      <div className="bg-[#0d0d12] rounded-xl border border-gray-800 shadow-lg overflow-hidden" style={{ height: '600px' }}>
        {loading ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-400">Loading threat graph...</p>
            </div>
          </div>
        ) : filteredNodes.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <GitBranch className="w-16 h-16 text-gray-700 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No graph data available yet.</p>
              <p className="text-gray-600 text-sm mt-1">The worker will populate relationships shortly.</p>
            </div>
          </div>
        ) : (
          <ReactFlow
            nodes={filteredNodes}
            edges={filteredEdges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodeTypes={nodeTypes}
            fitView
            attributionPosition="bottom-left"
            proOptions={{ hideAttribution: true }}
          >
            <Background color="#1e293b" gap={20} size={1} variant="dots" />
            <Controls
              style={{ backgroundColor: '#1a1a1f', borderColor: '#374151', borderRadius: '8px' }}
            />
            <MiniMap
              nodeColor={(n) => {
                const colors = { IP: '#3b82f6', DOMAIN: '#eab308', URL: '#22c55e', HASH: '#a855f7' };
                return colors[n.data?.type] || '#06b6d4';
              }}
              style={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px' }}
              maskColor="rgba(0,0,0,0.7)"
            />
          </ReactFlow>
        )}
      </div>
    </div>
  );
};

export default GraphView;
