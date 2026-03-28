import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Activity, Map, Users, User,
  Trophy, Settings, Plus, Zap, LogOut, Bell
} from 'lucide-react';
import { currentUser } from '../data/mockData';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Activity, label: 'Activities', path: '/activities' },
  { icon: Map, label: 'Routes', path: '/routes' },
  { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
  { icon: Users, label: 'Community', path: '/community' },
];

const bottomItems = [
  { icon: User, label: 'Profile', path: '/profile' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar({ onLogActivity }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">🏃</div>
        <span>
          Run<span className="accent">ners</span>
        </span>
      </div>

      <nav className="sidebar-nav">
        <span className="nav-label">Menu</span>
        {navItems.map(({ icon: Icon, label, path }) => (
          <button
            key={path}
            className={`nav-item ${location.pathname === path ? 'active' : ''}`}
            onClick={() => navigate(path)}
          >
            <Icon className="nav-icon" />
            {label}
          </button>
        ))}

        <span className="nav-label" style={{ marginTop: 16 }}>Account</span>
        {bottomItems.map(({ icon: Icon, label, path }) => (
          <button
            key={path}
            className={`nav-item ${location.pathname === path ? 'active' : ''}`}
            onClick={() => navigate(path)}
          >
            <Icon className="nav-icon" />
            {label}
          </button>
        ))}

        <button
          className="nav-item"
          onClick={() => navigate('/')}
          style={{ marginTop: 4 }}
        >
          <LogOut className="nav-icon" />
          Sign Out
        </button>
      </nav>

      <div className="sidebar-bottom">
        <button
          className="nav-item"
          onClick={() => navigate('/profile')}
        >
          <div
            className="user-avatar-sm"
            style={{ background: '#FC4C02' }}
          >
            {currentUser.initials}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
              {currentUser.name}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>
              {currentUser.location}
            </div>
          </div>
        </button>
      </div>
    </aside>
  );
}
