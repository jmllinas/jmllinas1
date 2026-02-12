import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import MobileInterface from './pages/MobileInterface';
import Login from './pages/Login';

const App = () => {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/mobile" element={<MobileInterface />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;