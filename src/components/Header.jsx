export default function Header({ onAdd }) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="header-title">Job Application Tracker</div>
        <div className="header-subtitle">Track, manage and follow up on applications</div>
      </div>
      <div className="header-actions">
        <div className="sync-badge">
          <span className="sync-dot" />
          SQLite synced
        </div>
        <button className="btn btn-primary" onClick={onAdd}>
          + Add Application
        </button>
      </div>
    </header>
  );
}
