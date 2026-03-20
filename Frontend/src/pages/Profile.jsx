import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Droplets } from 'lucide-react';

const fade = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.45 } });

const Profile = () => {
  const { user } = useContext(AuthContext);
  if (!user) return null;

  const fields = [
    { icon: <User size={18} />, label: 'Full Name', value: user.name },
    { icon: <Mail size={18} />, label: 'Email', value: user.email },
    { icon: <Droplets size={18} />, label: 'Blood Group', value: user.bloodGroup, highlight: true },
  ];

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '40px 24px 64px' }}>
      <motion.div {...fade(0)} style={{ marginBottom: 48 }}>
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight" style={{ marginBottom: 8 }}>My Profile</h1>
        <p className="text-gray-400 text-base">Your account details.</p>
      </motion.div>

      {/* Avatar */}
      <motion.div {...fade(0.05)}
        className="bg-white rounded-2xl border border-gray-100 text-center"
        style={{ padding: '40px 32px', marginBottom: 28, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
          className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center mx-auto"
          style={{ marginBottom: 20, boxShadow: '0 8px 24px rgba(220,38,38,0.25)' }}>
          <span className="text-white text-4xl font-bold">{user.name?.charAt(0).toUpperCase()}</span>
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900" style={{ marginBottom: 4 }}>{user.name}</h2>
        <p className="text-sm text-gray-400" style={{ marginBottom: 16 }}>{user.email}</p>
        <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 border border-red-100 rounded-full text-sm font-bold"
          style={{ padding: '6px 20px' }}>
          <Droplets size={14} /> {user.bloodGroup}
        </span>
      </motion.div>

      {/* Details */}
      <motion.div {...fade(0.15)}
        className="bg-white rounded-2xl border border-gray-100"
        style={{ padding: 32, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <h3 className="text-base font-bold text-gray-900" style={{ marginBottom: 28 }}>Account Information</h3>
        {fields.map((f, i) => (
          <motion.div key={i} {...fade(0.2 + i * 0.05)}
            className="flex items-center gap-5"
            style={{ padding: '20px 0', borderTop: i > 0 ? '1px solid #f3f4f6' : 'none' }}>
            <div className="w-11 h-11 bg-red-50 rounded-xl flex items-center justify-center text-red-600 flex-shrink-0">
              {f.icon}
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold" style={{ marginBottom: 4 }}>{f.label}</p>
              <p className={`font-semibold text-base ${f.highlight ? 'text-red-600' : 'text-gray-900'}`}>
                {f.value || '—'}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Profile;
