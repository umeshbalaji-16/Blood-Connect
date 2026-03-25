import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LanguageContext } from '../context/LanguageContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, User, Phone, CreditCard, Mail, Lock, ArrowRight } from 'lucide-react';

const Field = ({ icon: Icon, label, name, type = 'text', placeholder, value, onChange }) => (
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
    <div className="relative">
      <Icon size={16} className="absolute text-gray-400" style={{ left: 14, top: '50%', transform: 'translateY(-50%)' }} />
      <input type={type} name={name} required placeholder={placeholder}
        value={value} onChange={onChange}
        className="w-full border border-gray-200 rounded-xl text-sm text-gray-800 bg-gray-50 outline-none transition-all focus:border-red-400 focus:ring-2 focus:ring-red-100"
        style={{ padding: '14px 14px 14px 42px' }} />
    </div>
  </div>
);

const Register = () => {
  const [formData, setFormData] = useState({
    name: '', phone: '', aadharNumber: '', bloodGroup: 'A+', email: '', password: ''
  });
  const { register } = useContext(AuthContext);
  const { t } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await register(formData);
    setLoading(false);
    if (res.success) navigate('/dashboard');
    else setError(res.message);
  };

  const groups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  return (
    <div style={{ minHeight: 'calc(100vh - 68px)' }}
      className="flex items-center justify-center px-4 py-16 bg-gradient-to-br from-white via-red-50/40 to-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-50/40 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full"
        style={{ maxWidth: 540 }}
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-500 to-red-700 rounded-2xl mb-5"
            style={{ boxShadow: '0 8px 24px rgba(220, 38, 38, 0.25)' }}
          >
            <UserPlus size={26} className="text-white" />
          </motion.div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">{t('joinBloodConnect')}</h1>
          <p className="text-gray-400 mt-2 text-base">{t('registerDonorText')}</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-8"
          style={{ boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)' }}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-5 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <Field icon={User} label={t('fullName')} name="name" value={formData.name} onChange={handleChange} placeholder={t('fullNamePlaceholder')} />
              <Field icon={Phone} label={t('phoneNumber')} name="phone" value={formData.phone} onChange={handleChange} placeholder={t('phonePlaceholder')} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <Field icon={CreditCard} label={t('aadharNumber')} name="aadharNumber" value={formData.aadharNumber} onChange={handleChange} placeholder={t('aadharPlaceholder')} />
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{t('bloodGroup')}</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {groups.map(bg => (
                    <button key={bg} type="button" onClick={() => setFormData({...formData, bloodGroup: bg})}
                      className={`rounded-lg text-xs font-bold border-2 transition-all cursor-pointer ${
                        formData.bloodGroup === bg
                          ? 'bg-red-600 text-white border-red-600'
                          : 'bg-white text-gray-500 border-gray-200 hover:border-red-300 hover:text-red-500'
                      }`}
                      style={{ padding: '10px 0', boxShadow: formData.bloodGroup === bg ? '0 2px 8px rgba(220,38,38,0.2)' : 'none' }}>
                      {bg}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-5">
              <Field icon={Mail} label={t('emailAddress')} name="email" type="email" value={formData.email} onChange={handleChange} placeholder={t('emailPlaceholder')} />
            </div>
            <div className="mb-6">
              <Field icon={Lock} label={t('password')} name="password" type="password" value={formData.password} onChange={handleChange} placeholder={t('passwordMinLength')} />
            </div>

            <button type="submit" disabled={loading}
              className="w-full rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all bg-gradient-to-r from-red-600 to-red-500 text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ padding: '14px 0', boxShadow: loading ? 'none' : '0 4px 14px rgba(220, 38, 38, 0.3)' }}>
              {loading ? t('creatingAccount') : <><span>{t('createAccount')}</span> <ArrowRight size={16} /></>}
            </button>
          </form>
        </div>

        <p className="text-center mt-7 text-gray-500 text-sm">
          {t('alreadyHaveAccount')}{' '}
          <Link to="/login" className="text-red-600 font-semibold hover:underline">{t('signIn')}</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
