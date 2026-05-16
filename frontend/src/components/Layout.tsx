import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { notificationsApi, sheetsApi } from '../services/api';
import {
  LayoutDashboard,
  Columns,
  MessageSquare,
  Users,
  LogOut,
  Bell,
  RefreshCw,
  Check,
  X,
  ChevronRight,
} from 'lucide-react';

interface NavItem {
  to: string;
  icon: React.ReactNode;
  label: string;
  description: string;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  { to: '/',          icon: <LayoutDashboard size={18} />, label: 'Dashboard',       description: 'Analytics & metrics'  },
  { to: '/kanban',    icon: <Columns size={18} />,         label: 'Pipeline',         description: 'Lead status board'    },
  { to: '/templates', icon: <MessageSquare size={18} />,   label: 'WhatsApp Center',  description: 'Campaigns & templates' },
  { to: '/team',      icon: <Users size={18} />,           label: 'Team',             description: 'Manage your roster',   adminOnly: true },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);
  const [syncError, setSyncError] = useState(false);

  const fetchNotifications = async () => {
    try {
      const data = await notificationsApi.getAll();
      setNotifications(data);
    } catch (err) {
      console.error('Failed to load notifications', err);
    }
  };

  useEffect(() => {
    if (user) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 15000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const handleSync = async () => {
    setSyncing(true);
    setSyncStatus(null);
    setSyncError(false);
    try {
      const result = await sheetsApi.sync();
      setSyncStatus(`Synced · ${result.imported_leads} in · ${result.exported_leads} out`);
      setSyncError(false);
      fetchNotifications();
      if (location.pathname === '/' || location.pathname === '/kanban') {
        setTimeout(() => window.location.reload(), 1000);
      }
    } catch {
      setSyncStatus('Sync failed — check config');
      setSyncError(true);
    } finally {
      setSyncing(false);
      setTimeout(() => setSyncStatus(null), 5000);
    }
  };

  const markAllAsRead = async () => {
    try {
      const data = await notificationsApi.markAllRead();
      setNotifications(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkSingleRead = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await notificationsApi.markRead(id);
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const unreadCount = notifications.filter((n) => n.status === 'Unread').length;
  const userInitials = user?.name?.split(' ').map((w: string) => w[0]).join('').toUpperCase().slice(0, 2) || 'U';
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg-app)', padding: '24px', gap: '24px' }}>

      {/* ── Sidebar ── */}
      <aside
        className="w-[260px] shrink-0 flex flex-col"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.07)',
          backdropFilter: 'blur(20px)',
          borderRadius: '16px',
          overflow: 'hidden',
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3" style={{ padding: '29px 29px 29px 21px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div>
            <div className="font-bold text-white" style={{ fontSize: '34px', letterSpacing: '0.8px', lineHeight: '1.15' }}>
              LeadPilot <span className="gradient-gold-text">AI</span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 flex flex-col gap-1 overflow-y-auto">

          {navItems.filter(item => !item.adminOnly || user?.role === 'Admin').map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className="nav-link"
                style={active ? {
                  color: 'var(--primary)',
                  background: 'linear-gradient(135deg, rgba(218,164,100,0.15) 0%, rgba(218,164,100,0.04) 100%)',
                  border: '1px solid rgba(218,164,100,0.20)',
                } : {}}
              >
                <div
                  className="nav-icon"
                  style={active ? { background: 'rgba(218,164,100,0.18)', color: 'var(--primary)' } : { color: 'rgba(255,255,255,0.45)' }}
                >
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{item.label}</div>
                  {active && (
                    <div className="text-[11px] truncate mt-0.5" style={{ color: 'rgba(218,164,100,0.65)' }}>
                      {item.description}
                    </div>
                  )}
                </div>
                {active && <ChevronRight size={14} style={{ color: 'var(--primary)', opacity: 0.6 }} />}
              </Link>
            );
          })}

          {/* Divider */}
          <div className="mx-5 my-3 divider" />

          {/* Sync Button — Admin only */}
          {user?.role === 'Admin' && (
          <button
            onClick={handleSync}
            disabled={syncing}
            className="nav-link w-full text-left"
            style={{
              margin: '0 12px',
              background: 'transparent',
              border: 'none',
            }}
          >
            <div className="nav-icon" style={{ color: 'rgba(255,255,255,0.45)' }}>
              <RefreshCw size={18} className={syncing ? 'animate-spin' : ''} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{syncing ? 'Syncing…' : 'Sync Sheets'}</div>
              {syncStatus && (
                <div className={`text-[11px] truncate mt-0.5 ${syncError ? 'text-red-400' : 'text-green-400'}`}>
                  {syncStatus}
                </div>
              )}
            </div>
          </button>
          )}
        </nav>

        {/* User Profile */}
        <div
          style={{ padding: '16px 16px 16px 8px', borderTop: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}
        >
          <div className="flex items-center gap-3" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Avatar */}
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: 'bold',
                flexShrink: 0,
                background: 'linear-gradient(135deg, rgba(218,164,100,0.25), rgba(218,164,100,0.10))',
                border: '1px solid rgba(218,164,100,0.25)',
                color: 'var(--primary)',
              }}
            >
              {userInitials}
            </div>
            <div className="flex-1 min-w-0" style={{ flex: 1, minWidth: 0 }}>
              <div className="text-sm font-semibold truncate text-white" style={{ fontSize: '14px', fontWeight: 600, color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 500,
                  padding: '2px 8px',
                  borderRadius: '999px',
                  display: 'inline-block',
                  marginTop: '4px',
                  background: user?.role === 'Admin' ? 'rgba(218,164,100,0.12)' : 'rgba(118,127,158,0.15)',
                  color: user?.role === 'Admin' ? 'var(--primary)' : 'var(--slate)',
                  border: `1px solid ${user?.role === 'Admin' ? 'rgba(218,164,100,0.20)' : 'rgba(118,127,158,0.20)'}`,
                }}
              >
                {user?.role}
              </div>
            </div>
            <button
              onClick={logout}
              title="Logout"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                background: 'transparent',
                border: 'none',
                color: 'rgba(255,255,255,0.30)',
                padding: 0,
                margin: 0,
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.12)';
                (e.currentTarget as HTMLElement).style.color = '#FCA5A5';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
                (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.30)';
              }}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main Panel ── */}
      <div
        className="flex-1 flex flex-col min-w-0"
        style={{
          background: 'rgba(255,255,255,0.015)',
          border: '1px solid rgba(255,255,255,0.05)',
          borderRadius: '0',
        }}
      >

        {/* Header */}
        <header
          className="h-16 flex items-center justify-between shrink-0 z-20"
          style={{
            background: 'rgba(15,17,23,0.80)',
            backdropFilter: 'blur(24px)',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
            paddingLeft: '32px',
            paddingRight: '32px',
          }}
        >
          {/* Page title */}
          <div>
            {navItems.map((item) =>
              isActive(item.to) ? (
                <div key={item.to}>
                  <h1 className="text-[15px] font-medium text-white tracking-tight">{item.label}</h1>
                  <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.40)' }}>
                    {item.description}
                  </p>
                </div>
              ) : null
            )}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Sync status toast */}
            {syncStatus && (
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-[12px] font-medium animate-fade-in"
                style={{
                  background: syncError ? 'rgba(239,68,68,0.12)' : 'rgba(34,197,94,0.12)',
                  border: `1px solid ${syncError ? 'rgba(239,68,68,0.20)' : 'rgba(34,197,94,0.20)'}`,
                  color: syncError ? '#FCA5A5' : '#4ADE80',
                }}
              >
                {syncStatus}
              </div>
            )}

            {/* Notification Bell */}
            <div className="relative w-9 h-9 shrink-0">
              <button
                id="notification-bell-btn"
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative w-full h-full rounded-xl flex items-center justify-center transition-all cursor-pointer"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.10)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'; }}
              >
                <Bell size={16} style={{ color: 'rgba(255,255,255,0.70)' }} />
                {unreadCount > 0 && (
                  <span
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold animate-pulse"
                    style={{ background: 'var(--danger)', color: '#fff', border: '2px solid var(--bg-app)' }}
                  >
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <>
                  {/* Backdrop */}
                  <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                  <div
                    className="absolute top-full mt-2 w-[300px] sm:w-80 z-50 animate-scale-in flex flex-col"
                    style={{
                      right: 0,
                      maxHeight: '380px',
                      background: 'rgba(22,26,38,0.95)',
                      backdropFilter: 'blur(32px)',
                      border: '1px solid rgba(218,164,100,0.20)',
                      borderRadius: '20px',
                      boxShadow: '0 24px 64px rgba(0,0,0,0.40)',
                      transformOrigin: 'top right',
                      maxWidth: 'calc(100vw - 32px)',
                      overflow: 'hidden'
                    }}
                  >
                    {/* Header */}
                    <div
                      className="flex items-center justify-end px-5 py-4 shrink-0 relative"
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
                    >
                      <div className="absolute left-1/2 -translate-x-1/2 text-center" style={{ width: 'max-content' }}>
                        <div className="text-sm font-bold text-white">Notifications</div>
                        {unreadCount > 0 && (
                          <div className="text-[11px] mt-0.5" style={{ color: 'var(--primary)' }}>
                            {unreadCount} unread
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 relative z-10">
                        {unreadCount > 0 && (
                          <button
                            onClick={markAllAsRead}
                            className="text-[11px] font-semibold px-3 py-1 rounded-lg cursor-pointer transition-all"
                            style={{ color: 'var(--primary)', background: 'rgba(218,164,100,0.10)' }}
                          >
                            Mark all read
                          </button>
                        )}
                        <button
                          onClick={() => setShowNotifications(false)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer transition-all"
                          style={{ color: 'rgba(255,255,255,0.40)', background: 'rgba(255,255,255,0.05)' }}
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>

                    {/* List */}
                    <div className="p-3 flex-1 overflow-y-auto space-y-2">
                      {notifications.length === 0 ? (
                        <div className="text-center py-8">
                          <Bell size={24} style={{ color: 'rgba(255,255,255,0.15)', margin: '0 auto 8px' }} />
                          <p className="text-[13px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
                            No notifications yet
                          </p>
                        </div>
                      ) : (
                        notifications.map((n) => (
                          <div
                            key={n.id}
                            className={n.status === 'Unread' ? 'notif-unread' : 'notif-read'}
                            style={{ padding: '12px 14px', position: 'relative' }}
                          >
                            <p
                              className="text-[13px] font-semibold mb-1 pr-6"
                              style={{ color: n.status === 'Unread' ? '#fff' : 'rgba(255,255,255,0.60)' }}
                            >
                              {n.title}
                            </p>
                            <p
                              className="text-[12px] leading-relaxed"
                              style={{ color: n.status === 'Unread' ? 'rgba(255,255,255,0.70)' : 'rgba(255,255,255,0.40)' }}
                            >
                              {n.message}
                            </p>
                            <span className="text-[10px] mt-2 block" style={{ color: 'rgba(255,255,255,0.30)' }}>
                              {new Date(n.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                            {n.status === 'Unread' && (
                              <button
                                onClick={(e) => handleMarkSingleRead(n.id, e)}
                                className="absolute top-3 right-3 w-6 h-6 rounded-lg flex items-center justify-center cursor-pointer transition-all"
                                style={{ color: 'rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.06)' }}
                                title="Mark read"
                              >
                                <Check size={12} />
                              </button>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto relative gradient-bg-radial" style={{ padding: '32px' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
