import React, { useState, useEffect } from 'react';
import { authApi } from '../services/api';
import { UserPlus, Star, Mail, Shield, ArrowRight, Check, AlertCircle } from 'lucide-react';

export const TeamManagement: React.FC = () => {
  const [team, setTeam] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form Invite State
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Sales Executive');
  
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadTeam = async () => {
    try {
      setLoading(true);
      const data = await authApi.getAllUsers();
      setTeam(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTeam();
  }, []);

  const [invitePassword, setInvitePassword] = useState('TempPass123!');

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName || !inviteEmail) return;
    setSubmitting(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      await authApi.createUser({
        name: inviteName,
        email: inviteEmail,
        role: inviteRole,
        password: invitePassword || 'TempPass123!',
      });
      setInviteName('');
      setInviteEmail('');
      setInvitePassword('TempPass123!');
      setSuccessMsg(`${inviteRole} account created for ${inviteEmail}. They can log in immediately.`);
      setTimeout(() => setSuccessMsg(null), 6000);
      // Reload the team roster from backend
      loadTeam();
    } catch (err: any) {
      setErrorMsg(err.response?.data?.detail || 'Failed to create member. Check details and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-white">
      
      {/* Header Banner */}
      <div 
        className="p-6 md:p-8 rounded-[24px] relative overflow-hidden animate-fade-in-up"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div className="orb w-72 h-72" style={{ background: 'var(--primary)', top: '-20%', right: '-10%', opacity: 0.12 }} />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-primary/10 text-primary border border-primary/20">
              Roster management
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Team Operations</h1>
          <p className="text-sm mt-1 max-w-xl" style={{ color: 'rgba(255,255,255,0.50)' }}>
            Monitor executive conversion scores, distribute accounts, and manage roster permissions with enterprise role controls.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Team Members List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-text-muted">
              Executive Roster ({team.length})
            </h2>
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          </div>

          <div 
            className="rounded-[24px] border border-white/5 overflow-hidden backdrop-blur-md"
            style={{ background: 'rgba(255,255,255,0.03)' }}
          >
            {loading ? (
              <div className="p-12 space-y-4">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl skeleton" />
                      <div className="space-y-2">
                        <div className="w-32 h-4 skeleton" />
                        <div className="w-48 h-3 skeleton" />
                      </div>
                    </div>
                    <div className="w-20 h-6 rounded-full skeleton" />
                  </div>
                ))}
              </div>
            ) : team.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.40)' }}>
                  No team members found. Start by sending an invite.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/[0.04]">
                {team.map((member, idx) => {
                  const leadsCount = member.assigned_leads?.length || 0;
                  const scoreRating = leadsCount > 3 ? 'Excellent' : (leadsCount > 0 ? 'Good' : 'Inactive');
                  const initials = member.name.substring(0, 2).toUpperCase();
                  
                  return (
                    <div 
                      key={member.id} 
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300 hover:bg-white/[0.03] animate-fade-in-up"
                      style={{ animationDelay: `${idx * 50}ms` }}
                    >
                      {/* Left Side: Avatar & Identity */}
                      <div className="flex gap-4 items-center">
                        <div 
                          className="h-11 w-11 rounded-2xl flex items-center justify-center font-bold text-sm shrink-0"
                          style={{
                            background: 'linear-gradient(135deg, rgba(218,164,100,0.20), rgba(218,164,100,0.05))',
                            border: '1px solid rgba(218,164,100,0.25)',
                            color: 'var(--primary)',
                          }}
                        >
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-bold text-white text-sm truncate">{member.name}</p>
                            {member.role === 'Admin' && (
                              <Shield size={12} className="text-primary" />
                            )}
                          </div>
                          <p className="text-xs mt-0.5 flex items-center gap-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>
                            <Mail size={13} />
                            <span className="truncate">{member.email}</span>
                          </p>
                        </div>
                      </div>

                      {/* Right Side: Role & Stats */}
                      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 text-xs">
                        <span 
                          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            member.role === 'Admin' 
                              ? 'bg-primary/15 text-primary border border-primary/25' 
                              : 'bg-white/5 text-white/70 border border-white/10'
                          }`}
                        >
                          {member.role}
                        </span>
                        
                        <div className="flex flex-wrap sm:flex-col items-center sm:items-end gap-x-3 gap-y-1">
                          <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.40)' }}>
                            Assigned Leads: <span className="font-bold text-white">{leadsCount}</span>
                          </p>
                          <p className="text-[11px] flex items-center gap-1 font-semibold" style={{ color: 'rgba(255,255,255,0.40)' }}>
                            <Star size={11} className="text-primary fill-primary" />
                            Rating: <span className={scoreRating === 'Excellent' ? 'text-green-400' : 'text-white'}>{scoreRating}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Invite Form */}
        <div className="space-y-4">
          <div className="px-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-text-muted">
              Add Member
            </h2>
          </div>

          <div 
            className="p-6 rounded-[24px] border border-white/5 space-y-6 backdrop-blur-md relative overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.03)' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary/10 text-primary border border-primary/20">
                <UserPlus size={16} />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white">Invite Member</h3>
                <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.40)' }}>Grant access to the platform</p>
              </div>
            </div>

            {/* Notification Messages */}
            {successMsg && (
              <div 
                className="flex items-start gap-2.5 p-4 rounded-2xl animate-fade-in"
                style={{ background: 'rgba(34,197,94,0.10)', border: '1px solid rgba(34,197,94,0.20)' }}
              >
                <Check size={16} className="text-green-400 mt-0.5 shrink-0" />
                <span className="text-xs text-green-300 leading-relaxed">{successMsg}</span>
              </div>
            )}
            {errorMsg && (
              <div 
                className="flex items-start gap-2.5 p-4 rounded-2xl animate-fade-in"
                style={{ background: 'rgba(239,68,68,0.10)', border: '1px solid rgba(239,68,68,0.20)' }}
              >
                <AlertCircle size={16} className="text-red-400 mt-0.5 shrink-0" />
                <span className="text-xs text-red-300 leading-relaxed">{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleInvite} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="text-label mb-2 block">Full Name</label>
                <input
                  type="text"
                  required
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="Neha Gupta"
                  className="input-field"
                  style={{ height: '52px' }}
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-label mb-2 block">Work Email</label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="neha@company.com"
                  className="input-field"
                  style={{ height: '52px' }}
                />
              </div>

              {/* System Role */}
              <div>
                <label className="text-label mb-2 block">System Role</label>
                <div style={{ position: 'relative' }}>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value)}
                    className="select-field"
                    style={{ height: '52px' }}
                  >
                    <option value="Sales Executive">Sales Executive</option>
                    <option value="Admin">Admin Manager</option>
                  </select>
                  <div 
                    className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: 'rgba(255,255,255,0.35)' }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary w-full flex items-center justify-center gap-2"
                style={{ height: '52px', borderRadius: '16px' }}
              >
                {submitting ? (
                  <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                ) : (
                  <>
                    Send Secure Invite
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

      </div>

    </div>
  );
};

export default TeamManagement;
