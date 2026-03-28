import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import LogActivityModal from './components/LogActivityModal';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Activities from './pages/Activities';
import Routes_ from './pages/Routes';
import Leaderboard from './pages/Leaderboard';
import Community from './pages/Community';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import './index.css';

function AppLayout() {
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (data) => {
    console.log('Activity logged:', data);
  };

  return (
    <div className="app-layout">
      <Sidebar onLogActivity={() => setShowModal(true)} />
      <div className="main-content">
        <Topbar onLogActivity={() => setShowModal(true)} />
        <Routes>
          <Route path="/dashboard" element={<Dashboard onLogActivity={() => setShowModal(true)} />} />
          <Route path="/activities" element={<Activities onLogActivity={() => setShowModal(true)} />} />
          <Route path="/routes" element={<Routes_ />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/community" element={<Community />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
      {showModal && (
        <LogActivityModal
          onClose={() => setShowModal(false)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/*" element={<AppLayout />} />
      </Routes>
    </BrowserRouter>
  );
}
