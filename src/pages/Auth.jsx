import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User as UserIcon, Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Auth() {
  const { login, register } = useApp();
  const navigate = useNavigate();
  
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    if (!isLogin) {
      if (!name.trim()) {
        setError('Please enter your name.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      register(name, email, password);
    } else {
      login(email, password);
    }
    
    navigate('/dashboard');
  };

  const handleDemoLogin = () => {
    login('demo@career-os.ai', 'password123');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-primary flex flex-col justify-center items-center px-6 py-12 relative noise overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[-100px] left-1/4 h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-100px] right-1/4 h-[400px] w-[400px] rounded-full bg-purple-500/10 blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md">
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white font-bold text-2xl shadow-lg shadow-indigo-500/30">
            C
          </div>
          <h2 className="mt-4 text-3xl font-black tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            CareerOS AI
          </h2>
          <p className="text-xs text-secondary mt-1 uppercase tracking-widest font-semibold">
            Next-Gen Career Accelerator
          </p>
        </div>

        {/* Card Wrapper */}
        <div className="card p-8 bg-secondary/40 border-subtle backdrop-blur-md shadow-2xl relative">
          
          {/* Tab buttons */}
          <div className="flex p-1 rounded-xl bg-primary/60 border border-subtle mb-6 h-10 items-center">
            <button
              onClick={() => { setIsLogin(true); setError(''); }}
              className={`flex-1 rounded-lg py-1 text-xs font-bold transition-all ${
                isLogin ? 'bg-indigo-600 text-white shadow' : 'text-secondary hover:text-primary'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setIsLogin(false); setError(''); }}
              className={`flex-1 rounded-lg py-1 text-xs font-bold transition-all ${
                !isLogin ? 'bg-indigo-600 text-white shadow' : 'text-secondary hover:text-primary'
              }`}
            >
              Register
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {error && (
                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium text-center">
                  {error}
                </div>
              )}

              {!isLogin && (
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-secondary flex items-center gap-1.5">
                    <UserIcon className="h-3.5 w-3.5 text-muted" /> Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Johnson"
                    className="input-field text-xs"
                    required
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-semibold text-secondary flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-muted" /> Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.johnson@email.com"
                  className="input-field text-xs"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-secondary flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-muted" /> Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field text-xs"
                  required
                />
              </div>

              {!isLogin && (
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-secondary flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-muted" /> Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field text-xs"
                    required
                  />
                </div>
              )}

              <button
                type="submit"
                className="btn-primary w-full justify-center py-2.5 mt-2 font-bold text-xs"
              >
                <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.form>
          </AnimatePresence>

          {isLogin && (
            <div className="mt-4 pt-4 border-t border-subtle flex flex-col items-center">
              <span className="text-[10px] text-muted font-bold uppercase tracking-wider mb-2">Or for testing</span>
              <button
                onClick={handleDemoLogin}
                className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-500/5 hover:bg-indigo-500/10 text-indigo-400 border border-indigo-500/10 transition-all text-xs font-bold w-full"
              >
                <Sparkles className="h-4 w-4 animate-pulse" />
                <span>One-Click Demo Login</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
