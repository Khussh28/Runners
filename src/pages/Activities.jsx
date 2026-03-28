import { useState } from 'react';
import ActivityCard from '../components/ActivityCard';
import { activities } from '../data/mockData';
import { Filter, SortDesc } from 'lucide-react';

export default function Activities({ onLogActivity }) {
  const [activeTab, setActiveTab] = useState('all');
  const [allActivities, setAllActivities] = useState(activities);

  const filtered = activeTab === 'all'
    ? allActivities
    : allActivities.filter(a => a.type === activeTab);

  const typeCount = (type) => allActivities.filter(a => a.type === type).length;

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 className="page-title">My Activities</h1>
            <p className="page-subtitle">{allActivities.length} total activities logged</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn-secondary">
              <Filter size={14} /> Filter
            </button>
            <button className="btn-secondary">
              <SortDesc size={14} /> Sort
            </button>
            <button className="btn-primary" onClick={onLogActivity}>
              + Log Activity
            </button>
          </div>
        </div>
      </div>

      {/* Summary row */}
      <div className="three-col" style={{ marginBottom: 28 }}>
        {[
          { type: 'run', icon: '🏃', label: 'Runs', color: 'var(--run-color)' },
          { type: 'cycle', icon: '🚴', label: 'Rides', color: 'var(--cycle-color)' },
          { type: 'hike', icon: '🥾', label: 'Hikes', color: 'var(--hike-color)' },
        ].map(({ type, icon, label, color }) => (
          <div
            key={type}
            className="card"
            style={{ cursor: 'pointer', borderColor: activeTab === type ? color : undefined }}
            onClick={() => setActiveTab(activeTab === type ? 'all' : type)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 28 }}>{icon}</span>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color }}>{typeCount(type)}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="tabs">
        {[
          { id: 'all', label: 'All' },
          { id: 'run', label: '🏃 Runs' },
          { id: 'cycle', label: '🚴 Rides' },
          { id: 'hike', label: '🥾 Hikes' },
        ].map(({ id, label }) => (
          <button
            key={id}
            className={`tab ${activeTab === id ? 'active' : ''}`}
            onClick={() => setActiveTab(id)}
            id={`tab-${id}`}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🎯</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>No activities yet</div>
          <div style={{ fontSize: 14, marginTop: 8 }}>Log your first activity to get started!</div>
          <button className="btn-primary" style={{ marginTop: 24 }} onClick={onLogActivity}>
            + Log Activity
          </button>
        </div>
      ) : (
        filtered.map(act => (
          <ActivityCard key={act.id} activity={act} />
        ))
      )}
    </div>
  );
}
