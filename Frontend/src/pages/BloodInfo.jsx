import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Info, Droplets } from 'lucide-react';

const fade = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.45 } });

const chart = [
  { type: 'A+', to: 'A+, AB+', from: 'A+, A-, O+, O-' },
  { type: 'A-', to: 'A+, A-, AB+, AB-', from: 'A-, O-' },
  { type: 'B+', to: 'B+, AB+', from: 'B+, B-, O+, O-' },
  { type: 'B-', to: 'B+, B-, AB+, AB-', from: 'B-, O-' },
  { type: 'AB+', to: 'AB+', from: 'Everyone (Universal Recipient)' },
  { type: 'AB-', to: 'AB+, AB-', from: 'AB-, A-, B-, O-' },
  { type: 'O+', to: 'O+, A+, B+, AB+', from: 'O+, O-' },
  { type: 'O-', to: 'Everyone (Universal Donor)', from: 'O-' },
];

const BloodInfo = () => (
  <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px 64px' }}>
    <motion.div {...fade(0)} style={{ marginBottom: 48 }}>
      <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight" style={{ marginBottom: 8 }}>Blood Donation Info</h1>
      <p className="text-gray-400 text-base">Everything you need to know about blood types and donation.</p>
    </motion.div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" style={{ marginBottom: 48 }}>
      {/* Importance */}
      <motion.div {...fade(0.05)} className="bg-white rounded-2xl border border-gray-100" style={{ padding: 32, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div className="flex items-center gap-3" style={{ marginBottom: 24 }}>
          <div className="w-11 h-11 bg-red-50 rounded-xl flex items-center justify-center text-red-600"><Heart size={20} /></div>
          <h2 className="text-lg font-bold text-gray-900">Why Donate Blood?</h2>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed" style={{ marginBottom: 24 }}>
          A single blood donation can save up to <strong className="text-gray-800">3 lives</strong>. There is no substitute for human blood.
        </p>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {['Critical for emergency surgeries & accident victims',
            'Essential for cancer patients & chronic illnesses',
            'Improves your own cardiovascular health',
            'Stimulates new blood cell production',
            'Free health screening during donation'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
              <span className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0" style={{ marginTop: 6 }} />
              {item}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Universal */}
      <motion.div {...fade(0.1)} className="bg-white rounded-2xl border border-gray-100" style={{ padding: 32, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div className="flex items-center gap-3" style={{ marginBottom: 24 }}>
          <div className="w-11 h-11 bg-red-50 rounded-xl flex items-center justify-center text-red-600"><Info size={20} /></div>
          <h2 className="text-lg font-bold text-gray-900">Universal Donor & Recipient</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="bg-gradient-to-br from-red-50 to-red-100/50 border border-red-100 rounded-xl" style={{ padding: 24 }}>
            <div className="flex items-center gap-4" style={{ marginBottom: 8 }}>
              <span className="w-11 h-11 bg-gradient-to-br from-red-500 to-red-700 text-white rounded-full flex items-center justify-center font-extrabold text-sm"
                style={{ boxShadow: '0 4px 12px rgba(220,38,38,0.25)' }}>O−</span>
              <h3 className="font-bold text-red-700 text-base">Universal Donor</h3>
            </div>
            <p className="text-sm text-red-600/70 leading-relaxed" style={{ marginLeft: 60 }}>
              O Negative blood can be given to <strong>all blood types</strong>. Most needed during emergencies.
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-xl" style={{ padding: 24 }}>
            <div className="flex items-center gap-4" style={{ marginBottom: 8 }}>
              <span className="w-11 h-11 bg-gray-800 text-white rounded-full flex items-center justify-center font-extrabold text-sm"
                style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>AB+</span>
              <h3 className="font-bold text-gray-800 text-base">Universal Recipient</h3>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed" style={{ marginLeft: 60 }}>
              AB Positive patients can receive blood from <strong>all types</strong>.
            </p>
          </div>
        </div>
      </motion.div>
    </div>

    {/* Chart */}
    <motion.div {...fade(0.2)} className="bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
      <div className="flex items-center gap-3 border-b border-gray-100" style={{ padding: '20px 28px' }}>
        <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-600"><Droplets size={18} /></div>
        <h2 className="text-lg font-bold text-gray-900">Compatibility Chart</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr className="bg-gray-50/80">
              {['Blood Type', 'Can Donate To', 'Can Receive From'].map(h => (
                <th key={h} className="text-xs font-bold text-gray-400 uppercase tracking-widest" style={{ padding: '14px 28px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {chart.map(r => (
              <tr key={r.type} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td style={{ padding: '14px 28px' }}>
                  <span className="inline-flex items-center justify-center bg-red-50 text-red-600 border border-red-100 font-bold rounded-lg text-xs"
                    style={{ width: 48, height: 32 }}>{r.type}</span>
                </td>
                <td className="text-sm text-gray-600" style={{ padding: '14px 28px' }}>{r.to}</td>
                <td className="text-sm text-gray-600" style={{ padding: '14px 28px' }}>{r.from}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  </div>
);

export default BloodInfo;
