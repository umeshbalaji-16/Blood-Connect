import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Droplets, SendHorizonal, CheckCircle2, XCircle, User, Building2, Phone, Hash, FileText, Clock, Check, Ban } from 'lucide-react';
import axios from 'axios';

const groups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const urgencyLevels = ['Normal', 'Urgent', 'Critical'];
const fade = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.45 } });

// Defined OUTSIDE to prevent re-creation on every render
const Field = ({ icon: Icon, label, name, type, placeholder, required, value, onChange }) => (
  <div>
    <label className="block text-sm font-semibold text-gray-700" style={{ marginBottom: 8 }}>{label}</label>
    <div className="relative">
      <Icon size={16} className="absolute text-gray-400" style={{ left: 14, top: '50%', transform: 'translateY(-50%)' }} />
      <input type={type || 'text'} name={name} required={required !== false} placeholder={placeholder}
        value={value} onChange={onChange}
        className="w-full border border-gray-200 rounded-xl text-sm text-gray-800 bg-gray-50 outline-none transition-all focus:border-red-400 focus:ring-2 focus:ring-red-100"
        style={{ padding: '14px 14px 14px 42px' }} />
    </div>
  </div>
);

const urgencyColor = (u) => {
  if (u === 'Critical') return { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-200' };
  if (u === 'Urgent') return { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200' };
  return { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200' };
};

const statusColor = (s) => {
  if (s === 'Fulfilled') return { bg: '#f0fdf4', text: '#15803d', border: '#dcfce7' };
  if (s === 'Cancelled') return { bg: '#fef2f2', text: '#dc2626', border: '#fee2e2' };
  return { bg: '#fffbeb', text: '#a16207', border: '#fef3c7' };
};

const BloodRequest = () => {
  const [form, setForm] = useState({
    bloodGroupNeeded: 'A+', patientName: '', hospital: '', unitsNeeded: 1,
    urgency: 'Normal', contactNumber: '', notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [myRequests, setMyRequests] = useState([]);
  const [tab, setTab] = useState('form');
  const [refreshKey, setRefreshKey] = useState(0);

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (token) {
      axios.get('http://localhost:5000/api/requests/my', {
        headers: { Authorization: `Bearer ${token}` }
      }).then(r => setMyRequests(r.data)).catch(() => {});
    }
  }, [token, refreshKey]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setResult(null);
    try {
      const res = await axios.post('http://localhost:5000/api/requests', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setResult({ ok: true, msg: `Alert sent to ${res.data.donorsAlerted} matching donor(s) via email!` });
      setForm({ ...form, patientName: '', hospital: '', unitsNeeded: 1, urgency: 'Normal', contactNumber: '', notes: '' });
      setRefreshKey(k => k + 1);
    } catch (err) {
      setResult({ ok: false, msg: err.response?.data?.message || 'Failed to send request.' });
    } finally { setLoading(false); }
  };

  const updateStatus = async (requestId, newStatus) => {
    try {
      await axios.patch(`http://localhost:5000/api/requests/${requestId}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRefreshKey(k => k + 1);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status.');
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '40px 24px 64px' }}>
      <motion.div {...fade(0)} style={{ marginBottom: 32 }}>
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight" style={{ marginBottom: 8 }}>Blood Request</h1>
        <p className="text-gray-400 text-base">Submit a request and track its status.</p>
      </motion.div>

      {/* Tab Switcher */}
      <motion.div {...fade(0.05)} className="flex gap-2" style={{ marginBottom: 28 }}>
        {[
          { id: 'form', label: 'New Request', icon: <SendHorizonal size={14} /> },
          { id: 'status', label: `My Requests (${myRequests.length})`, icon: <Clock size={14} /> },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 rounded-xl text-sm font-semibold transition-all cursor-pointer border-none ${
              tab === t.id ? 'bg-red-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'
            }`}
            style={{ padding: '10px 20px', boxShadow: tab === t.id ? '0 2px 8px rgba(220,38,38,0.2)' : '0 1px 3px rgba(0,0,0,0.04)' }}>
            {t.icon} {t.label}
          </button>
        ))}
      </motion.div>

      {/* ── NEW REQUEST FORM ── */}
      {tab === 'form' && (
        <motion.div {...fade(0.1)}
          className="bg-white rounded-2xl border border-gray-100"
          style={{ padding: 32, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>

          {result && (
            <div className={`flex items-center gap-3 rounded-xl text-sm font-medium border ${
              result.ok ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-600'
            }`} style={{ padding: '14px 20px', marginBottom: 28 }}>
              {result.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />} {result.msg}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <label className="block text-sm font-semibold text-gray-700" style={{ marginBottom: 12 }}>Blood Group Needed</label>
            <div className="grid grid-cols-4 gap-2.5" style={{ marginBottom: 28 }}>
              {groups.map(bg => (
                <motion.button key={bg} type="button"
                  onClick={() => setForm({ ...form, bloodGroupNeeded: bg })}
                  whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  className={`rounded-xl text-sm font-bold border-2 transition-all cursor-pointer ${
                    form.bloodGroupNeeded === bg
                      ? 'bg-gradient-to-br from-red-600 to-red-500 text-white border-red-500'
                      : 'bg-white text-gray-500 border-gray-200 hover:border-red-300 hover:text-red-500'
                  }`}
                  style={{ padding: '14px 0', boxShadow: form.bloodGroupNeeded === bg ? '0 4px 14px rgba(220,38,38,0.25)' : 'none' }}>
                  {bg}
                </motion.button>
              ))}
            </div>

            <label className="block text-sm font-semibold text-gray-700" style={{ marginBottom: 12 }}>Urgency Level</label>
            <div className="grid grid-cols-3 gap-2.5" style={{ marginBottom: 28 }}>
              {urgencyLevels.map(u => {
                const c = urgencyColor(u);
                const isActive = form.urgency === u;
                return (
                  <button key={u} type="button" onClick={() => setForm({ ...form, urgency: u })}
                    className={`rounded-xl text-sm font-semibold border-2 transition-all cursor-pointer ${
                      isActive ? `${c.bg} ${c.text} ${c.border}` : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300'
                    }`}
                    style={{ padding: '12px 0', boxShadow: isActive ? '0 2px 8px rgba(0,0,0,0.06)' : 'none' }}>
                    {u === 'Critical' && '🔴 '}{u === 'Urgent' && '🟡 '}{u === 'Normal' && '🟢 '}{u}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" style={{ marginBottom: 20 }}>
              <Field icon={User} label="Patient Name" name="patientName" placeholder="Full name"
                value={form.patientName} onChange={handleChange} />
              <Field icon={Building2} label="Hospital / Location" name="hospital" placeholder="Hospital name"
                value={form.hospital} onChange={handleChange} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" style={{ marginBottom: 20 }}>
              <div>
                <label className="block text-sm font-semibold text-gray-700" style={{ marginBottom: 8 }}>Units Needed</label>
                <div className="relative">
                  <Hash size={16} className="absolute text-gray-400" style={{ left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                  <input type="number" name="unitsNeeded" min="1" max="10" required
                    value={form.unitsNeeded} onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl text-sm text-gray-800 bg-gray-50 outline-none transition-all focus:border-red-400 focus:ring-2 focus:ring-red-100"
                    style={{ padding: '14px 14px 14px 42px' }} />
                </div>
              </div>
              <Field icon={Phone} label="Contact Number" name="contactNumber" placeholder="98765 43210"
                value={form.contactNumber} onChange={handleChange} />
            </div>

            <div style={{ marginBottom: 28 }}>
              <label className="block text-sm font-semibold text-gray-700" style={{ marginBottom: 8 }}>Additional Notes (optional)</label>
              <div className="relative">
                <FileText size={16} className="absolute text-gray-400" style={{ left: 14, top: 16 }} />
                <textarea name="notes" rows="3" placeholder="Any special instructions or details..."
                  value={form.notes} onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl text-sm text-gray-800 bg-gray-50 outline-none transition-all focus:border-red-400 focus:ring-2 focus:ring-red-100 resize-none"
                  style={{ padding: '14px 14px 14px 42px' }} />
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100/50 border border-red-100 rounded-2xl flex items-center gap-5"
              style={{ padding: 24, marginBottom: 28 }}>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ boxShadow: '0 6px 20px rgba(220,38,38,0.3)' }}>
                <Droplets size={24} className="text-white" />
              </motion.div>
              <div>
                <p className="text-xs text-red-500 font-semibold uppercase tracking-widest" style={{ marginBottom: 2 }}>Requesting</p>
                <p className="text-2xl font-extrabold text-red-700 leading-none" style={{ marginBottom: 4 }}>{form.bloodGroupNeeded}</p>
                <p className="text-xs text-red-400">{form.unitsNeeded} unit{form.unitsNeeded > 1 ? 's' : ''} • {form.urgency}</p>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full rounded-xl font-semibold text-sm flex items-center justify-center gap-2.5 transition-all bg-gradient-to-r from-red-600 to-red-500 text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ padding: '16px 0', boxShadow: loading ? 'none' : '0 4px 14px rgba(220,38,38,0.3)' }}>
              {loading ? 'Sending Alert...' : <><SendHorizonal size={16} /> Send Urgent Alert</>}
            </button>
          </form>
        </motion.div>
      )}

      {/* ── MY REQUESTS STATUS TRACKER ── */}
      {tab === 'status' && (
        <motion.div {...fade(0.1)}>
          {myRequests.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 text-center"
              style={{ padding: '48px 24px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto" style={{ marginBottom: 16 }}>
                <Clock size={24} className="text-gray-300" />
              </div>
              <h3 className="font-bold text-gray-900" style={{ marginBottom: 4 }}>No requests yet</h3>
              <p className="text-sm text-gray-400">Your blood requests will appear here once submitted.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {myRequests.map((req, i) => {
                const sc = statusColor(req.status);
                const uc = urgencyColor(req.urgency || 'Normal');
                return (
                  <motion.div key={req._id} {...fade(0.05 + i * 0.03)}
                    className="bg-white rounded-2xl border border-gray-100"
                    style={{ padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                    {/* Header */}
                    <div className="flex items-center justify-between flex-wrap gap-3" style={{ marginBottom: 16 }}>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center bg-red-50 text-red-600 border border-red-100 font-bold rounded-lg text-sm"
                          style={{ width: 48, height: 36 }}>{req.bloodGroupNeeded}</span>
                        <div>
                          <p className="font-bold text-gray-900 text-sm">{req.patientName || 'Patient'}</p>
                          <p className="text-xs text-gray-400">{req.hospital || 'Not specified'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {req.urgency && req.urgency !== 'Normal' && (
                          <span className={`inline-flex items-center rounded-full text-xs font-semibold ${uc.bg} ${uc.text} border ${uc.border}`}
                            style={{ padding: '4px 12px' }}>{req.urgency}</span>
                        )}
                        <span className="inline-flex items-center rounded-full text-xs font-bold"
                          style={{ padding: '4px 14px', background: sc.bg, color: sc.text, border: `1px solid ${sc.border}` }}>
                          {req.status}
                        </span>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" style={{ marginBottom: 16 }}>
                      {[
                        { label: 'Units', value: req.unitsNeeded || 1 },
                        { label: 'Contact', value: req.contactNumber || '—' },
                        { label: 'Donors Alerted', value: req.donorsAlerted || 0 },
                        { label: 'Requested', value: new Date(req.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) },
                      ].map((d, j) => (
                        <div key={j}>
                          <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold" style={{ marginBottom: 2 }}>{d.label}</p>
                          <p className="text-sm font-semibold text-gray-800">{d.value}</p>
                        </div>
                      ))}
                    </div>

                    {req.notes && (
                      <div className="bg-gray-50 rounded-xl" style={{ padding: '12px 16px', marginBottom: 16 }}>
                        <p className="text-xs text-gray-500"><strong>Notes:</strong> {req.notes}</p>
                      </div>
                    )}

                    {/* Status Update Buttons */}
                    {req.status === 'Pending' && (
                      <div className="flex items-center gap-3 border-t border-gray-100" style={{ paddingTop: 16 }}>
                        <button onClick={() => updateStatus(req._id, 'Fulfilled')}
                          className="flex items-center gap-2 bg-green-50 text-green-700 border border-green-200 rounded-xl text-xs font-semibold cursor-pointer hover:bg-green-100 transition-all"
                          style={{ padding: '10px 16px' }}>
                          <Check size={14} /> Mark as Fulfilled
                        </button>
                        <button onClick={() => updateStatus(req._id, 'Cancelled')}
                          className="flex items-center gap-2 bg-red-50 text-red-600 border border-red-200 rounded-xl text-xs font-semibold cursor-pointer hover:bg-red-100 transition-all"
                          style={{ padding: '10px 16px' }}>
                          <Ban size={14} /> Cancel Request
                        </button>
                      </div>
                    )}
                    {req.status !== 'Pending' && (
                      <div className="flex items-center gap-3 border-t border-gray-100" style={{ paddingTop: 16 }}>
                        <button onClick={() => updateStatus(req._id, 'Pending')}
                          className="flex items-center gap-2 bg-gray-50 text-gray-600 border border-gray-200 rounded-xl text-xs font-semibold cursor-pointer hover:bg-gray-100 transition-all"
                          style={{ padding: '10px 16px' }}>
                          <Clock size={14} /> Reopen as Pending
                        </button>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default BloodRequest;
