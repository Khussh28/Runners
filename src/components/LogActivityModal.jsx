import { useState } from 'react';
import { X } from 'lucide-react';

const activityTypes = [
  { id: 'run', icon: '🏃', name: 'Run' },
  { id: 'cycle', icon: '🚴', name: 'Cycle' },
  { id: 'hike', icon: '🥾', name: 'Hike' },
];

export default function LogActivityModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    type: 'run',
    title: '',
    distance: '',
    duration: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <h2 className="modal-title" style={{ margin: 0 }}>Log Activity</h2>
          <button className="icon-btn" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Activity Type</label>
            <div className="activity-type-selector">
              {activityTypes.map(({ id, icon, name }) => (
                <div
                  key={id}
                  className={`type-option ${form.type === id ? 'selected' : ''}`}
                  onClick={() => setForm({ ...form, type: id })}
                  id={`type-${id}`}
                >
                  <span className="type-option-icon">{icon}</span>
                  <span className="type-option-name">{name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Activity Title</label>
            <input
              className="form-input"
              type="text"
              placeholder="e.g. Morning Run, Trail Blaze..."
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              id="activity-title"
            />
          </div>

          <div className="form-row">
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Distance (km)</label>
              <input
                className="form-input"
                type="number"
                step="0.1"
                placeholder="0.0"
                value={form.distance}
                onChange={(e) => setForm({ ...form, distance: e.target.value })}
                required
                id="activity-distance"
              />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Duration (mm:ss)</label>
              <input
                className="form-input"
                type="text"
                placeholder="45:00"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                required
                id="activity-duration"
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: 12 }}>
            <label className="form-label">Date</label>
            <input
              className="form-input"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              id="activity-date"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description (optional)</label>
            <textarea
              className="form-input"
              rows={3}
              placeholder="How did it go? Any notes..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              style={{ resize: 'vertical' }}
              id="activity-description"
            />
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button type="button" className="btn-secondary" onClick={onClose} style={{ flex: 1 }}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" id="submit-activity" style={{ flex: 1, justifyContent: 'center' }}>
              Save Activity
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
