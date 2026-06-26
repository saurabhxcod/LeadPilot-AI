import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
<<<<<<< HEAD
import { User, Mail, Lock, Briefcase, Eye, EyeOff, AlertCircle, ArrowRight, Shield } from 'lucide-react';

export const Register: React.FC = () => {
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole]         = useState('Sales Executive');
  const [showPass, setShowPass] = useState(false);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const { signup }              = useAuth();
  const navigate                = useNavigate();
=======
import { User, Mail, KeyRound, Briefcase, Sparkles, AlertCircle } from 'lucide-react';

export const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Sales Executive');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();
>>>>>>> origin/main

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signup(name, email, password, role);
      navigate('/');
    } catch (err: any) {
<<<<<<< HEAD
      setError(err.response?.data?.detail || 'Failed to create account. Email may already be in use.');
=======
      setError(err.response?.data?.detail || 'Failed to create account. Email may be taken.');
>>>>>>> origin/main
    } finally {
      setLoading(false);
    }
  };

<<<<<<< HEAD
  const strengthScore = (() => {
    let s = 0;
    if (password.length >= 8) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  })();

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strengthScore];
  const strengthColor = ['', '#EF4444', '#F59E0B', '#DEC384', '#22C55E'][strengthScore];

  return (
    <div
      className="min-h-screen flex overflow-hidden"
      style={{ background: 'var(--bg-app)' }}
    >
      {/* ── Left Panel (decorative) ── */}
      <div
        className="hidden lg:flex flex-1 flex-col items-center justify-center relative overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.02)', borderRight: '1px solid rgba(255,255,255,0.07)' }}
      >
        <div className="orb w-96 h-96" style={{ background: '#DEC384', top: '-15%', right: '-5%', opacity: 0.10 }} />
        <div className="orb w-80 h-80" style={{ background: '#767F9E', bottom: '-10%', left: '-5%', opacity: 0.09 }} />

        <div className="relative z-10 text-center px-12 animate-fade-in-up">

          <h1 className="text-h1 font-bold text-white mb-4 tracking-tight">
            Join LeadPilot <span className="gradient-gold-text">AI</span>
          </h1>
          <p className="text-[17px] leading-relaxed max-w-sm mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Set up your workspace in seconds and start converting leads at scale.
          </p>

          {/* Steps */}
          <div className="mt-12 space-y-4 text-left max-w-xs mx-auto">
            {[
              { num: '01', text: 'Create your account' },
              { num: '02', text: 'Import or add your leads' },
              { num: '03', text: 'Launch WhatsApp campaigns' },
              { num: '04', text: 'Track pipeline in real-time' },
            ].map((s, i) => (
              <div key={s.num} className="flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-[12px] font-bold shrink-0"
                  style={{ background: 'rgba(218,164,100,0.15)', color: 'var(--primary)', border: '1px solid rgba(218,164,100,0.20)' }}
                >
                  {s.num}
                </div>
                <span className="text-[14px] font-medium" style={{ color: 'rgba(255,255,255,0.65)' }}>{s.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right Panel (form) ── */}
      <div className="w-full lg:w-[520px] flex items-center justify-center px-8 py-10 relative">
        <div className="orb w-72 h-72 lg:hidden" style={{ background: '#DEC384', top: '-5%', right: '-10%', opacity: 0.10 }} />

        <div className="w-full max-w-[400px] relative z-10">
          {/* Form card */}
          <div
            className="w-full animate-scale-in"
            style={{
              background: 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(32px)',
              WebkitBackdropFilter: 'blur(32px)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '28px',
              padding: '40px 36px 36px',
              boxShadow: '0 24px 80px rgba(0,0,0,0.30)',
            }}
          >
            {/* Mobile Logo */}
            <div className="lg:hidden mb-8 text-center">
              <h1 className="text-2xl font-bold text-white tracking-tight">
                LeadPilot <span className="gradient-gold-text">AI</span>
              </h1>
            </div>

            {/* Heading */}
            <div className="mb-7">
              <h2 className="text-[26px] font-bold text-white tracking-tight mb-2">Create account</h2>
              <p className="text-[14px]" style={{ color: 'rgba(255,255,255,0.45)' }}>
                Start your free LeadPilot workspace today
              </p>
            </div>

            {/* Error */}
            {error && (
              <div
                className="flex items-start gap-3 p-4 rounded-2xl mb-5 animate-fade-in"
                style={{ background: 'rgba(239,68,68,0.10)', border: '1px solid rgba(239,68,68,0.20)' }}
              >
                <AlertCircle size={18} style={{ color: '#FCA5A5', marginTop: '1px', flexShrink: 0 }} />
                <span className="text-[13px] leading-relaxed" style={{ color: '#FCA5A5' }}>{error}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

              {/* Name */}
              <div>
                <label className="text-label mb-2 block">Full name</label>
                <div className="input-icon-wrapper">
                  <User size={18} className="input-icon" />
                  <input
                    id="register-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rahul Sharma"
                    className="input-field"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="text-label mb-2 block">Work email</label>
                <div className="input-icon-wrapper">
                  <Mail size={18} className="input-icon" />
                  <input
                    id="register-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rahul@company.com"
                    className="input-field"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="text-label mb-2 block">Password</label>
                <div className="input-icon-wrapper" style={{ position: 'relative' }}>
                  <Lock size={18} className="input-icon" />
                  <input
                    id="register-password"
                    type={showPass ? 'text' : 'password'}
                    required
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    className="input-field"
                    style={{ paddingRight: '48px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    style={{
                      position: 'absolute',
                      right: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      color: '#000000',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = '0.7')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = '1')}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {/* Password strength bar */}
                {password.length > 0 && (
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex-1 flex gap-1">
                      {[1, 2, 3, 4].map((n) => (
                        <div
                          key={n}
                          className="h-1 flex-1 rounded-full transition-all duration-300"
                          style={{ background: n <= strengthScore ? strengthColor : 'rgba(255,255,255,0.10)' }}
                        />
                      ))}
                    </div>
                    {strengthLabel && (
                      <span className="text-[11px] font-semibold" style={{ color: strengthColor }}>
                        {strengthLabel}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Role */}
              <div>
                <label className="text-label mb-2 block">Your role</label>
                <div className="input-icon-wrapper" style={{ position: 'relative' }}>
                  <Briefcase size={18} className="input-icon" />
                  <select
                    id="register-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="select-field"
                    style={{ paddingLeft: '48px' }}
                  >
                    <option value="Sales Executive">Sales Executive</option>
                    <option value="Admin">Admin Manager</option>
                  </select>
                  <div
                    className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: 'rgba(255,255,255,0.35)' }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                  </div>
                </div>
                <div
                  className="flex items-center gap-2 mt-2 px-3 py-2 rounded-xl text-[12px]"
                  style={{ background: 'rgba(218,164,100,0.06)', color: 'rgba(218,164,100,0.70)' }}
                >
                  <Shield size={12} />
                  First account registered is auto-promoted to Admin.
                </div>
              </div>

              {/* Submit */}
              <button
                id="register-submit-btn"
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
                style={{ marginTop: '8px', height: '56px', borderRadius: '16px', fontSize: '15px' }}
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                    Creating workspace…
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    Get Started Free
                    <ArrowRight size={18} />
                  </div>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="my-5 flex items-center gap-3">
              <div className="flex-1 divider" />
              <span className="text-[12px]" style={{ color: 'rgba(255,255,255,0.25)' }}>or</span>
              <div className="flex-1 divider" />
            </div>

            {/* Login Link */}
            <div className="text-center">
              <span className="text-[14px]" style={{ color: 'rgba(255,255,255,0.45)' }}>
                Already have an account?{' '}
              </span>
              <Link
                to="/login"
                className="text-[14px] font-semibold transition-all"
                style={{ color: 'var(--primary)' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.textDecoration = 'underline')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.textDecoration = 'none')}
              >
                Sign in
              </Link>
            </div>
          </div>

          <p className="text-center text-[12px] mt-6" style={{ color: 'rgba(255,255,255,0.25)' }}>
            By continuing, you agree to our Terms of Service
          </p>
=======
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Decorative Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md p-8 m-4 rounded-2xl glass-panel relative z-10 border border-white/5 shadow-2xl">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary mb-3 shadow-inner">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white">
            LeadPilot <span className="gradient-text">AI</span>
          </h2>
          <p className="text-sm text-text-muted mt-2">
            AI-Powered WhatsApp CRM & Lead Automation
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-danger/10 border border-danger/20 text-danger text-sm mb-5 animate-pulse">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3.5 h-5 w-5 text-text-muted pointer-events-none" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full pl-10 pr-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 h-5 w-5 text-text-muted pointer-events-none" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@company.com"
                className="w-full pl-10 pr-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-3.5 h-5 w-5 text-text-muted pointer-events-none" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
              Select Role
            </label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-3.5 h-5 w-5 text-text-muted pointer-events-none" />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#1e273e] border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-sm appearance-none cursor-pointer"
              >
                <option value="Sales Executive">Sales Executive</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
            <p className="text-[10px] text-text-muted mt-1 leading-normal">
              *Note: The very first account registered in the system will automatically be forced as Admin.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-2 bg-gradient-to-r from-primary to-[#8b5cf6] hover:from-[#a855f7] hover:to-[#6366f1] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/45 disabled:opacity-50 text-sm cursor-pointer"
          >
            {loading ? 'Creating Account...' : 'Get Started'}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6 text-xs text-text-muted">
          Already have an account?{' '}
          <Link to="/login" className="text-primary hover:underline font-semibold">
            Sign In
          </Link>
>>>>>>> origin/main
        </div>
      </div>
    </div>
  );
};
<<<<<<< HEAD

=======
>>>>>>> origin/main
export default Register;
