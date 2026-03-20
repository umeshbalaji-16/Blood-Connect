import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, X, LogOut } from 'lucide-react';

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/blood-info', label: 'Blood Info' },
  { to: '/request', label: 'Request' },
  { to: '/profile', label: 'Profile' },
];

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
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
            Blood<span className="text-red-600">Connect</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {user ? (
            <>
              {links.map(link => (
                <Link key={link.to} to={link.to}
                  className={`no-underline rounded-lg text-sm font-medium transition-all ${
                    pathname === link.to ? 'bg-red-50 text-red-600' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                  style={{ padding: '8px 16px' }}>
                  {link.label}
                </Link>
              ))}
              <div className="bg-gray-200 mx-3" style={{ width: 1, height: 24 }} />
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-xs">{user.name?.charAt(0).toUpperCase()}</span>
                </div>
                <button onClick={handleLogout}
                  className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-500 transition-colors font-medium bg-transparent border-none cursor-pointer">
                  <LogOut size={14} /> Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="no-underline text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                style={{ padding: '8px 16px' }}>Login</Link>
              <Link to="/register"
                className="no-underline ml-2 bg-red-600 text-white rounded-xl text-sm font-semibold hover:bg-red-700 transition-all"
                style={{ padding: '10px 20px', boxShadow: '0 2px 8px rgba(220, 38, 38, 0.2)' }}>
                Register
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
                      {link.label}
                    </Link>
                  ))}
                  <button onClick={handleLogout}
                    className="w-full text-left text-sm font-medium text-red-500 bg-transparent border-none cursor-pointer"
                    style={{ padding: '12px 16px' }}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="block no-underline text-sm text-gray-600" style={{ padding: '12px 16px' }}
                    onClick={() => setOpen(false)}>Login</Link>
                  <Link to="/register" className="block no-underline text-sm text-red-600 font-semibold" style={{ padding: '12px 16px' }}
                    onClick={() => setOpen(false)}>Register</Link>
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
