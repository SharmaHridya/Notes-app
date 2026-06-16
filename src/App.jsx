import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectToast, selectIsAddModalOpen, selectEditingNoteId } from './features/selectors';
import { clearToast } from './features/uiSlice';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import NoteGrid from './components/notes/NoteGrid';
import NoteModal from './components/notes/NoteModal';
import Toast from './components/ui/Toast';

function App() {
  const dispatch = useDispatch();
  const toast = useSelector(selectToast);
  const isAddModalOpen = useSelector(selectIsAddModalOpen);
  const editingNoteId = useSelector(selectEditingNoteId);

  // Auto-dismiss toast after 3 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => dispatch(clearToast()), 3000);
    return () => clearTimeout(timer);
  }, [toast, dispatch]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* ── Top Header ─────────────────────────────────── */}
      <Header />

      {/* ── Main Layout: Sidebar + Content ─────────────── */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        {/* ── Main content area ────────────────────────── */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <NoteGrid />
        </main>
      </div>

      {/* ── Modals ───────────────────────────────────────── */}
      {(isAddModalOpen || editingNoteId) && <NoteModal />}

      {/* ── Toast notification ────────────────────────── */}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}

export default App;
