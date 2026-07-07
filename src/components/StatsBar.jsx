export default function StatsBar({ stats }) {
  return (
    <div className="stats-grid">
      <div className="stat-chip chip-total">
        <span className="stat-count">{stats.total}</span>
        Total
      </div>
      <div className="stat-chip chip-sent">
        <span className="stat-count">{stats.sent}</span>
        Sent
      </div>
      <div className="stat-chip chip-responded">
        <span className="stat-count">{stats.responded}</span>
        Responded
      </div>
      <div className="stat-chip chip-followups">
        <span className="stat-count">{stats.followUps}</span>
        Follow-ups
      </div>
      <div className="stat-chip chip-done">
        <span className="stat-count">{stats.done}</span>
        Completed
      </div>
    </div>
  );
}
