export default function MobileCard({ app, onEdit, onDelete, onToggleDone }) {
  const responseLabel = {
    N: 'No response',
    Y: 'Responded',
    Ghosted: 'Ghosted',
  };

  const responseClass = {
    N: 'response-n',
    Y: 'response-y',
    Ghosted: 'response-ghosted',
  };

  return (
    <div className={`mobile-card ${app.done ? 'done-card' : ''}`}>
      <div className="mobile-card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input
            type="checkbox"
            className="custom-checkbox"
            checked={!!app.done}
            onChange={onToggleDone}
          />
          <span className="mobile-card-company">
            {app.company || 'Untitled'}
          </span>
        </div>
        <div className="mobile-card-actions">
          <button className="btn btn-ghost btn-sm" onClick={onEdit}>
            Edit
          </button>
          <button className="btn btn-ghost btn-sm" onClick={onDelete}>
            &times;
          </button>
        </div>
      </div>
      <div className="mobile-card-body">
        <div className="mobile-card-field">
          <span className="mobile-card-label">Type</span>
          <span className="mobile-card-value">{app.companyType || '—'}</span>
        </div>
        <div className="mobile-card-field">
          <span className="mobile-card-label">Person</span>
          <span className="mobile-card-value">{app.person || '—'}</span>
        </div>
        <div className="mobile-card-field">
          <span className="mobile-card-label">Date Sent</span>
          <span className="mobile-card-value">{app.dateSent || '—'}</span>
        </div>
        <div className="mobile-card-field">
          <span className="mobile-card-label">Response</span>
          <span className={`response-badge ${responseClass[app.response] || 'response-n'}`}>
            {responseLabel[app.response] || 'No response'}
          </span>
        </div>
        {app.message && (
          <div className="mobile-card-field full-width">
            <span className="mobile-card-label">Message</span>
            <span className="mobile-card-value">{app.message}</span>
          </div>
        )}
        {app.platformLink && (
          <div className="mobile-card-field full-width">
            <span className="mobile-card-label">Link</span>
            <a
              href={app.platformLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-card-value"
              style={{ color: 'var(--text)', textDecoration: 'underline' }}
            >
              {app.platformLink}
            </a>
          </div>
        )}
        {app.followUp ? (
          <div className="mobile-card-field">
            <span className="mobile-card-label">Follow-up</span>
            <span className="mobile-card-value">Yes</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
