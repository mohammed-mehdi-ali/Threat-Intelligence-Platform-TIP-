import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Indicators from './components/Indicators';
import Alerts from './components/Alerts';
import GraphView from './components/GraphView';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/indicators" element={<Indicators />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/graph" element={<GraphView />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
