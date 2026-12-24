import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileUp, ShieldAlert, Trash2, Send, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../services/api';

const STATUS_STYLE = {
  Uploaded: 'bg-slate-100 text-slate-700',
  'Under Review': 'bg-sky-100 text-sky-800',
  Verified: 'bg-emerald-100 text-emerald-800',
  'Requires Clarification': 'bg-amber-100 text-amber-800',
  Rejected: 'bg-rose-100 text-rose-800'
};

export default function PrescriptionsPage() {
  const { user, loading: authLoading } = useAuth();
  const { showToast } = useToast();

  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [patientName, setPatientName] = useState(user?.name || '');
  const [notes, setNotes] = useState('');
  const [submitNow, setSubmitNow] = useState(true);
  const [uploading, setUploading] = useState(false);

  const loadPrescriptions = () => {
    if (!user) return;
    setLoading(true);
    apiRequest('/prescriptions')
      .then((d) => setPrescriptions(d.prescriptions || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (user) {
      setPatientName(user.name);
      loadPrescriptions();
    }
  }, [user]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      showToast('Please select a prescription file (PNG, JPG, WEBP, or PDF).', 'error');
      return;
    }
    const fd = new FormData();
    fd.append('file', file);
    fd.append('patientName', patientName);
    fd.append('notes', notes);
    fd.append('submitNow', String(submitNow));

    setUploading(true);
    try {
      const data = await apiRequest('/prescriptions/upload', { method: 'POST', body: fd });
      showToast(data.message);
      setFile(null);
      setNotes('');
      e.target.reset();
      loadPrescriptions();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmitReview = async (id) => {
    try {
      const data = await apiRequest(`/prescriptions/${id}/submit`, { method: 'POST' });
      showToast(data.message);
      loadPrescriptions();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiRequest(`/prescriptions/${id}`, { method: 'DELETE' });
      showToast('Document removed.', 'info');
      setPrescriptions((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  if (authLoading) return <div className="max-w-5xl mx-auto px-4 py-12"><div className="skeleton h-56 rounded-3xl" /></div>;
  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mx-auto">
          <FileUp className="w-7 h-7" />
        </div>
        <h1 className="font-heading text-2xl font-extrabold text-slate-900">Sign In to Upload Prescriptions</h1>
        <p className="text-sm text-slate-600">
          Your medical documents are securely linked to your account for pharmacist review.
        </p>
        <Link to="/login?redirect=/prescriptions" className="inline-block px-6 py-3 rounded-xl bg-teal-600 text-white text-sm font-bold">
          Login to Upload
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Prescription Upload' }]} />

      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">Prescription-required products are subject to pharmacist verification and applicable regulations.</p>
          <p className="text-xs mt-0.5">
            Orders containing Rx medicines can only be placed after a submitted prescription reaches <strong>Verified</strong> status.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Upload Form */}
        <form onSubmit={handleUpload} className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h1 className="font-heading text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <FileUp className="w-5 h-5 text-teal-600" /> Upload Prescription
          </h1>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Prescription Image or PDF (max 5 MB)</label>
            <input
              type="file"
              accept=".png,.jpg,.jpeg,.webp,.pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-xs file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100 border border-slate-200 rounded-xl p-2 bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Patient Name</label>
            <input
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Notes for Pharmacist (optional)</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Monthly refill or specific pack quantity..."
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={submitNow}
              onChange={(e) => setSubmitNow(e.target.checked)}
              className="accent-teal-600"
            />
            Submit immediately for pharmacist review
          </label>

          <button
            type="submit"
            disabled={uploading}
            className="w-full py-3 rounded-xl bg-teal-600 text-white text-sm font-bold hover:bg-teal-700 disabled:opacity-50 cursor-pointer"
          >
            {uploading ? 'Uploading...' : 'Upload Prescription'}
          </button>
        </form>

        {/* Uploaded Documents List */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="font-heading text-lg font-extrabold text-slate-900">
            Uploaded Documents ({prescriptions.length})
          </h2>

          {loading ? (
            <div className="skeleton h-32 rounded-2xl" />
          ) : prescriptions.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              You haven’t uploaded any prescriptions yet.
            </div>
          ) : (
            <div className="space-y-3">
              {prescriptions.map((rx) => (
                <div key={rx.id} className="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">{rx.original_name}</span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${STATUS_STYLE[rx.status] || 'bg-slate-100'}`}>
                        {rx.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      Patient: {rx.patient_name || user.name} • Uploaded {new Date(rx.created_at).toLocaleDateString()}
                    </p>
                    {rx.notes && <p className="text-xs text-slate-600">Note: {rx.notes}</p>}
                    {rx.pharmacist_notes && (
                      <p className="text-xs text-teal-800 bg-teal-50 px-2.5 py-1.5 rounded-lg mt-1 inline-flex items-center gap-1.5">
                        {rx.status === 'Verified' ? <CheckCircle2 className="w-3.5 h-3.5" /> : rx.status === 'Under Review' ? <Clock className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                        Pharmacist: {rx.pharmacist_notes}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {rx.status === 'Uploaded' && (
                      <button
                        type="button"
                        onClick={() => handleSubmitReview(rx.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 cursor-pointer"
                      >
                        <Send className="w-3 h-3" /> Submit
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(rx.id)}
                      className="p-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                      aria-label="Delete prescription"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
