import { useState } from 'react';
import { leaderboard } from '../data/mockData';
import { Trophy, Medal, TrendingUp, Users } from 'lucide-react';

export default function Leaderboard() {
  const [period, setPeriod] = useState('month');
  const [category, setCategory] = useState('distance');

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1 className="page-title">🏆 Leaderboard</h1>
        <p className="page-subtitle">See how you stack up against your followers</p>
      </div>

      {/* Period/Category Tabs */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap' }}>
        <div className="tabs" style={{ marginBottom: 0 }}>
          {['week', 'month', 'year'].map(p => (
            <button
              key={p}
              className={`tab ${period === p ? 'active' : ''}`}
              onClick={() => setPeriod(p)}
              id={`period-${p}`}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
        <div className="tabs" style={{ marginBottom: 0 }}>
          {[
            { id: 'distance', label: 'Distance' },
            { id: 'activities', label: 'Activities' },
            { id: 'elevation', label: 'Elevation' },
          ].map(({ id, label }) => (
            <button
              key={id}
              className={`tab ${category === id ? 'active' : ''}`}
              onClick={() => setCategory(id)}
              id={`cat-${id}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="two-col">
        {/* Podium */}
        <div>
          {/* Top 3 Podium */}
          <div
            className="card"
            style={{ marginBottom: 20, background: 'linear-gradient(135deg, rgba(252,76,2,0.05), transparent)' }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 16, padding: '20px 0 8px' }}>
              {/* 2nd place */}
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: 60, height: 60, borderRadius: '50%',
                  background: leaderboard[1].user.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, fontWeight: 800, color: 'white',
                  margin: '0 auto 8px', border: '3px solid #C0C0C0',
                }}>
                  {leaderboard[1].user.initials}
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{leaderboard[1].user.name.split(' ')[0]}</div>
                <div style={{ fontSize: 13, color: '#C0C0C0', fontWeight: 700 }}>{leaderboard[1].distance} km</div>
                <div style={{
                  height: 80, background: 'rgba(192,192,192,0.15)',
                  borderRadius: '8px 8px 0 0', marginTop: 8, width: 80,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22, border: '1px solid rgba(192,192,192,0.2)',
                }}>🥈</div>
              </div>

              {/* 1st place */}
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: leaderboard[0].user.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 24, fontWeight: 800, color: 'white',
                  margin: '0 auto 8px', border: '3px solid #FFD700',
                  boxShadow: '0 0 20px rgba(255, 215, 0, 0.4)',
                }}>
                  {leaderboard[0].user.initials}
                </div>
                <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 4 }}>{leaderboard[0].user.name.split(' ')[0]}</div>
                <div style={{ fontSize: 14, color: '#FFD700', fontWeight: 700 }}>{leaderboard[0].distance} km</div>
                <div style={{
                  height: 110, background: 'rgba(255,215,0,0.1)',
                  borderRadius: '8px 8px 0 0', marginTop: 8, width: 90,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 28, border: '1px solid rgba(255,215,0,0.3)',
                  boxShadow: '0 0 20px rgba(255,215,0,0.1)',
                }}>👑</div>
              </div>

              {/* 3rd place */}
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: 60, height: 60, borderRadius: '50%',
                  background: leaderboard[2].user.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, fontWeight: 800, color: 'white',
                  margin: '0 auto 8px', border: '3px solid #CD7F32',
                }}>
                  {leaderboard[2].user.initials}
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{leaderboard[2].user.name.split(' ')[0]}</div>
                <div style={{ fontSize: 13, color: '#CD7F32', fontWeight: 700 }}>{leaderboard[2].distance} km</div>
                <div style={{
                  height: 60, background: 'rgba(205,127,50,0.15)',
                  borderRadius: '8px 8px 0 0', marginTop: 8, width: 80,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22, border: '1px solid rgba(205,127,50,0.2)',
                }}>🥉</div>
              </div>
            </div>
          </div>

          {/* Full List */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Full Rankings</div>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>This {period}</span>
            </div>
            {leaderboard.map((item, i) => (
              <div key={item.rank} className="leaderboard-item" id={`leaderboard-rank-${item.rank}`}>
                <div className={`leaderboard-rank ${i < 3 ? `rank-${i + 1}` : 'rank-other'}`}>
                  {item.rank}
                </div>
                <div className="leaderboard-user">
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: item.user.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 700, color: 'white',
                  }}>
                    {item.user.initials}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{item.user.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{item.activities} activities</div>
                  </div>
                </div>
                <div>
                  <div className="leaderboard-value">{item.distance}</div>
                  <div className="leaderboard-unit">km</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Your ranking card */}
          <div className="card" style={{ borderColor: 'rgba(252,76,2,0.3)', background: 'rgba(252,76,2,0.04)' }}>
            <div style={{ textAlign: 'center', padding: '8px 0' }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, fontWeight: 600, letterSpacing: 1 }}>
                YOUR RANKING
              </div>
              <div style={{ fontSize: 52, fontWeight: 900, color: 'var(--orange)', letterSpacing: -2 }}>
                #2
              </div>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
                out of {leaderboard.length} athletes
              </div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'rgba(0,214,143,0.1)', color: '#00D68F',
                borderRadius: 20, padding: '6px 14px', fontSize: 13,
                fontWeight: 600, marginTop: 16,
              }}>
                <TrendingUp size={14} /> +1 from last week
              </div>
            </div>
          </div>

          {/* Activity breakdown */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Activity Breakdown</div>
            </div>
            {[
              { label: 'Running', count: 3, km: 28.4, icon: '🏃', color: 'var(--run-color)' },
              { label: 'Cycling', count: 1, km: 89.2, icon: '🚴', color: 'var(--cycle-color)' },
              { label: 'Hiking', count: 1, km: 14.7, icon: '🥾', color: 'var(--hike-color)' },
            ].map(item => (
              <div key={item.label} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 0', borderBottom: '1px solid var(--border)',
              }}>
                <span style={{ fontSize: 20 }}>{item.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{item.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{item.count} activities</div>
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: item.color }}>
                  {item.km} km
                </div>
              </div>
            ))}
          </div>

          {/* Clubs */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">My Clubs</div>
            </div>
            {[
              { name: 'SF Morning Runners', members: 142, icon: '🏃' },
              { name: 'Bay Area Cyclists', members: 89, icon: '🚴' },
              { name: 'Trail Blazers SF', members: 67, icon: '🥾' },
            ].map(club => (
              <div key={club.name} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 0', borderBottom: '1px solid var(--border)',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: 'var(--bg-input)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18,
                }}>
                  {club.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{club.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    <Users size={10} style={{ display: 'inline', marginRight: 4 }} />
                    {club.members} members
                  </div>
                </div>
              </div>
            ))}
            <button className="btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: 12 }}>
              Find Clubs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
