import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Kanban } from './pages/Kanban';
import { WhatsAppTemplates } from './pages/WhatsAppTemplates';
<<<<<<< HEAD
import TeamManagement from './pages/TeamManagement';

// ── Premium Loading Spinner ──────────────────────────────────
const Loader: React.FC = () => (
  <div
    className="min-h-screen flex flex-col items-center justify-center gap-6"
    style={{ background: 'var(--bg-app)' }}
  >
    {/* Animated logo mark */}
    <div className="relative w-16 h-16 animate-float">
      <div
        className="absolute inset-0 rounded-2xl opacity-30 blur-md"
        style={{ background: 'linear-gradient(135deg, #DAA464, #DEC384)' }}
      />
      <div
        className="absolute inset-0 rounded-2xl flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #DAA464, #DEC384)' }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1a1000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          <path d="M20 3v4" />
          <path d="M22 5h-4" />
        </svg>
      </div>
    </div>

    {/* Loading text */}
    <div className="text-center">
      <div className="text-[15px] font-semibold text-white mb-1">LeadPilot AI</div>
      <div className="text-[12px]" style={{ color: 'rgba(255,255,255,0.40)' }}>
        Initializing workspace…
      </div>
    </div>

    {/* Progress bar */}
    <div
      className="w-48 h-1 rounded-full overflow-hidden"
      style={{ background: 'rgba(255,255,255,0.08)' }}
    >
      <div
        className="h-full rounded-full"
        style={{
          background: 'linear-gradient(90deg, #DAA464, #E8DDB4)',
          animation: 'shimmer 1.5s infinite',
          backgroundSize: '200% 100%',
          width: '60%',
        }}
      />
    </div>
  </div>
);

// ── Protected Route Guard ────────────────────────────────────
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Loader />;
  if (!user) return <Navigate to="/login" replace />;
  return <Layout>{children}</Layout>;
};

// ── Admin-Only Route Guard ────────────────────────────────────
const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Loader />;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'Admin') return <Navigate to="/" replace />;
  return <Layout>{children}</Layout>;
};

// ── App ──────────────────────────────────────────────────────
export const App: React.FC = () => (
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/login"    element={<Login />}    />
        <Route path="/register" element={<Register />} />

        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/kanban" element={<ProtectedRoute><Kanban /></ProtectedRoute>} />
        <Route path="/templates" element={<ProtectedRoute><WhatsAppTemplates /></ProtectedRoute>} />
        <Route path="/team" element={<AdminRoute><TeamManagement /></AdminRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);

=======

// Protected Route Guard
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-white">
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-t-4 border-b-4 border-primary animate-spin" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-bold tracking-widest text-primary uppercase animate-pulse">
            Syncing
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Layout>{children}</Layout>;
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/kanban"
            element={
              <ProtectedRoute>
                <Kanban />
              </ProtectedRoute>
            }
          />
          <Route
            path="/templates"
            element={
              <ProtectedRoute>
                <WhatsAppTemplates />
              </ProtectedRoute>
            }
          />

          {/* Fallback to Dashboard */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};
>>>>>>> origin/main
export default App;
