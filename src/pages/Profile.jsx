import { currentUser, activities, achievements, monthlyProgress } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { MapPin, Calendar, Edit2, Share2 } from 'lucide-react';

export default function Profile() {
  const myActivities = activities.filter(a => a.user.id === 1);

  return (
    <div style={{ paddingBottom: 40 }}>
      {/* Hero */}
      <div className="profile-hero" style={{ borderRadius: 0 }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
        <div className="profile-info">
          <div className="profile-avatar-lg">
            {currentUser.initials}
          </div>
          <div className="profile-details">
            <h1 className="profile-name">{currentUser.name}</h1>
            <div className="profile-location">
              <MapPin size={12} style={{ display: 'inline', marginRight: 4 }} />
              {currentUser.location}
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
              <button className="btn-primary" style={{ padding: '7px 18px', fontSize: 13 }}>
                <Edit2 size={13} /> Edit Profile
              </button>
              <button className="btn-secondary" style={{ padding: '7px 14px', fontSize: 13 }}>
                <Share2 size={13} />
              </button>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 32, marginLeft: 'auto', paddingBottom: 8 }}>
            {[
              { value: currentUser.followers, label: 'Followers' },
              { value: currentUser.following, label: 'Following' },
              { value: currentUser.totalActivities, label: 'Activities' },
            ].map(({ value, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: -0.5 }}>{value}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="two-col" style={{ marginTop: 24 }}>
          <div>
            {/* Stats Overview */}
            <div className="card" style={{ marginBottom: 20 }}>
              <div className="card-header">
                <div className="card-title">Activity Stats</div>
                <div className="tabs" style={{ margin: 0 }}>
                  <button className="tab active" style={{ padding: '6px 14px', fontSize: 12 }}>Year</button>
                  <button className="tab" style={{ padding: '6px 14px', fontSize: 12 }}>All Time</button>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
                {[
                  { label: 'Total Distance', value: '1,842 km', icon: '📏' },
                  { label: 'Total Time', value: '148h 23m', icon: '⏱️' },
                  { label: 'Total Elevation', value: '28,400m', icon: '⛰️' },
                  { label: 'Avg Pace', value: '5:12/km', icon: '⚡' },
                  { label: 'Calories Burned', value: '124,820', icon: '🔥' },
                  { label: 'Longest Run', value: '42.2 km', icon: '🏁' },
                ].map(({ label, value, icon }) => (
                  <div key={label} style={{
                    background: 'var(--bg-input)', borderRadius: 10, padding: '14px',
                  }}>
                    <div style={{ fontSize: 20, marginBottom: 6 }}>{icon}</div>
                    <div style={{ fontSize: 16, fontWeight: 800 }}>{value}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{label}</div>
                  </div>
                ))}
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyProgress} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                    <defs>
                      <linearGradient id="profileGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FC4C02" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#FC4C02" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: '#5a5a6a', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#5a5a6a', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8 }}
                      labelStyle={{ color: 'var(--text-secondary)' }}
                    />
                    <Area type="monotone" dataKey="distance" stroke="#FC4C02" strokeWidth={2} fill="url(#profileGrad)" name="Distance (km)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">Recent Activities</div>
              </div>
              {myActivities.map(act => (
                <div key={act.id} style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '12px 0', borderBottom: '1px solid var(--border)',
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: act.type === 'run' ? 'rgba(252,76,2,0.15)' : 'rgba(0,196,255,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                  }}>
                    {act.type === 'run' ? '🏃' : act.type === 'cycle' ? '🚴' : '🥾'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{act.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{act.date}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 14, fontWeight: 800 }}>{act.distance} km</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{act.duration}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* About */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">About</div>
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                🏃 Marathon runner & weekend cyclist. Chasing PRs and sunrises.{' '}
                SF Bay Area | Running since 2019
              </p>
              <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-secondary)' }}>
                  <Calendar size={14} />
                  Member since {currentUser.joinDate}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-secondary)' }}>
                  <MapPin size={14} />
                  {currentUser.location}
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">Achievements</div>
                <span style={{ fontSize: 12, color: 'var(--orange)', fontWeight: 700 }}>{achievements.length} earned</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {achievements.map(ach => (
                  <div key={ach.id} style={{
                    background: 'var(--bg-input)', borderRadius: 10, padding: '12px 8px',
                    textAlign: 'center', cursor: 'pointer', transition: 'var(--transition)',
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'var(--bg-input)'}
                    title={ach.desc}
                  >
                    <div style={{ fontSize: 24, marginBottom: 6 }}>{ach.icon}</div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-secondary)', lineHeight: 1.3 }}>
                      {ach.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
