import { useRef } from 'react';
import ApplicationRow from './ApplicationRow';
import MobileCard from './MobileCard';

export default function ApplicationTable({
  applications,
  types,
  search,
  onSearchChange,
  onUpdate,
  onDelete,
  onAdd,
  onAddType,
  onEdit,
}) {
  const debounceTimers = useRef({});

  const handleFieldChange = (id, field, value) => {
    if (debounceTimers.current[`${id}_${field}`]) {
      clearTimeout(debounceTimers.current[`${id}_${field}`]);
    }
    debounceTimers.current[`${id}_${field}`] = setTimeout(() => {
      onUpdate(id, { [field]: value });
    }, 400);
  };

  const handleImmediateChange = (id, field, value) => {
    onUpdate(id, { [field]: value });
  };

  return (
    <div className="table-container">
      <div className="table-header">
        <div className="table-title">
          Applications <span className="table-count">({applications.length})</span>
        </div>
        <div className="search-box">
          <span className="search-icon">&#x2315;</span>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="empty-state">
          <div className="empty-title">
            {search ? 'No matching applications' : 'No applications yet'}
          </div>
          <div className="empty-desc">
            {search
              ? 'Try adjusting your search terms'
              : 'Click "Add Application" to start tracking'}
          </div>
          {!search && (
            <button className="btn btn-primary" onClick={onAdd}>
              + Add Application
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="table-scroll">
            <table className="app-table">
              <thead>
                <tr>
                  <th className="col-check">Done</th>
                  <th className="col-company">Company</th>
                  <th className="col-type">Type</th>
                  <th className="col-person">Person</th>
                  <th className="col-msg">Message</th>
                  <th className="col-link">Platform Link</th>
                  <th className="col-msg">LinkedIn Note</th>
                  <th className="col-date">Date Sent</th>
                  <th className="col-check">Follow-up</th>
                  <th className="col-response">Response</th>
                  <th className="col-actions"></th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <ApplicationRow
                    key={app.id}
                    app={app}
                    types={types}
                    onFieldChange={handleFieldChange}
                    onImmediateChange={handleImmediateChange}
                    onDelete={onDelete}
                    onAddType={onAddType}
                  />
                ))}
              </tbody>
            </table>
          </div>

          <div className="mobile-cards">
            {applications.map((app) => (
              <MobileCard
                key={app.id}
                app={app}
                onEdit={() => onEdit(app)}
                onDelete={() => onDelete(app.id, app.company)}
                onToggleDone={() =>
                  handleImmediateChange(app.id, 'done', !app.done)
                }
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
