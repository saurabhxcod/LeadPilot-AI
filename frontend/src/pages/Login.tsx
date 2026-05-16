import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const { login }               = useAuth();
  const navigate                = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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
        {/* Background Orbs */}
        <div className="orb w-96 h-96" style={{ background: '#DAA464', top: '-10%', left: '-10%', opacity: 0.12 }} />
        <div className="orb w-96 h-96" style={{ background: '#767F9E', bottom: '-10%', right: '-5%', opacity: 0.10 }} />
        <div className="orb w-64 h-64" style={{ background: '#DEC384', bottom: '20%', left: '15%', opacity: 0.08 }} />

        <div className="relative z-10 text-center px-12 animate-fade-in-up">

          <h1 className="text-h1 font-bold text-white mb-4 tracking-tight">
            LeadPilot <span className="gradient-gold-text">AI</span>
          </h1>
          <p className="text-[17px] leading-relaxed max-w-sm mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
            AI-powered WhatsApp CRM & lead automation that converts conversations into customers.
          </p>

          {/* Feature Pills */}
          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            {['AI Lead Scoring', 'Kanban Pipeline', 'WhatsApp Campaigns', 'Team Management'].map((f) => (
              <span
                key={f}
                className="px-4 py-2 rounded-full text-[13px] font-medium"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  color: 'rgba(255,255,255,0.70)',
                }}
              >
                {f}
              </span>
            ))}
          </div>

          {/* Testimonial block */}
          <div
            className="mt-12 p-6 rounded-2xl text-left max-w-sm mx-auto"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <p className="text-[14px] leading-relaxed italic" style={{ color: 'rgba(255,255,255,0.60)' }}>
              "LeadPilot AI transformed how we handle 500+ leads per week. Our close rate jumped 40%."
            </p>
            <div className="mt-3 flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold"
                style={{ background: 'rgba(218,164,100,0.20)', color: '#DAA464' }}
              >
                RS
              </div>
              <div>
                <div className="text-[13px] font-semibold text-white">Rahul Sharma</div>
                <div className="text-[11px]" style={{ color: 'rgba(255,255,255,0.40)' }}>VP Sales, TechCorp India</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right Panel (form) ── */}
      <div className="w-full lg:w-[480px] flex items-center justify-center px-8 py-12 relative">
        {/* Mobile orbs */}
        <div className="orb w-72 h-72 lg:hidden" style={{ background: '#DAA464', top: '-5%', right: '-10%', opacity: 0.10 }} />
        <div className="orb w-64 h-64 lg:hidden" style={{ background: '#767F9E', bottom: '-5%', left: '-10%', opacity: 0.08 }} />

        <div className="w-full max-w-[380px] relative z-10">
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
            {/* Logo (mobile) */}
            <div className="lg:hidden mb-8 text-center">
              <h1 className="text-2xl font-bold text-white tracking-tight">
                LeadPilot <span className="gradient-gold-text">AI</span>
              </h1>
            </div>

            {/* Heading */}
            <div className="mb-8">
              <h2 className="text-[26px] font-bold text-white tracking-tight mb-2">Welcome back</h2>
              <p className="text-[14px]" style={{ color: 'rgba(255,255,255,0.45)' }}>
                Sign in to your LeadPilot workspace
              </p>
            </div>

            {/* Error */}
            {error && (
              <div
                className="flex items-start gap-3 p-4 rounded-2xl mb-6 animate-fade-in"
                style={{ background: 'rgba(239,68,68,0.10)', border: '1px solid rgba(239,68,68,0.20)' }}
              >
                <AlertCircle size={18} style={{ color: '#FCA5A5', marginTop: '1px', flexShrink: 0 }} />
                <span className="text-[13px] leading-relaxed" style={{ color: '#FCA5A5' }}>{error}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              {/* Email */}
              <div>
                <label className="text-label mb-2 block">Email address</label>
                <div className="input-icon-wrapper">
                  <Mail size={18} className="input-icon" />
                  <input
                    id="login-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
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
                    id="login-password"
                    type={showPass ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••"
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
              </div>

              {/* Submit */}
              <button
                id="login-submit-btn"
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full pulse-glow-btn"
                style={{ marginTop: '8px', height: '56px', borderRadius: '16px', fontSize: '15px' }}
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                    Authenticating…
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    Sign In
                    <ArrowRight size={18} />
                  </div>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="flex-1 divider" />
              <span className="text-[12px]" style={{ color: 'rgba(255,255,255,0.25)' }}>or</span>
              <div className="flex-1 divider" />
            </div>

            {/* Register link */}
            <div className="text-center">
              <span className="text-[14px]" style={{ color: 'rgba(255,255,255,0.45)' }}>
                Don't have an account?{' '}
              </span>
              <Link
                to="/register"
                className="text-[14px] font-semibold transition-all"
                style={{ color: 'var(--primary)' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.textDecoration = 'underline')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.textDecoration = 'none')}
              >
                Create account
              </Link>
            </div>
          </div>

          {/* Bottom note */}
          <p className="text-center text-[12px] mt-6" style={{ color: 'rgba(255,255,255,0.25)' }}>
            Enterprise-grade security · SOC2 Compliant
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
