import React, { useState } from 'react';
import { X, Lock, Mail, User, ShieldCheck, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store/useStore';

export const AuthModal: React.FC = () => {
  const { authModalOpen, authModalMode, closeAuthModal, openAuthModal, login } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  if (!authModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(true); // logs in and redirects to marketplace
  };

  const handleDemoLogin = () => {
    login(true); // Instant demo entry to marketplace
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171717]/85 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-[#FFFDF5] border-3 border-[#171717] brut-shadow-lg overflow-hidden">
        
        {/* Header */}
        <div className="p-4 bg-[#171717] text-white flex items-center justify-between border-b-2 border-[#171717]">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#FFD43B] text-[#171717] font-black flex items-center justify-center text-xs">
              R
            </div>
            <span className="text-xs font-black uppercase tracking-wider text-[#FFD43B]">
              {authModalMode === 'login' ? 'Welcome to Rent & Returns' : 'Create Your Account'}
            </span>
          </div>
          <button
            onClick={closeAuthModal}
            className="p-1 hover:bg-[#333333] text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dual Role Explanation Banner */}
        <div className="p-3 bg-[#FFF8DB] border-b-2 border-[#171717] flex items-center gap-3">
          <div className="w-7 h-7 bg-[#171717] text-[#FFD43B] flex items-center justify-center font-bold text-xs shrink-0">
            ★
          </div>
          <p className="text-[11px] font-bold text-[#171717] leading-tight">
            Log in once to access the <strong>Amazon-Style Marketplace</strong>. 
            Borrow items or list your own gear with the same account.
          </p>
        </div>

        <div className="p-6 space-y-4">
          
          {/* Quick 1-Click Demo Login Button (Top Highlight) */}
          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full brut-button py-3 px-4 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4 fill-[#171717]" />
            <span>1-Click Demo Login &amp; Enter Marketplace</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </button>

          <div className="flex items-center gap-3 my-2">
            <div className="h-[1px] bg-[#E8E4D8] flex-1"></div>
            <span className="text-[10px] uppercase font-bold text-[#777777]">or log in with credentials</span>
            <div className="h-[1px] bg-[#E8E4D8] flex-1"></div>
          </div>

          {/* Form Body */}
          <form onSubmit={handleSubmit} className="space-y-3">
            
            {authModalMode === 'signup' && (
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#171717] mb-1">
                  Full Legal Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#777777]" />
                  <input
                    type="text"
                    required
                    placeholder="Devika Krishnan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-white border border-[#171717] text-xs font-semibold text-[#171717] focus:outline-none focus:ring-2 focus:ring-[#FFD43B]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-[#171717] mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#777777]" />
                <input
                  type="email"
                  required
                  placeholder="devika.k@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-[#171717] text-xs font-semibold text-[#171717] focus:outline-none focus:ring-2 focus:ring-[#FFD43B]"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-black uppercase tracking-wider text-[#171717]">
                  Password
                </label>
                {authModalMode === 'login' && (
                  <button type="button" className="text-[10px] text-[#777777] hover:underline font-bold">
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#777777]" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-[#171717] text-xs font-semibold text-[#171717] focus:outline-none focus:ring-2 focus:ring-[#FFD43B]"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2.5 bg-[#171717] text-white hover:bg-[#262626] font-bold text-xs uppercase tracking-wider border-2 border-[#171717] flex items-center justify-center gap-2 mt-2"
            >
              <span>{authModalMode === 'login' ? 'Sign In & Enter Website' : 'Register & Enter Website'}</span>
            </button>
          </form>

          {/* Google Sign In */}
          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full py-2 bg-white hover:bg-neutral-50 text-[#171717] font-bold text-xs border border-[#171717] flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Switch mode */}
          <div className="pt-2 text-center border-t border-[#E8E4D8]">
            {authModalMode === 'login' ? (
              <p className="text-xs text-[#777777]">
                New to Rent &amp; Returns?{' '}
                <button
                  type="button"
                  onClick={() => openAuthModal('signup')}
                  className="font-bold text-[#171717] hover:underline"
                >
                  Create an account
                </button>
              </p>
            ) : (
              <p className="text-xs text-[#777777]">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="font-bold text-[#171717] hover:underline"
                >
                  Log In
                </button>
              </p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
