import { useState } from 'react';

export default function ApplicationModal({ mode, data, types, onSave, onClose, onAddType }) {
  const [form, setForm] = useState({
    company: data?.company || '',
    companyType: data?.companyType || 'Product',
    person: data?.person || '',
    message: data?.message || '',
    platformLink: data?.platformLink || '',
    linkedinNote: data?.linkedinNote || '',
    dateSent: data?.dateSent || '',
    followUp: !!data?.followUp,
    response: data?.response || 'N',
    done: !!data?.done,
  });

  const [saving, setSaving] = useState(false);

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
      if (mode === 'add') onClose();
    } finally {
      setSaving(false);
    }
  };

  const handleTypeChange = async (e) => {
    const val = e.target.value;
    if (val === '__other__') {
      const name = prompt('New category name:');
      if (name && name.trim()) {
        const success = await onAddType(name.trim());
        if (success) {
          update('companyType', name.trim());
        }
      }
    } else {
      update('companyType', val);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">
            {mode === 'add' ? 'New Application' : 'Edit Application'}
          </div>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Company</label>
                <input
                  type="text"
                  className="form-input"
                  value={form.company}
                  onChange={(e) => update('company', e.target.value)}
                  placeholder="Company name"
                  autoFocus
                />
              </div>
              <div className="form-group">
                <label className="form-label">Type</label>
                <select
                  className="form-input"
                  value={form.companyType}
                  onChange={handleTypeChange}
                >
                  {types.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name}
                    </option>
                  ))}
                  <option value="__other__">+ Add new...</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Contact Person</label>
                <input
                  type="text"
                  className="form-input"
                  value={form.person}
                  onChange={(e) => update('person', e.target.value)}
                  placeholder="Name"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Date Sent</label>
                <input
                  type="date"
                  className="form-input"
                  value={form.dateSent}
                  onChange={(e) => update('dateSent', e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Platform Link</label>
              <input
                type="text"
                className="form-input"
                value={form.platformLink}
                onChange={(e) => update('platformLink', e.target.value)}
                placeholder="https://..."
              />
            </div>

            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea
                className="form-input"
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                placeholder="Message to send..."
              />
            </div>

            <div className="form-group">
              <label className="form-label">LinkedIn Note</label>
              <textarea
                className="form-input"
                value={form.linkedinNote}
                onChange={(e) => update('linkedinNote', e.target.value)}
                placeholder="LinkedIn invite note..."
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Response</label>
                <select
                  className="form-input"
                  value={form.response}
                  onChange={(e) => update('response', e.target.value)}
                >
                  <option value="N">No response</option>
                  <option value="Y">Responded</option>
                  <option value="Ghosted">Ghosted</option>
                </select>
              </div>
              <div
                className="form-group"
                style={{ justifyContent: 'flex-end', gap: '12px' }}
              >
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="custom-checkbox"
                    id="modal-done"
                    checked={form.done}
                    onChange={(e) => update('done', e.target.checked)}
                  />
                  <label htmlFor="modal-done">Done</label>
                </div>
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="custom-checkbox"
                    id="modal-followup"
                    checked={form.followUp}
                    onChange={(e) => update('followUp', e.target.checked)}
                  />
                  <label htmlFor="modal-followup">Follow-up needed</label>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : mode === 'add' ? 'Add Application' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
