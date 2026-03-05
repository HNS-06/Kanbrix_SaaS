import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Dashboard } from './pages/Dashboard';
import { Projects } from './pages/Projects';
import { Kanban } from './pages/Kanban';
import { Auth } from './pages/Auth';
import { MyIssues } from './pages/MyIssues';
import { Team } from './pages/Team';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';

const AppBackground = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    <div className="absolute -top-40 -left-32 w-[600px] h-[600px] rounded-full opacity-30"
      style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 65%)', animation: 'blob 20s infinite alternate ease-in-out' }} />
    <div className="absolute top-1/3 -right-32 w-[500px] h-[500px] rounded-full opacity-25"
      style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 65%)', animation: 'blob 16s 2s infinite alternate-reverse ease-in-out' }} />
    <div className="absolute -bottom-40 left-1/4 w-[700px] h-[700px] rounded-full opacity-20"
      style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 65%)', animation: 'blob 24s 4s infinite alternate ease-in-out' }} />
    <div className="absolute inset-0 opacity-[0.02]"
      style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '44px 44px' }} />
  </div>
);

const AppShell = () => {
  const { isAuthenticated, loading } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0c0e16' }}>
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          </div>
          <p className="text-xs text-slate-400">Loading…</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return <Auth />;

  return (
    <div className="relative flex min-h-screen overflow-hidden" style={{ background: '#0c0e16', color: '#e2e8f0' }}>
      <AppBackground />
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className="flex flex-col flex-1 min-h-screen relative z-10 lg:ml-[240px]">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto overflow-x-hidden min-w-0 relative">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/issues" element={<MyIssues />} />
            <Route path="/sprints" element={<Kanban />} />
            <Route path="/team" element={<Team />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/login" element={<Navigate to="/" replace />} />
            <Route path="*" element={
              <div className="flex flex-col items-center justify-center h-64 gap-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
                  <div className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#6366f1', borderTopColor: 'transparent' }} />
                </div>
                <p className="text-slate-400 text-sm font-medium">Coming soon…</p>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppShell />
      </Router>
    </AuthProvider>
  );
}

export default App;
