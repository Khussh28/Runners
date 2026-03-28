import { useState } from 'react';
import { Heart, MessageCircle, Share2, Award } from 'lucide-react';

function RouteMap({ path, type }) {
  return (
    <div className="activity-map">
      <svg className="activity-map-svg" viewBox="0 0 420 200" preserveAspectRatio="xMidYMid slice">
        <rect className="map-bg" width="420" height="200" />
        {/* Grid lines */}
        {[50, 100, 150, 200, 250, 300, 350].map(x => (
          <line key={`v${x}`} className="map-grid-line" x1={x} y1={0} x2={x} y2={200} />
        ))}
        {[50, 100, 150].map(y => (
          <line key={`h${y}`} className="map-grid-line" x1={0} y1={y} x2={420} y2={y} />
        ))}
        {/* Glow effect */}
        <defs>
          <filter id={`glow-${type}`}>
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Shadow path */}
        <path
          d={path}
          fill="none"
          stroke={type === 'run' ? 'rgba(252,76,2,0.3)' : type === 'cycle' ? 'rgba(0,196,255,0.3)' : 'rgba(0,214,143,0.3)'}
          strokeWidth={8}
          strokeLinecap="round"
        />
        {/* Main route */}
        <path
          className={`route-path route-path-${type}`}
          d={path}
          filter={`url(#glow-${type})`}
        />
        {/* Start dot */}
        <circle cx={20} cy={150} r={5} className="route-start-dot" />
        {/* End dot */}
        <circle
          cx={path.includes('T400') ? 400 : path.includes('T380') ? 380 : 380}
          cy={path.includes('T400,80') ? 80 : 80}
          r={5}
          className="route-end-dot"
        />
      </svg>
    </div>
  );
}

export default function ActivityCard({ activity, onKudo }) {
  const [liked, setLiked] = useState(activity.liked);
  const [kudos, setKudos] = useState(activity.kudos);

  const handleKudo = () => {
    if (!liked) {
      setLiked(true);
      setKudos(k => k + 1);
    } else {
      setLiked(false);
      setKudos(k => k - 1);
    }
  };

  const typeLabel = activity.type === 'run' ? 'Run' : activity.type === 'cycle' ? 'Ride' : 'Hike';
  const paceUnit = activity.type === 'cycle' ? 'km/h avg' : '/km';

  return (
    <div className="activity-card" id={`activity-${activity.id}`}>
      <div className="activity-header">
        <div
          className="activity-avatar"
          style={{ background: activity.user.color }}
        >
          {activity.user.initials}
        </div>
        <div className="activity-user-info">
          <div className="activity-user-name">{activity.user.name}</div>
          <div className="activity-meta">
            <span className={`badge badge-${activity.type}`} style={{ padding: '2px 8px', fontSize: 10 }}>
              {typeLabel}
            </span>
            {' '} · {activity.date}
          </div>
        </div>
        <button
          style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          title="Share"
        >
          <Share2 size={16} />
        </button>
      </div>

      <h3 className="activity-title">{activity.title}</h3>

      <RouteMap path={activity.mapPath} type={activity.mapType} />

      <div className="activity-stats">
        <div className="activity-stat-item">
          <div className="activity-stat-value">{activity.distance} km</div>
          <div className="activity-stat-label">Distance</div>
        </div>
        <div className="activity-stat-item">
          <div className="activity-stat-value">{activity.duration}</div>
          <div className="activity-stat-label">Time</div>
        </div>
        <div className="activity-stat-item">
          <div className="activity-stat-value">{activity.pace}</div>
          <div className="activity-stat-label">Pace {paceUnit}</div>
        </div>
        <div className="activity-stat-item">
          <div className="activity-stat-value">{activity.elevation}m</div>
          <div className="activity-stat-label">Elevation</div>
        </div>
      </div>

      <div className="activity-footer">
        <button
          className={`reaction-btn ${liked ? 'active' : ''}`}
          onClick={handleKudo}
          id={`kudo-btn-${activity.id}`}
        >
          <Award size={15} />
          <span>{kudos} Kudos</span>
        </button>
        <button className="reaction-btn">
          <MessageCircle size={15} />
          <span>{activity.comments} Comments</span>
        </button>
        <button className="reaction-btn" style={{ marginLeft: 'auto' }}>
          <Heart size={15} />
        </button>
      </div>
    </div>
  );
}
