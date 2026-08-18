import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  X,
  User,
  Store,
  ShieldAlert,
  Lock,
  Mail,
  Phone,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ZyrahhLogo } from '../common/ZyrahhLogo';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    userRole,
    setUserRole,
    isAuthenticated,
    setIsAuthenticated,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>(userRole);
  const [emailOrPhone, setEmailOrPhone] = useState('fatima@zyrahh.pk');
  const [password, setPassword] = useState('••••••••');
  const [shopName, setShopName] = useState('Anarkali Silk House');
  const [bazaarLocation, setBazaarLocation] = useState('Anarkali Bazaar, Lahore');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUserRole(selectedRole);
    setIsAuthenticated(true);
    setIsAuthModalOpen(false);

    const roleName = selectedRole === 'admin' ? 'Marketplace Administrator' : selectedRole === 'seller' ? 'Bazaar Merchant' : 'Customer';
    showToast(`Welcome to Zyrahh! 👋`, `Logged in as ${roleName}.`, 'success');
  };

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        onClick={() => setIsAuthModalOpen(false)}
      />

      {/* Modal Dialog */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden z-10 p-6 sm:p-8"
      >
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-5 right-5 text-stone-400 hover:text-stone-700 rounded-full p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-2">
            <ZyrahhLogo variant="light" size="sm" showTagline={true} />
          </div>
          <h2 className="text-xl font-serif-luxury font-bold text-stone-900 mt-1">
            {activeTab === 'login' ? 'Account Access' : 'Create Zyrahh Account'}
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Connecting shoppers with verified local bazaars
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-stone-100 rounded-2xl mb-5">
          {[
            { id: 'customer' as UserRole, label: 'Customer', icon: User },
            { id: 'seller' as UserRole, label: 'Seller / Shop', icon: Store },
            { id: 'admin' as UserRole, label: 'Admin Portal', icon: ShieldAlert },
          ].map((r) => {
            const Icon = r.icon;
            const isSelected = selectedRole === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRole(r.id)}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition flex flex-col items-center gap-1 ${
                  isSelected
                    ? 'bg-white text-[#064E3B] shadow-xs'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{r.label}</span>
              </button>
            );
          })}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {activeTab === 'register' && selectedRole === 'seller' && (
            <>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Bazaar Shop Name</label>
                <input
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder="e.g. Liberty Silk Center"
                  className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-xs focus:ring-2 focus:ring-[#064E3B] outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Market & City</label>
                <input
                  type="text"
                  value={bazaarLocation}
                  onChange={(e) => setBazaarLocation(e.target.value)}
                  placeholder="e.g. Ichra Bazaar, Lahore"
                  className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-xs focus:ring-2 focus:ring-[#064E3B] outline-none"
                  required
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Email or Mobile Number (Pakistan)
            </label>
            <div className="relative">
              <Phone className="w-3.5 h-3.5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                placeholder="0300 1234567 or email@zyrahh.pk"
                className="w-full border border-stone-300 rounded-xl pl-9 pr-3.5 py-2.5 text-xs focus:ring-2 focus:ring-[#064E3B] outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-3.5 h-3.5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-stone-300 rounded-xl pl-9 pr-3.5 py-2.5 text-xs focus:ring-2 focus:ring-[#064E3B] outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#064E3B] hover:bg-[#043327] text-white text-xs sm:text-sm font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 mt-4"
          >
            <span>{activeTab === 'login' ? `Sign In as ${selectedRole.toUpperCase()}` : 'Register Account'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Tab switch link */}
        <div className="mt-5 pt-4 border-t border-stone-100 text-center text-xs text-stone-600">
          {activeTab === 'login' ? (
            <p>
              New to Zyrahh?{' '}
              <button
                type="button"
                onClick={() => setActiveTab('register')}
                className="font-bold text-[#064E3B] hover:underline"
              >
                Create an account
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setActiveTab('login')}
                className="font-bold text-[#064E3B] hover:underline"
              >
                Sign in here
              </button>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
};
