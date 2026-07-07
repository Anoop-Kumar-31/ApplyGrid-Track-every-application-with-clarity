import { useState } from 'react';

export default function ApplicationRow({ app, types, onFieldChange, onImmediateChange, onDelete, onAddType }) {
  const [companyType, setCompanyType] = useState(app.companyType || 'Product');

  const handleTypeChange = async (e) => {
    const val = e.target.value;
    if (val === '__other__') {
      const name = prompt('New category name:');
      if (name && name.trim()) {
        const success = await onAddType(name.trim());
        if (success) {
          setCompanyType(name.trim());
          onImmediateChange(app.id, 'companyType', name.trim());
        }
      }
      e.target.value = companyType;
    } else {
      setCompanyType(val);
      onImmediateChange(app.id, 'companyType', val);
    }
  };

  return (
    <tr className={app.done ? 'done-row' : ''}>
      <td className="col-check">
        <input
          type="checkbox"
          className="custom-checkbox"
          checked={!!app.done}
          onChange={(e) => onImmediateChange(app.id, 'done', e.target.checked)}
        />
      </td>
      <td className="col-company">
        <input
          type="text"
          className="cell-input"
          defaultValue={app.company}
          placeholder="Company name"
          onChange={(e) => onFieldChange(app.id, 'company', e.target.value)}
        />
      </td>
      <td className="col-type">
        <select
          className="cell-input"
          value={companyType}
          onChange={handleTypeChange}
        >
          {types.map((t) => (
            <option key={t.id} value={t.name}>
              {t.name}
            </option>
          ))}
          <option value="__other__">+ Add new...</option>
        </select>
      </td>
      <td className="col-person">
        <input
          type="text"
          className="cell-input"
          defaultValue={app.person}
          placeholder="Contact name"
          onChange={(e) => onFieldChange(app.id, 'person', e.target.value)}
        />
      </td>
      <td className="col-msg">
        <textarea
          className="cell-input"
          defaultValue={app.message}
          placeholder="Message..."
          onChange={(e) => onFieldChange(app.id, 'message', e.target.value)}
        />
      </td>
      <td className="col-link">
        <input
          type="text"
          className="cell-input"
          defaultValue={app.platformLink}
          placeholder="URL"
          onChange={(e) => onFieldChange(app.id, 'platformLink', e.target.value)}
        />
      </td>
      <td className="col-msg">
        <textarea
          className="cell-input"
          defaultValue={app.linkedinNote}
          placeholder="LinkedIn note..."
          onChange={(e) => onFieldChange(app.id, 'linkedinNote', e.target.value)}
        />
      </td>
      <td className="col-date">
        <input
          type="date"
          className="cell-input"
          defaultValue={app.dateSent}
          onChange={(e) => onImmediateChange(app.id, 'dateSent', e.target.value)}
        />
      </td>
      <td className="col-check">
        <input
          type="checkbox"
          className="custom-checkbox"
          checked={!!app.followUp}
          onChange={(e) => onImmediateChange(app.id, 'followUp', e.target.checked)}
        />
      </td>
      <td className="col-response">
        <select
          className="cell-input"
          defaultValue={app.response || 'N'}
          onChange={(e) => onImmediateChange(app.id, 'response', e.target.value)}
        >
          <option value="N">N</option>
          <option value="Y">Y</option>
          <option value="Ghosted">Ghosted</option>
        </select>
      </td>
      <td className="col-actions">
        <button
          className="delete-btn"
          title="Delete"
          onClick={() => onDelete(app.id, app.company)}
        >
          &times;
        </button>
      </td>
    </tr>
  );
}
