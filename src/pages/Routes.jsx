import { useState } from 'react';
import { segments } from '../data/mockData';
import { Navigation2, Clock, TrendingUp, Star, ChevronRight } from 'lucide-react';

const routeData = [
  {
    id: 1, name: 'Golden Gate Loop', type: 'run', distance: 12.4, elevation: 280,
    time: '1:02:30', rating: 4.8, difficulty: 'Moderate', color: 'var(--run-color)',
    mapPath: 'M30,160 C80,80 160,100 220,60 S320,80 400,100',
    tags: ['Scenic', 'Urban'],
  },
  {
    id: 2, name: 'Marin Headlands Epic', type: 'cycle', distance: 52.3, elevation: 1200,
    time: '2:45:00', rating: 4.9, difficulty: 'Hard', color: 'var(--cycle-color)',
    mapPath: 'M20,170 C60,120 120,60 200,90 S300,40 380,70 S400,120 400,80',
    tags: ['Epic', 'Hills'],
  },
  {
    id: 3, name: 'Mt. Tam Summit', type: 'hike', distance: 14.7, elevation: 876,
    time: '4:20:00', rating: 5.0, difficulty: 'Hard', color: 'var(--hike-color)',
    mapPath: 'M20,180 C70,140 130,100 190,70 S270,40 320,60 S380,80 400,60',
    tags: ['Summit', 'Views'],
  },
  {
    id: 4, name: 'Embarcadero Sprint', type: 'run', distance: 6.8, elevation: 15,
    time: '32:00', rating: 4.5, difficulty: 'Easy', color: 'var(--run-color)',
    mapPath: 'M20,140 C80,120 160,130 240,115 S320,125 400,110',
    tags: ['Flat', 'Waterfront'],
  },
];

function MiniMap({ path, color }) {
  return (
    <svg viewBox="0 0 420 200" style={{ width: '100%', height: '100%' }}>
      <rect fill="#151518" width="420" height="200" />
      {[60, 120, 180, 240, 300, 360].map(x => (
        <line key={x} x1={x} y1={0} x2={x} y2={200} stroke="rgba(255,255,255,0.04)" strokeWidth={1} />
      ))}
      {[50, 100, 150].map(y => (
        <line key={y} x1={0} y1={y} x2={420} y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth={1} />
      ))}
      <path d={path} fill="none" stroke={color} strokeOpacity={0.3} strokeWidth={8} strokeLinecap="round" />
      <path d={path} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />
      <circle cx={20} cy={160} r={5} fill="#00D68F" />
      <circle cx={400} cy={100} r={5} fill="#FF4757" />
    </svg>
  );
}

export default function Routes() {
  const [activeTab, setActiveTab] = useState('all');

  const filtered = activeTab === 'all' ? routeData : routeData.filter(r => r.type === activeTab);

  const diffColor = (d) => d === 'Easy' ? '#00D68F' : d === 'Moderate' ? '#FFD700' : '#FF4757';

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1 className="page-title">Routes & Segments</h1>
        <p className="page-subtitle">Discover and explore popular routes near you</p>
      </div>

      <div className="tabs">
        {[
          { id: 'all', label: 'All Routes' },
          { id: 'run', label: '🏃 Running' },
          { id: 'cycle', label: '🚴 Cycling' },
          { id: 'hike', label: '🥾 Hiking' },
        ].map(({ id, label }) => (
          <button
            key={id}
            className={`tab ${activeTab === id ? 'active' : ''}`}
            onClick={() => setActiveTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20, marginBottom: 32 }}>
        {filtered.map(route => (
          <div key={route.id} className="card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }}>
            <div style={{ height: 160, position: 'relative' }}>
              <MiniMap path={route.mapPath} color={route.color} />
              <div style={{
                position: 'absolute', top: 12, left: 12,
                display: 'flex', gap: 6,
              }}>
                {route.tags.map(tag => (
                  <span key={tag} style={{
                    background: 'rgba(0,0,0,0.7)', color: 'var(--text-secondary)',
                    padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                    backdropFilter: 'blur(8px)',
                  }}>{tag}</span>
                ))}
              </div>
              <div style={{
                position: 'absolute', top: 12, right: 12,
                background: 'rgba(0,0,0,0.7)', borderRadius: 20, padding: '3px 10px',
                fontSize: 11, fontWeight: 600, color: diffColor(route.difficulty),
                backdropFilter: 'blur(8px)',
              }}>
                {route.difficulty}
              </div>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <h3 style={{ fontSize: 15, fontWeight: 800 }}>{route.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: '#FFD700', fontWeight: 700 }}>
                  <Star size={13} fill="#FFD700" />
                  {route.rating}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 20 }}>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 800 }}>{route.distance} km</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Distance</div>
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 800 }}>{route.elevation}m</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Elevation</div>
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 800 }}>{route.time}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Est. Time</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Segments Table */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">My Segments</div>
          <button className="btn-secondary" style={{ padding: '6px 14px', fontSize: 13 }}>
            View All
          </button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Segment', 'Type', 'Distance', 'Elevation', 'My Best', 'CR', 'Rank'].map(h => (
                  <th key={h} style={{
                    textAlign: 'left', fontSize: 11, fontWeight: 700,
                    color: 'var(--text-muted)', padding: '8px 12px',
                    textTransform: 'uppercase', letterSpacing: '0.5px',
                    borderBottom: '1px solid var(--border)',
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {segments.map(seg => (
                <tr key={seg.id} style={{ cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-input)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '12px', fontSize: 13, fontWeight: 600 }}>{seg.name}</td>
                  <td style={{ padding: '12px' }}>
                    <span className={`badge badge-${seg.type}`}>{seg.type === 'run' ? 'Run' : seg.type === 'cycle' ? 'Cycle' : 'Hike'}</span>
                  </td>
                  <td style={{ padding: '12px', fontSize: 13 }}>{seg.distance} km</td>
                  <td style={{ padding: '12px', fontSize: 13 }}>{seg.elev}m</td>
                  <td style={{ padding: '12px', fontSize: 13, fontWeight: 700 }}>{seg.myBest}</td>
                  <td style={{ padding: '12px', fontSize: 13, color: 'var(--text-muted)' }}>{seg.cr}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      background: seg.rank <= 3 ? 'rgba(255,215,0,0.15)' : 'var(--bg-input)',
                      color: seg.rank <= 3 ? '#FFD700' : 'var(--text-secondary)',
                      borderRadius: 20, padding: '3px 10px', fontSize: 12, fontWeight: 700,
                    }}>
                      #{seg.rank}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
