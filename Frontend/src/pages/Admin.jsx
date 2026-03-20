import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Mail, ArrowRight, ShieldCheck, Users, Droplets, Download, LogOut } from 'lucide-react';
import axios from 'axios';

const fade = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.45 } });

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/admin/login', { email, password });
      if (res.data.success) { localStorage.setItem('isAdmin', 'true'); navigate('/admin/panel'); }
    } catch (err) { setError(err.response?.data?.message || 'Login failed'); }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 68px)' }}
      className="flex items-center justify-center px-4 py-16 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gray-100/60 rounded-full blur-3xl -translate-y-1/2" />

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="relative z-10 w-full" style={{ maxWidth: 440 }}>
        <div className="text-center mb-8">
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.1, type: 'spring' }}
            className="inline-flex items-center justify-center w-16 h-16 bg-gray-900 rounded-2xl mb-5"
            style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
            <ShieldCheck size={26} className="text-white" />
          </motion.div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Admin Access</h1>
          <p className="text-gray-400 mt-2 text-base">Sign into the admin panel</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-8" style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-5 text-sm font-medium">
              <ShieldCheck size={16} /> {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Admin Email</label>
              <div className="relative">
                <Mail size={16} className="absolute text-gray-400" style={{ left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl text-sm text-gray-800 bg-gray-50 outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-200 transition-all"
                  style={{ padding: '14px 14px 14px 42px' }} />
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Admin Password</label>
              <div className="relative">
                <Lock size={16} className="absolute text-gray-400" style={{ left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl text-sm text-gray-800 bg-gray-50 outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-200 transition-all"
                  style={{ padding: '14px 14px 14px 42px' }} />
              </div>
            </div>
            <button type="submit"
              className="w-full rounded-xl font-semibold text-sm bg-gray-900 text-white hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
              style={{ padding: '14px 0', boxShadow: '0 4px 14px rgba(0,0,0,0.15)' }}>
              Sign In as Admin <ArrowRight size={16} />
            </button>
          </form>
        </div>
        <p className="text-center mt-8">
          <Link to="/login" className="text-gray-400 text-sm hover:text-red-500 transition-colors no-underline">← Back to User Login</Link>
        </p>
      </motion.div>
    </div>
  );
};

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [tab, setTab] = useState('users');
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('isAdmin') !== 'true') { navigate('/admin'); return; }
    Promise.all([
      axios.get('http://localhost:5000/api/admin/users'),
      axios.get('http://localhost:5000/api/admin/requests'),
    ]).then(([u, r]) => { setUsers(u.data); setRequests(r.data); }).catch(() => {});
  }, [navigate]);

  const exportCSV = (data, filename) => {
    if (!data.length) return;
    const keys = Object.keys(data[0]).filter(k => !['__v', 'password', '_id'].includes(k));
    const csv = [keys.join(','), ...data.map(row => keys.map(k => `"${String(row[k] ?? '').replace(/"/g, '""')}"`).join(','))].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = filename; a.click();
  };

  const thStyle = { padding: '14px 24px' };
  const tdStyle = { padding: '16px 24px' };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px 64px' }}>
      <motion.div {...fade(0)} className="flex items-center justify-between" style={{ marginBottom: 48 }}>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight" style={{ marginBottom: 6 }}>Admin Panel</h1>
          <p className="text-gray-400 text-base">Manage and export BloodConnect data.</p>
        </div>
        <button onClick={() => { localStorage.removeItem('isAdmin'); navigate('/admin'); }}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 transition-colors font-medium bg-transparent border-none cursor-pointer">
          <LogOut size={16} /> Logout
        </button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" style={{ marginBottom: 48 }}>
        {[{ icon: <Users size={20} />, label: 'Registered Users', value: users.length },
          { icon: <Droplets size={20} />, label: 'Blood Requests', value: requests.length }
        ].map((s, i) => (
          <motion.div key={i} {...fade(0.05 + i * 0.05)}
            className="bg-white rounded-2xl border border-gray-100 flex items-center gap-5 hover:border-gray-200 transition-all"
            style={{ padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600">{s.icon}</div>
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest" style={{ marginBottom: 2 }}>{s.label}</p>
              <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2" style={{ marginBottom: 28 }}>
        {['users', 'requests'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`rounded-xl text-sm font-semibold transition-all cursor-pointer border-none ${
              tab === t ? 'bg-red-600 text-white' : 'bg-transparent text-gray-500 hover:bg-gray-100'
            }`}
            style={{ padding: '10px 20px', boxShadow: tab === t ? '0 2px 8px rgba(220,38,38,0.2)' : 'none' }}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === 'users' && (
          <motion.div key="users" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <div className="flex items-center justify-between border-b border-gray-100" style={{ padding: '14px 24px' }}>
              <span className="text-sm text-gray-400">{users.length} users</span>
              <button onClick={() => exportCSV(users, 'bloodconnect_users.csv')}
                className="flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700 bg-transparent border-none cursor-pointer">
                <Download size={14} /> Export CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr className="bg-gray-50/80">
                    {['#', 'Name', 'Email', 'Phone', 'Aadhar', 'Blood', 'Joined'].map(h => (
                      <th key={h} className="text-xs font-bold text-gray-400 uppercase tracking-widest" style={thStyle}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <tr key={u._id} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="text-sm text-gray-400" style={tdStyle}>{i + 1}</td>
                      <td className="text-sm font-medium text-gray-900" style={tdStyle}>{u.name}</td>
                      <td className="text-sm text-gray-600" style={tdStyle}>{u.email}</td>
                      <td className="text-sm text-gray-600" style={tdStyle}>{u.phone}</td>
                      <td className="text-sm text-gray-600" style={tdStyle}>{u.aadharNumber}</td>
                      <td style={tdStyle}><span className="inline-flex bg-red-50 text-red-600 border border-red-100 rounded-full text-xs font-bold" style={{ padding: '4px 12px' }}>{u.bloodGroup}</span></td>
                      <td className="text-xs text-gray-400" style={tdStyle}>{new Date(u.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {tab === 'requests' && (
          <motion.div key="requests" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <div className="flex items-center justify-between border-b border-gray-100" style={{ padding: '14px 24px' }}>
              <span className="text-sm text-gray-400">{requests.length} requests</span>
              <button onClick={() => exportCSV(requests.map(r => ({
                Requester: r.requesterId?.name || 'N/A', Email: r.requesterId?.email || 'N/A',
                Phone: r.requesterId?.phone || 'N/A', BloodGroup: r.bloodGroupNeeded,
                Status: r.status, Date: new Date(r.createdAt).toLocaleDateString()
              })), 'bloodconnect_requests.csv')}
                className="flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700 bg-transparent border-none cursor-pointer">
                <Download size={14} /> Export CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr className="bg-gray-50/80">
                    {['#', 'Requester', 'Contact', 'Blood Needed', 'Status', 'Date'].map(h => (
                      <th key={h} className="text-xs font-bold text-gray-400 uppercase tracking-widest" style={thStyle}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {requests.map((r, i) => (
                    <tr key={r._id} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="text-sm text-gray-400" style={tdStyle}>{i + 1}</td>
                      <td className="text-sm font-medium text-gray-900" style={tdStyle}>{r.requesterId?.name || '—'}</td>
                      <td className="text-sm text-gray-600" style={tdStyle}>{r.requesterId?.phone || '—'}</td>
                      <td style={tdStyle}><span className="inline-flex bg-red-50 text-red-600 border border-red-100 rounded-full text-xs font-bold" style={{ padding: '4px 12px' }}>{r.bloodGroupNeeded}</span></td>
                      <td style={tdStyle}><span className="inline-flex bg-amber-50 text-amber-600 border border-amber-100 rounded-full text-xs font-semibold" style={{ padding: '4px 12px' }}>{r.status}</span></td>
                      <td className="text-xs text-gray-400" style={tdStyle}>{new Date(r.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export { AdminLogin, AdminPanel };
