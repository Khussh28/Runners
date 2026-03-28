import { Bell, Moon, Globe, Shield, CreditCard, Activity, ChevronRight } from 'lucide-react';

const settingSections = [
  {
    title: 'Profile',
    items: [
      { label: 'Display Name', value: 'Alex Johnson' },
      { label: 'Username', value: '@alexjohnson' },
      { label: 'Location', value: 'San Francisco, CA' },
      { label: 'Bio', value: 'Marathon runner & cyclist 🏃' },
    ],
  },
];

export default function Settings() {
  return (
    <div className="page-wrapper" style={{ maxWidth: 720 }}>
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Manage your account and preferences</p>
      </div>

      {/* Profile */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <div className="card-title">Profile Information</div>
          <button className="btn-primary" style={{ padding: '7px 18px', fontSize: 13 }}>Save</button>
        </div>
        <div style={{ display: 'grid', gap: 14 }}>
          {[
            { label: 'Display Name', val: 'Alex Johnson' },
            { label: 'Username', val: '@alexjohnson' },
            { label: 'Location', val: 'San Francisco, CA' },
            { label: 'Bio', val: 'Marathon runner & weekend cyclist 🏃' },
            { label: 'Email', val: 'alex@email.com' },
          ].map(({ label, val }) => (
            <div key={label} className="form-group" style={{ margin: 0 }}>
              <label className="form-label">{label}</label>
              <input className="form-input" defaultValue={val} />
            </div>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Bell size={16} color="var(--orange)" />
            <div className="card-title">Notifications</div>
          </div>
        </div>
        {[
          { label: 'Kudos on your activities', checked: true },
          { label: 'Comments on your activities', checked: true },
          { label: 'New followers', checked: true },
          { label: 'Weekly summary email', checked: false },
          { label: 'Challenge updates', checked: true },
          { label: 'Segment records', checked: false },
        ].map(({ label, checked }) => (
          <div key={label} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 0', borderBottom: '1px solid var(--border)',
          }}>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{label}</span>
            <label style={{ position: 'relative', display: 'inline-block', width: 42, height: 24 }}>
              <input
                type="checkbox"
                defaultChecked={checked}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: 'absolute', cursor: 'pointer', inset: 0,
                background: checked ? 'var(--orange)' : 'var(--bg-input)',
                borderRadius: 24, transition: 'all 0.2s',
                border: '1px solid var(--border)',
              }}>
                <span style={{
                  position: 'absolute', height: 18, width: 18,
                  left: checked ? 20 : 2, bottom: 2,
                  background: 'white', borderRadius: '50%',
                  transition: 'all 0.2s',
                }} />
              </span>
            </label>
          </div>
        ))}
      </div>

      {/* Privacy */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Shield size={16} color="var(--cycle-color)" />
            <div className="card-title">Privacy</div>
          </div>
        </div>
        {[
          { label: 'Profile Visibility', value: 'Everyone' },
          { label: 'Activity Visibility', value: 'Followers' },
          { label: 'Show on leaderboards', value: 'Yes' },
        ].map(({ label, value }) => (
          <div key={label} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '14px 0', borderBottom: '1px solid var(--border)',
            cursor: 'pointer',
          }}>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{label}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-primary)', fontSize: 14, fontWeight: 600 }}>
              {value} <ChevronRight size={14} color="var(--text-muted)" />
            </div>
          </div>
        ))}
      </div>

      {/* Units */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Globe size={16} color="var(--hike-color)" />
            <div className="card-title">Units & Display</div>
          </div>
        </div>
        {[
          { label: 'Measurement', options: ['Metric (km)', 'Imperial (mi)'], selected: 'Metric (km)' },
          { label: 'Language', options: ['English', 'Spanish', 'French'], selected: 'English' },
        ].map(({ label, options, selected }) => (
          <div key={label} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 0', borderBottom: '1px solid var(--border)',
          }}>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{label}</span>
            <select
              style={{
                background: 'var(--bg-input)', border: '1px solid var(--border)',
                borderRadius: 8, padding: '6px 12px',
                color: 'var(--text-primary)', fontSize: 13, fontFamily: 'inherit',
                outline: 'none', cursor: 'pointer',
              }}
              defaultValue={selected}
            >
              {options.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
        ))}
      </div>

      {/* Danger zone */}
      <div className="card" style={{ borderColor: 'rgba(255, 71, 87, 0.3)' }}>
        <div className="card-title" style={{ color: '#FF4757', marginBottom: 16 }}>Danger Zone</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button style={{
            background: 'rgba(255, 71, 87, 0.1)', color: '#FF4757',
            border: '1px solid rgba(255, 71, 87, 0.3)',
            borderRadius: 'var(--radius-full)', padding: '9px 20px',
            fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>
            Delete Account
          </button>
          <button style={{
            background: 'none', color: 'var(--text-muted)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-full)', padding: '9px 20px',
            fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>
            Export Data
          </button>
        </div>
      </div>
    </div>
  );
}
