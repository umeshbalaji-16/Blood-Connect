import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LanguageContext } from '../context/LanguageContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Droplets, Activity, ClipboardList, BookOpen, AlertTriangle, UserCircle, MessageCircle } from 'lucide-react';
import axios from 'axios';

const fade = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.45 } });

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const { t } = useContext(LanguageContext);
  const [requests, setRequests] = useState([]);
  useEffect(() => { axios.get('http://localhost:5000/api/requests').then(r => setRequests(r.data.slice(0, 5))).catch(() => { }); }, []);
  if (!user) return null;

  const stats = [
    { icon: <Droplets size={20} />, label: t('bloodGroup'), value: user.bloodGroup, accent: true },
    { icon: <Activity size={20} />, label: t('status'), value: t('activeDonor') },
    { icon: <ClipboardList size={20} />, label: t('requests'), value: requests.length },
  ];

  const actions = [
    { to: '/blood-info', icon: <BookOpen size={22} />, title: t('bloodInfo'), desc: t('typesAndMore') },
    { to: '/request', icon: <AlertTriangle size={22} />, title: t('requestBlood'), desc: t('alertMatching') },
    { to: '/profile', icon: <UserCircle size={22} />, title: t('myProfile'), desc: t('viewYourDetails') },
  ];

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px 64px' }}>
      {/* Header */}
      <motion.div {...fade(0)} className="flex flex-col sm:flex-row items-start sm:items-center justify-between" style={{ marginBottom: 48 }}>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight" style={{ marginBottom: 6 }}>
            {t('welcomeBackName')} <span className="text-red-600">{user.name}</span>
          </h1>
          <p className="text-gray-400 text-base">{t('dashboardOverview')}</p>
        </div>
        <Link to="/request"
          className="no-underline inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-all"
          style={{ padding: '12px 24px', marginTop: 20, boxShadow: '0 4px 14px rgba(220,38,38,0.3)' }}>
          <AlertTriangle size={16} /> {t('requestBlood')}
        </Link>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5" style={{ marginBottom: 48 }}>
        {stats.map((s, i) => (
          <motion.div key={i} {...fade(0.05 + i * 0.05)}
            className="bg-white rounded-2xl border border-gray-100 flex items-center gap-5 hover:border-gray-200 transition-all"
            style={{ padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.accent ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-500'}`}>
              {s.icon}
            </div>
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest" style={{ marginBottom: 2 }}>{s.label}</p>
              <p className={`text-xl font-bold ${s.accent ? 'text-red-600' : 'text-gray-900'}`}>{s.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* WhatsApp */}
      <motion.div {...fade(0.2)}
        className="bg-white rounded-2xl border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-5"
        style={{ padding: 24, marginBottom: 48, boxShadow: '0 1px 3px rgba(0,0,0,0.04)', borderLeft: '4px solid #22c55e' }}>
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
            <MessageCircle size={22} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900" style={{ marginBottom: 2 }}>{t('joinWhatsapp')}</h3>
            <p className="text-sm text-gray-400">{t('getInstantAlerts')}</p>
          </div>
        </div>
        <a href="https://whatsapp.com/channel/0029Vb7VBRYBvvsdsmbwOi0v" target="_blank" rel="noopener noreferrer"
          className="no-underline inline-flex items-center gap-2 bg-green-500 text-white rounded-xl text-sm font-semibold hover:bg-green-600 transition whitespace-nowrap"
          style={{ padding: '12px 24px', boxShadow: '0 2px 8px rgba(34,197,94,0.2)' }}>
          <MessageCircle size={15} /> {t('joinChannel')}
        </a>
      </motion.div>

      {/* Actions */}
      <motion.h2 {...fade(0.25)} className="text-lg font-bold text-gray-900" style={{ marginBottom: 20 }}>{t('quickActions')}</motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5" style={{ marginBottom: 56 }}>
        {actions.map((a, i) => (
          <motion.div key={i} {...fade(0.3 + i * 0.05)}>
            <Link to={a.to}
              className="block no-underline bg-white rounded-2xl border border-gray-100 text-center group hover:border-gray-200 transition-all"
              style={{ padding: 28, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto text-red-600 group-hover:bg-red-100 transition-colors"
                style={{ marginBottom: 16 }}>
                {a.icon}
              </div>
              <h3 className="font-bold text-gray-900" style={{ marginBottom: 4 }}>{a.title}</h3>
              <p className="text-sm text-gray-400">{a.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Table */}
      {requests.length > 0 && (
        <motion.div {...fade(0.45)}>
          <h2 className="text-lg font-bold text-gray-900" style={{ marginBottom: 20 }}>{t('recentRequests')}</h2>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <div className="overflow-x-auto">
              <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr className="bg-gray-50/80">
                    <th className="text-xs font-bold text-gray-400 uppercase tracking-widest" style={{ padding: '14px 24px' }}>{t('requester')}</th>
                    <th className="text-xs font-bold text-gray-400 uppercase tracking-widest" style={{ padding: '14px 24px' }}>{t('bloodGroup')}</th>
                    <th className="text-xs font-bold text-gray-400 uppercase tracking-widest" style={{ padding: '14px 24px' }}>{t('status')}</th>
                    <th className="text-xs font-bold text-gray-400 uppercase tracking-widest" style={{ padding: '14px 24px' }}>{t('date')}</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map(r => (
                    <tr key={r._id} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="text-sm font-medium text-gray-900" style={{ padding: '16px 24px' }}>{r.requesterId?.name || '—'}</td>
                      <td style={{ padding: '16px 24px' }}>
                        <span className="inline-flex bg-red-50 text-red-600 border border-red-100 rounded-full text-xs font-bold" style={{ padding: '4px 12px' }}>{r.bloodGroupNeeded}</span>
                      </td>
                      <td style={{ padding: '16px 24px' }}>
                        <span className="inline-flex bg-amber-50 text-amber-600 border border-amber-100 rounded-full text-xs font-semibold" style={{ padding: '4px 12px' }}>{r.status}</span>
                      </td>
                      <td className="text-xs text-gray-400" style={{ padding: '16px 24px' }}>{new Date(r.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Dashboard;
