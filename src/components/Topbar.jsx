import { Search, Bell, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Topbar({ onLogActivity }) {
  const navigate = useNavigate();
  return (
    <header className="topbar">
      <div className="topbar-search">
        <Search className="search-icon" />
        <input
          type="text"
          placeholder="Search athletes, routes, clubs..."
        />
      </div>

      <div className="topbar-right">
        <button className="icon-btn" title="Notifications">
          <Bell size={16} />
        </button>
        <button
          className="btn-primary"
          onClick={onLogActivity}
          id="log-activity-btn"
        >
          <Plus size={16} />
          Log Activity
        </button>
      </div>
    </header>
  );
}
