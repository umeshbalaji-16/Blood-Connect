import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LanguageContext } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, X, LogOut, Globe } from 'lucide-react';

const links = [
  { to: '/dashboard', label: 'Dashboard', labelKey: 'dashboard' },
  { to: '/blood-info', label: 'Blood Info', labelKey: 'bloodInfo' },
  { to: '/request', label: 'Request', labelKey: 'request' },
  { to: '/profile', label: 'Profile', labelKey: 'profile' },
];

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { t, language, toggleLanguage } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100"
      style={{ height: 68 }}>
      <div className="h-full flex items-center justify-between"
        style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 no-underline">
          <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center"
            style={{ boxShadow: '0 2px 8px rgba(220, 38, 38, 0.2)' }}>
            <Heart size={16} className="text-white" style={{ fill: 'white' }} />
          </div>
          <span className="text-lg font-bold tracking-tight text-gray-900">
            {t('blood')}<span className="text-red-600">{t('connect')}</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          <button onClick={toggleLanguage} className="flex items-center gap-1.5 mr-2 text-sm font-semibold px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors bg-white cursor-pointer" title="Toggle Language">
            <Globe size={16} className="text-gray-500" />
            {language === 'en' ? 'தமிழ்' : 'English'}
          </button>
          
          {user ? (
            <>
              {links.map(link => (
                <Link key={link.to} to={link.to}
                  className={`no-underline rounded-lg text-sm font-medium transition-all ${
                    pathname === link.to ? 'bg-red-50 text-red-600' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                  style={{ padding: '8px 16px' }}>
                  {t(link.labelKey)}
                </Link>
              ))}
              <div className="bg-gray-200 mx-3" style={{ width: 1, height: 24 }} />
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-xs">{user.name?.charAt(0).toUpperCase()}</span>
                </div>
                <button onClick={handleLogout}
                  className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-500 transition-colors font-medium bg-transparent border-none cursor-pointer">
                  <LogOut size={14} /> {t('logout')}
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="no-underline text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                style={{ padding: '8px 16px' }}>{t('login')}</Link>
              <Link to="/register"
                className="no-underline ml-2 bg-red-600 text-white rounded-xl text-sm font-semibold hover:bg-red-700 transition-all"
                style={{ padding: '10px 20px', boxShadow: '0 2px 8px rgba(220, 38, 38, 0.2)' }}>
                {t('register')}
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-gray-600 bg-transparent border-none cursor-pointer p-2"
          onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div style={{ padding: '16px 24px' }}>
              {user ? (
                <>
                  {links.map(link => (
                    <Link key={link.to} to={link.to}
                      className={`block no-underline rounded-xl text-sm font-medium transition-colors ${
                        pathname === link.to ? 'bg-red-50 text-red-600' : 'text-gray-600 hover:bg-gray-50'
                      }`}
                      style={{ padding: '12px 16px' }}
                      onClick={() => setOpen(false)}>
                      {t(link.labelKey)}
                    </Link>
                  ))}
                  <button onClick={handleLogout}
                    className="w-full text-left text-sm font-medium text-red-500 bg-transparent border-none cursor-pointer"
                    style={{ padding: '12px 16px' }}>
                    {t('logout')}
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="block no-underline text-sm text-gray-600" style={{ padding: '12px 16px' }}
                    onClick={() => setOpen(false)}>{t('login')}</Link>
                  <Link to="/register" className="block no-underline text-sm text-red-600 font-semibold" style={{ padding: '12px 16px' }}
                    onClick={() => setOpen(false)}>{t('register')}</Link>
                  <button onClick={toggleLanguage} className="w-full text-left text-sm font-medium text-gray-800 bg-gray-50 border-none cursor-pointer mt-2" style={{ padding: '12px 16px' }}>
                    {language === 'en' ? 'Switch to தமிழ்' : 'Switch to English'}
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
