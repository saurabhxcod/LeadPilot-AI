import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { notificationsApi, sheetsApi } from '../services/api';
import {
  LayoutDashboard,
  Columns,
  MessageSquare,
  LogOut,
  Bell,
  RefreshCw,
  Sparkles,
  Check
} from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);

  // Fetch notifications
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
      // Poll notifications every 15 seconds
      const interval = setInterval(fetchNotifications, 15000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const handleSync = async () => {
    setSyncing(true);
    setSyncStatus(null);
    try {
      const result = await sheetsApi.sync();
      setSyncStatus(`Synced! Imported ${result.imported_leads}, Exported ${result.exported_leads}.`);
      fetchNotifications();
      // Auto-reload current route if it is leads or dashboard to reflect changes
      if (location.pathname === '/' || location.pathname === '/kanban') {
        window.location.reload();
      }
    } catch (err) {
      setSyncStatus('Sync failed. Check API config.');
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

  const activeClass = (path: string) =>
    location.pathname === path
      ? 'bg-primary/10 text-primary border-r-2 border-primary font-semibold'
      : 'text-text-muted hover:bg-white/[0.02] hover:text-white';

  const unreadCount = notifications.filter((n) => n.status === 'Unread').length;

  return (
    <div className="min-h-screen flex bg-background text-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-card flex flex-col justify-between shrink-0">
        <div>
          {/* Logo */}
          <div className="p-6 border-b border-white/5 flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="font-extrabold text-xl tracking-wide">
              LeadPilot <span className="gradient-text">AI</span>
            </span>
          </div>

          {/* Navigation links */}
          <nav className="mt-6 space-y-1">
            <Link
              to="/"
              className={`flex items-center gap-3 px-6 py-4 text-sm transition-all ${activeClass('/')}`}
            >
              <LayoutDashboard className="h-5 w-5" />
              Analytics Dashboard
            </Link>
            <Link
              to="/kanban"
              className={`flex items-center gap-3 px-6 py-4 text-sm transition-all ${activeClass('/kanban')}`}
            >
              <Columns className="h-5 w-5" />
              Kanban Pipeline
            </Link>
            <Link
              to="/templates"
              className={`flex items-center gap-3 px-6 py-4 text-sm transition-all ${activeClass('/templates')}`}
            >
              <MessageSquare className="h-5 w-5" />
              WhatsApp Center
            </Link>
          </nav>
        </div>

        {/* User profile section */}
        <div className="p-4 border-t border-white/5 bg-black/10">
          <div className="flex items-center justify-between mb-4">
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate text-white">{user?.name}</p>
              <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 ${
                user?.role === 'Admin' ? 'bg-primary/20 text-primary border border-primary/25' : 'bg-secondary/20 text-secondary border border-secondary/25'
              }`}>
                {user?.role}
              </span>
            </div>
            <button
              onClick={logout}
              title="Logout"
              className="p-2 rounded-lg text-text-muted hover:text-danger hover:bg-danger/10 transition-all cursor-pointer"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-white/5 bg-card/50 backdrop-blur-md flex items-center justify-between px-8 z-20">
          <div>
            <h1 className="text-lg font-bold text-white tracking-wide">
              {location.pathname === '/' && 'Analytics Dashboard'}
              {location.pathname === '/kanban' && 'Lead Status Pipeline'}
              {location.pathname === '/templates' && 'WhatsApp Campaign Center'}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Sync Status Alert */}
            {syncStatus && (
              <span className="text-xs text-secondary font-medium animate-pulse">
                {syncStatus}
              </span>
            )}

            {/* Google Sheets Sync Trigger */}
            <button
              onClick={handleSync}
              disabled={syncing}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 hover:border-primary text-xs font-semibold hover:text-primary transition-all disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-4 w-4 ${syncing ? 'animate-spin' : ''}`} />
              {syncing ? 'Syncing...' : 'Sync Sheets'}
            </button>

            {/* Notification Center */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-lg hover:bg-white/[0.03] text-text-muted hover:text-white transition-all relative cursor-pointer"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-danger rounded-full ring-2 ring-card animate-pulse" />
                )}
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 rounded-xl border border-white/10 bg-[#161f31] shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
                    <span className="font-bold text-sm">Notifications</span>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllAsRead}
                        className="text-xs text-primary hover:underline font-semibold cursor-pointer"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-60 overflow-y-auto space-y-2">
                    {notifications.length === 0 ? (
                      <div className="text-center py-6 text-xs text-text-muted">
                        No notifications yet.
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`p-3 rounded-lg border text-xs relative ${
                            n.status === 'Unread'
                              ? 'bg-primary/5 border-primary/20 text-white'
                              : 'bg-white/[0.01] border-white/5 text-text-muted'
                          }`}
                        >
                          <p className="font-semibold mb-1 pr-4">{n.title}</p>
                          <p className="leading-normal">{n.message}</p>
                          <span className="text-[10px] text-text-muted mt-2 block">
                            {new Date(n.created_at).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                          {n.status === 'Unread' && (
                            <button
                              onClick={(e) => handleMarkSingleRead(n.id, e)}
                              className="absolute top-2 right-2 text-text-muted hover:text-success cursor-pointer"
                              title="Mark read"
                            >
                              <Check className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content container */}
        <main className="flex-1 overflow-y-auto p-8 relative">
          {children}
        </main>
      </div>
    </div>
  );
};
export default Layout;
