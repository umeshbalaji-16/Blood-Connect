import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LanguageContext } from '../context/LanguageContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Mail, Lock, ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const { t } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (res.success) navigate('/dashboard');
    else setError(res.message);
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 68px)' }}
      className="flex items-center justify-center px-4 py-16 bg-gradient-to-br from-white via-red-50/40 to-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-50/40 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full"
        style={{ maxWidth: 420 }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-500 to-red-700 rounded-2xl mb-5"
            style={{ boxShadow: '0 8px 24px rgba(220, 38, 38, 0.25)' }}
          >
            <Heart size={28} className="text-white" style={{ fill: 'white' }} />
          </motion.div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">{t('welcomeBack')}</h1>
          <p className="text-gray-400 mt-2 text-base">{t('signInToBloodConnect')}</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8"
          style={{ boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)' }}>
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-5 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">{t('email')}</label>
              <div className="relative">
                <Mail size={16} className="absolute text-gray-400" style={{ left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="email"
                  required
                  placeholder={t('emailPlaceholder')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl text-sm text-gray-800 bg-gray-50 outline-none transition-all focus:border-red-400 focus:ring-2 focus:ring-red-100"
                  style={{ padding: '14px 14px 14px 42px' }}
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">{t('password')}</label>
              <div className="relative">
                <Lock size={16} className="absolute text-gray-400" style={{ left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="password"
                  required
                  placeholder={t('passwordPlaceholder')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl text-sm text-gray-800 bg-gray-50 outline-none transition-all focus:border-red-400 focus:ring-2 focus:ring-red-100"
                  style={{ padding: '14px 14px 14px 42px' }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all bg-gradient-to-r from-red-600 to-red-500 text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ padding: '14px 0', boxShadow: loading ? 'none' : '0 4px 14px rgba(220, 38, 38, 0.3)' }}
            >
              {loading ? t('signingIn') : <><span>{t('signIn')}</span> <ArrowRight size={16} /></>}
            </button>
          </form>
        </div>

        <p className="text-center mt-7 text-gray-500 text-sm">
          {t('dontHaveAccount')}{' '}
          <Link to="/register" className="text-red-600 font-semibold hover:underline">{t('register')}</Link>
        </p>
        <p className="text-center mt-2">
          <Link to="/admin" className="text-gray-400 text-xs hover:text-red-500 transition-colors">{t('adminLogin')}</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
