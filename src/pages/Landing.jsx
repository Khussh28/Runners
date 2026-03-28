import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      {/* Navbar */}
      <nav className="landing-nav">
        <div className="landing-nav-logo">
          <div className="icon">🏃</div>
          <span>Run<span style={{ color: 'var(--orange)' }}>ners</span></span>
        </div>
        <div className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#activities">Activities</a>
          <a href="#community">Community</a>
          <button className="btn-secondary" onClick={() => navigate('/dashboard')}>
            Sign In
          </button>
          <button className="btn-primary" onClick={() => navigate('/dashboard')} id="get-started-nav">
            Get Started Free
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-badge">
          ⚡ The #1 fitness tracking community
        </div>
        <h1 className="hero-title">
          Track Your<br />
          <span className="highlight">Journey.</span>
        </h1>
        <p className="hero-subtitle">
          Run, cycle, and hike your way to greatness. Track every step,
          compete with friends, and crush your personal bests.
        </p>
        <div className="hero-cta">
          <button
            className="btn-primary"
            id="hero-get-started"
            style={{ padding: '14px 36px', fontSize: 16, fontWeight: 700 }}
            onClick={() => navigate('/dashboard')}
          >
            Start For Free 🏃
          </button>
          <button
            className="btn-secondary"
            style={{ padding: '14px 36px', fontSize: 16 }}
            onClick={() => navigate('/dashboard')}
          >
            View Demo
          </button>
        </div>
        <div className="hero-stats-row">
          {[
            { value: '5M+', label: 'Active Athletes' },
            { value: '120M', label: 'Activities Logged' },
            { value: '2B+', label: 'km Tracked' },
            { value: '192', label: 'Countries' },
          ].map(({ value, label }) => (
            <div key={label} className="hero-stat">
              <div className="hero-stat-value">{value}</div>
              <div className="hero-stat-label">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="features-section" id="features">
        <div className="section-header">
          <div className="section-label">Features</div>
          <h2 className="section-title">Everything you need to<br />perform your best</h2>
          <p className="section-subtitle">
            Powerful tools to help you train smarter, recover faster, and achieve more.
          </p>
        </div>
        <div className="features-grid">
          {[
            { icon: '📍', title: 'GPS Tracking', desc: 'Record your routes with precision GPS. See every turn, stop, and sprint on a detailed map.' },
            { icon: '📊', title: 'Advanced Analytics', desc: 'Dive deep into your performance data. Pace, heart rate, elevation — all in beautiful charts.' },
            { icon: '🏆', title: 'Leaderboards', desc: 'Compete with your followers on weekly, monthly, and yearly distance challenges.' },
            { icon: '🗺️', title: 'Route Discovery', desc: 'Explore thousands of routes near you, rated and reviewed by the community.' },
            { icon: '🎯', title: 'Goal Setting', desc: 'Set distance, time, and elevation goals. Track your progress toward your targets.' },
            { icon: '👥', title: 'Social Community', desc: 'Share your activities, give kudos, and join clubs with athletes around the world.' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="feature-card">
              <div className="feature-icon">{icon}</div>
              <h3 className="feature-title">{title}</h3>
              <p className="feature-desc">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Activity Types */}
      <section className="activities-section" id="activities">
        <div className="section-header">
          <div className="section-label">Activities</div>
          <h2 className="section-title">Built for every athlete</h2>
          <p className="section-subtitle">Whether you run, ride, or hike — Runners has you covered.</p>
        </div>
        <div className="activities-row">
          {[
            {
              type: 'run', icon: '🏃', name: 'Running', color: 'var(--run-color)',
              desc: 'From 5Ks to marathons. Track pace, cadence, heart rate, and elevation for every run.',
              stats: ['Pace tracking', 'Heart rate zones', 'Shoe mileage', 'Race calendar'],
            },
            {
              type: 'cycle', icon: '🚴', name: 'Cycling', color: 'var(--cycle-color)',
              desc: 'Road, mountain, or commute. Power metrics, segment racing, and route navigation.',
              stats: ['Power zones', 'Segment racing', 'Gear tracking', 'FTP analysis'],
            },
            {
              type: 'hike', icon: '🥾', name: 'Hiking', color: 'var(--hike-color)',
              desc: 'Hit the trails with confidence. Elevation profiles and navigation for every adventure.',
              stats: ['Trail maps', 'Elevation gain', 'Peak bagging', 'Weather alerts'],
            },
          ].map(({ type, icon, name, desc, stats, color }) => (
            <div key={type} className={`activity-type-card ${type}`}>
              <span className="activity-type-icon">{icon}</span>
              <h3 className="activity-type-name" style={{ color }}>{name}</h3>
              <p className="activity-type-desc">{desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 20 }}>
                {stats.map(s => (
                  <span key={s} style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: 20, padding: '4px 12px',
                    fontSize: 12, fontWeight: 500,
                  }}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div style={{ position: 'relative' }}>
          <div className="section-label">Get Started Today</div>
          <h2 style={{ fontSize: 48, fontWeight: 900, letterSpacing: -2, marginBottom: 16 }}>
            Ready to level up<br />your training?
          </h2>
          <p style={{ fontSize: 18, color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto 40px' }}>
            Join millions of athletes already using Runners to track, analyze, and share their fitness journey.
          </p>
          <button
            className="btn-primary"
            id="cta-signup"
            style={{ padding: '16px 48px', fontSize: 17, fontWeight: 700, borderRadius: 'var(--radius-full)' }}
            onClick={() => navigate('/dashboard')}
          >
            Start Free Today — No Credit Card 🚀
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="logo">Runners</div>
        <div className="footer-links">
          <a href="#">About</a>
          <a href="#">Blog</a>
          <a href="#">Careers</a>
          <a href="#">Press</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          © 2025 Runners Inc.
        </div>
      </footer>
    </div>
  );
}
