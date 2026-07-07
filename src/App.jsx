import { useState, useEffect, useCallback } from 'react';
import * as api from './api';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import ApplicationTable from './components/ApplicationTable';
import ApplicationModal from './components/ApplicationModal';
import Toast from './components/Toast';
import ConfirmModal from './components/ConfirmModal';

export default function App() {
  const [applications, setApplications] = useState([]);
  const [types, setTypes] = useState([]);
  const [stats, setStats] = useState({ total: 0, sent: 0, responded: 0, followUps: 0, done: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // null | { mode: 'add' } | { mode: 'edit', data: {...} }
  const [toast, setToast] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null); // null | { id, company }

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const refresh = useCallback(async () => {
    try {
      const [apps, typesData, statsData] = await Promise.all([
        api.getApplications(),
        api.getTypes(),
        api.getStats(),
      ]);
      setApplications(apps);
      setTypes(typesData);
      setStats(statsData);
    } catch (e) {
      showToast('Failed to load data: ' + e.message, 'error');
    }
  }, [showToast]);

  useEffect(() => {
    refresh().then(() => setLoading(false));
  }, [refresh]);

  const handleAdd = async (data) => {
    try {
      await api.createApplication(data);
      await refresh();
      setModal(null);
      showToast('Application added');
    } catch (e) {
      showToast('Failed to add: ' + e.message, 'error');
    }
  };

  const handleUpdate = async (id, data) => {
    try {
      await api.updateApplication(id, data);
      await refresh();
    } catch (e) {
      showToast('Failed to update: ' + e.message, 'error');
    }
  };

  const requestDelete = (id, company) => {
    setDeleteConfirm({ id, company: company || 'this application' });
  };

  const handleConfirmDelete = async () => {
    if (!deleteConfirm) return;
    try {
      await api.deleteApplication(deleteConfirm.id);
      await refresh();
      showToast('Application deleted');
    } catch (e) {
      showToast('Failed to delete: ' + e.message, 'error');
    } finally {
      setDeleteConfirm(null);
    }
  };

  const handleAddType = async (name) => {
    try {
      const newTypes = await api.addType(name);
      setTypes(newTypes);
      return true;
    } catch (e) {
      showToast('Failed to add type: ' + e.message, 'error');
      return false;
    }
  };

  const filtered = applications.filter((app) => {
    if (!search) return true;
    const s = search.toLowerCase();
    return (
      (app.company || '').toLowerCase().includes(s) ||
      (app.person || '').toLowerCase().includes(s) ||
      (app.companyType || '').toLowerCase().includes(s) ||
      (app.message || '').toLowerCase().includes(s) ||
      (app.response || '').toLowerCase().includes(s)
    );
  });

  if (loading) {
    return (
      <div className="app">
        <div className="loading-screen">
          <div className="loading-spinner" />
          <div className="loading-text">Connecting to SQLite database...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Header onAdd={() => setModal({ mode: 'add' })} />
      <StatsBar stats={stats} />
      <ApplicationTable
        applications={filtered}
        types={types}
        search={search}
        onSearchChange={setSearch}
        onUpdate={handleUpdate}
        onDelete={requestDelete}
        onAdd={() => setModal({ mode: 'add' })}
        onAddType={handleAddType}
        onEdit={(app) => setModal({ mode: 'edit', data: app })}
      />
      {modal && (
        <ApplicationModal
          mode={modal.mode}
          data={modal.data}
          types={types}
          onSave={modal.mode === 'add' ? handleAdd : (data) => handleUpdate(modal.data.id, data)}
          onClose={() => setModal(null)}
          onAddType={handleAddType}
        />
      )}
      {deleteConfirm && (
        <ConfirmModal
          title="Delete Application"
          message={`Are you sure you want to delete "${deleteConfirm.company}"? This will permanently remove it from the database.`}
          confirmLabel="Delete"
          cancelLabel="Cancel"
          danger
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteConfirm(null)}
        />
      )}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
