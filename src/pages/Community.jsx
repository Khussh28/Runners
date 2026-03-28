import { Users, Search, UserPlus } from 'lucide-react';

const athletes = [
  { name: 'Maria Santos', initials: 'MS', color: '#00C4FF', activities: 28, km: 312, following: true },
  { name: 'James Park', initials: 'JP', color: '#00D68F', activities: 19, km: 241, following: true },
  { name: 'Sara Chen', initials: 'SC', color: '#B06FFB', activities: 22, km: 218, following: false },
  { name: 'Tom Rivera', initials: 'TR', color: '#FFD700', activities: 17, km: 195, following: false },
  { name: 'Nia Williams', initials: 'NW', color: '#FF6B9D', activities: 15, km: 178, following: true },
  { name: 'Chris Lee', initials: 'CL', color: '#FF8C42', activities: 14, km: 162, following: false },
];

const challenges = [
  { name: 'April 100km Challenge', type: 'run', participants: 1247, daysLeft: 15, emoji: '🏃', progress: 62 },
  { name: 'Climb Everest Month', type: 'hike', participants: 534, daysLeft: 22, emoji: '🏔️', progress: 38 },
  { name: 'Cycle Century Club', type: 'cycle', participants: 892, daysLeft: 8, emoji: '🚴', progress: 81 },
];

export default function Community() {
  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1 className="page-title">👥 Community</h1>
        <p className="page-subtitle">Connect with fellow athletes and join challenges</p>
      </div>

      <div className="two-col">
        <div>
          {/* Athletes */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-header">
              <div className="card-title">Athletes You May Know</div>
            </div>
            <div style={{ position: 'relative', marginBottom: 20 }}>
              <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                className="form-input"
                placeholder="Search athletes..."
                style={{ paddingLeft: 36 }}
              />
            </div>
            {athletes.map(athlete => (
              <div key={athlete.name} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '12px 0', borderBottom: '1px solid var(--border)',
              }}>
                <div style={{
                  width: 46, height: 46, borderRadius: '50%',
                  background: athlete.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: 15, color: 'white', flexShrink: 0,
                }}>
                  {athlete.initials}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{athlete.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {athlete.activities} activities · {athlete.km} km this month
                  </div>
                </div>
                <button
                  className={athlete.following ? 'btn-secondary' : 'btn-primary'}
                  style={{ padding: '6px 16px', fontSize: 12 }}
                >
                  {athlete.following ? 'Following' : (
                    <><UserPlus size={13} /> Follow</>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Challenges */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Active Challenges</div>
              <button className="btn-secondary" style={{ padding: '5px 12px', fontSize: 12 }}>
                See All
              </button>
            </div>
            {challenges.map(c => (
              <div key={c.name} style={{
                background: 'var(--bg-input)', borderRadius: 12,
                padding: 16, marginBottom: 12,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <span style={{ fontSize: 28 }}>{c.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                      <Users size={10} style={{ display: 'inline', marginRight: 3 }} />
                      {c.participants.toLocaleString()} joined · {c.daysLeft} days left
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    flex: 1, height: 6, background: 'var(--bg-secondary)',
                    borderRadius: 3, overflow: 'hidden',
                  }}>
                    <div style={{
                      height: '100%',
                      width: `${c.progress}%`,
                      background: c.type === 'run' ? '#FC4C02' : c.type === 'cycle' ? '#00C4FF' : '#00D68F',
                      borderRadius: 3,
                    }} />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>
                    {c.progress}%
                  </span>
                </div>
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 12, padding: '8px 0' }}>
                  Join Challenge
                </button>
              </div>
            ))}
          </div>

          {/* Feed highlights */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">🔥 Week Highlights</div>
            </div>
            {[
              { user: 'Maria Santos', text: 'ran her longest distance ever: 21.1 km!', color: '#00C4FF', initials: 'MS' },
              { user: 'James Park', text: 'conquered Mt. Tam Summit for the 5th time 🏔️', color: '#00D68F', initials: 'JP' },
              { user: 'Tom Rivera', text: 'completed 30-day running streak 🔥', color: '#FFD700', initials: 'TR' },
            ].map(h => (
              <div key={h.user} style={{
                display: 'flex', gap: 12, padding: '12px 0',
                borderBottom: '1px solid var(--border)',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: h.color, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontWeight: 700, fontSize: 13, color: 'white',
                  flexShrink: 0,
                }}>
                  {h.initials}
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>{h.user}</strong> {h.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
