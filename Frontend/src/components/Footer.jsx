import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';

const Footer = () => (
  <footer className="bg-white border-t border-gray-100 mt-auto">
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center">
              <Heart size={14} className="text-white" style={{ fill: 'white' }} />
            </div>
            <span className="font-bold text-gray-900">BloodConnect</span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed" style={{ maxWidth: 280 }}>
            Connecting donors with those in need. Every drop matters in saving a life.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Navigate</h4>
          <ul className="space-y-2.5" style={{ listStyle: 'none', padding: 0 }}>
            {['Dashboard', 'Blood Info', 'Request Blood', 'Profile'].map(l => {
              const href = '/' + l.toLowerCase().replace(' ', '-');
              return <li key={l}><a href={href} className="text-sm text-gray-500 hover:text-red-600 transition-colors no-underline">{l}</a></li>;
            })}
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Community</h4>
          <p className="text-sm text-gray-500 mb-4">Join our WhatsApp channel for live updates.</p>
          <a href="https://whatsapp.com/channel/0029Vb7VBRYBvvsdsmbwOi0v" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 text-white rounded-xl text-sm font-semibold hover:bg-green-600 transition-all no-underline"
            style={{ padding: '10px 20px', boxShadow: '0 2px 8px rgba(34,197,94,0.2)' }}>
            <MessageCircle size={15} /> Join WhatsApp
          </a>
        </div>
      </div>
    </div>
    <div className="border-t border-gray-50" style={{ padding: '20px 24px' }}>
      <p className="text-xs text-gray-400 text-center">
        © {new Date().getFullYear()} BloodConnect — College Blood Camp
      </p>
    </div>
  </footer>
);

export default Footer;
