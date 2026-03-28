import { useState } from 'react';
import ActivityCard from '../components/ActivityCard';
import { activities, weeklyStats, monthlyProgress, currentUser } from '../data/mockData';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { TrendingUp, Flame, Zap, Mountain } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 8,
        padding: '8px 12px',
        fontSize: 13,
      }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, fontWeight: 700 }}>
            {p.value} {p.name === 'distance' ? 'km' : 'kcal'}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard({ onLogActivity }) {
  const totalKm = weeklyStats.reduce((a, b) => a + b.distance, 0).toFixed(1);
  const totalCals = weeklyStats.reduce((a, b) => a + b.calories, 0);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1 className="page-title">Welcome back, {currentUser.name.split(' ')[0]}! 👋</h1>
        <p className="page-subtitle">Here's your weekly overview</p>
      </div>

      {/* Stat Cards */}
      <div className="stat-grid">
        <div className="stat-card" style={{ '--accent-color': '#FC4C02', '--icon-bg': 'rgba(252,76,2,0.12)' }}>
          <div className="stat-icon">
            <Zap size={20} color="#FC4C02" />
          </div>
          <div className="stat-value">{totalKm}</div>
          <div className="stat-label">km this week</div>
          <div className="stat-change up">
            <TrendingUp size={12} /> +8% vs last week
          </div>
        </div>
        <div className="stat-card" style={{ '--accent-color': '#00C4FF', '--icon-bg': 'rgba(0,196,255,0.12)' }}>
          <div className="stat-icon">
            <Flame size={20} color="#00C4FF" />
          </div>
          <div className="stat-value">{totalCals.toLocaleString()}</div>
          <div className="stat-label">calories burned</div>
          <div className="stat-change up">
            <TrendingUp size={12} /> +12% vs last week
          </div>
        </div>
        <div className="stat-card" style={{ '--accent-color': '#00D68F', '--icon-bg': 'rgba(0,214,143,0.12)' }}>
          <div className="stat-icon">
            <Mountain size={20} color="#00D68F" />
          </div>
          <div className="stat-value">1,204</div>
          <div className="stat-label">elevation gain (m)</div>
          <div className="stat-change up">
            <TrendingUp size={12} /> +3% vs last week
          </div>
        </div>
        <div className="stat-card" style={{ '--accent-color': '#B06FFB', '--icon-bg': 'rgba(176,111,251,0.12)' }}>
          <div className="stat-icon">
            <TrendingUp size={20} color="#B06FFB" />
          </div>
          <div className="stat-value">5</div>
          <div className="stat-label">activities this week</div>
          <div className="stat-change up">
            <TrendingUp size={12} /> +1 vs last week
          </div>
        </div>
      </div>

      <div className="two-col">
        {/* Activity Feed */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700 }}>Activity Feed</h2>
            <button className="btn-secondary" style={{ padding: '6px 14px', fontSize: 13 }} onClick={onLogActivity}>
              + Log Activity
            </button>
          </div>
          {activities.slice(0, 3).map(act => (
            <ActivityCard key={act.id} activity={act} />
          ))}
        </div>

        {/* Right Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Weekly Distance Chart */}
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">Weekly Distance</div>
                <div className="card-subtitle">km per day</div>
              </div>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyStats} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: '#5a5a6a', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#5a5a6a', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="distance" name="distance" fill="#FC4C02" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Monthly Progress */}
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">Monthly Progress</div>
                <div className="card-subtitle">last 6 months</div>
              </div>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyProgress} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <defs>
                    <linearGradient id="distGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FC4C02" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#FC4C02" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: '#5a5a6a', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#5a5a6a', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="distance"
                    name="distance"
                    stroke="#FC4C02"
                    strokeWidth={2}
                    fill="url(#distGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Your Goals */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Weekly Goals</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { label: 'Distance', value: 45.2, max: 60, unit: 'km', color: '#FC4C02' },
                { label: 'Runs', value: 4, max: 5, unit: 'activities', color: '#00C4FF' },
                { label: 'Elevation', value: 1204, max: 2000, unit: 'm', color: '#00D68F' },
              ].map(g => (
                <div key={g.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{g.label}</span>
                    <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                      {g.value} / {g.max} {g.unit}
                    </span>
                  </div>
                  <div style={{ height: 6, background: 'var(--bg-input)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${Math.min(g.value / g.max * 100, 100)}%`,
                      background: g.color,
                      borderRadius: 3,
                      transition: 'width 0.8s ease',
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
