import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, Search, Palette, Download, Menu, X, LogIn, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Dashboard from './pages/Dashboard';
import ResumeBuilder from './pages/ResumeBuilder';
import Analyzer from './pages/Analyzer';
import Templates from './pages/Templates';
import Profile from './pages/Profile';
import Export from './pages/Export';
import { auth, loginWithGoogle, logout, onAuthStateChanged, syncUserProfile, type User } from './services/firebase';
import { useSecurity } from './hooks/useSecurity';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) syncUserProfile(u);
    });
  }, []);

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/templates', label: 'Templates', icon: Palette },
    { path: '/builder', label: 'Editor', icon: FileText },
    { path: '/analyzer', label: 'AI Review', icon: Search },
    { path: '/export', label: 'Export', icon: Download },
  ];

  if (location.pathname === '/builder') return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-[60] glass-card-light border-b border-border-default">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 active:scale-95 transition-transform">
              <div className="bg-gradient-to-br from-gamma-500 to-gamma-600 p-2.5 rounded-2xl shadow-gamma">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-text-primary leading-none tracking-tight">KS Resume</span>
                <span className="text-[10px] font-black text-gamma-500 uppercase tracking-widest mt-1">Builder AI</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold transition-all ${isActive
                    ? 'text-gamma-500 bg-gamma-500/10'
                    : 'text-text-secondary hover:text-gamma-500 hover:bg-dark-hover'
                    }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gamma-500"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
            <div className="w-px h-8 bg-border-light mx-4" />

            {user ? (
              <div className="flex items-center gap-4 pl-2">
                <Link to="/profile" className="flex items-center gap-3 group">
                  <div className="flex flex-col items-end mr-2">
                    <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">Signed In</span>
                    <span className="text-xs font-bold text-text-primary max-w-[150px] truncate group-hover:text-gamma-500 transition-colors">
                      {user.displayName}
                    </span>
                  </div>
                  <img
                    src={user.photoURL || ''}
                    alt=""
                    className="w-10 h-10 rounded-full border-2 border-dark-card shadow-md ring-2 ring-gamma-500/20 group-hover:ring-gamma-500/40 transition-all"
                  />
                </Link>
                <button
                  onClick={() => logout()}
                  className="p-2.5 rounded-xl text-text-muted hover:bg-red-500/10 hover:text-red-400 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => loginWithGoogle()}
                className="flex items-center gap-3 px-6 py-2.5 bg-gamma-500 text-white rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-gamma-600 transition-all shadow-gamma active:scale-95 group"
              >
                <LogIn className="w-4 h-4 group-hover:scale-110 transition-transform" />
                Sign In
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-4">
            {user && (
              <img src={user.photoURL || ''} alt="" className="w-8 h-8 rounded-full border border-gamma-500/30" />
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 rounded-2xl text-text-secondary bg-dark-hover hover:bg-dark-card hover:text-gamma-500 active:scale-95 transition-all"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="lg:hidden absolute top-24 left-4 right-4 glass-card rounded-[2rem] border border-border-default shadow-dark-lg p-4 space-y-2 z-[70]"
          >
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-4 px-6 py-4 rounded-2xl text-base font-bold transition-all ${isActive
                    ? 'text-gamma-500 bg-gamma-500/10'
                    : 'text-text-secondary hover:text-gamma-500 hover:bg-dark-hover'
                    }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              );
            })}
            <div className="h-px bg-border-light my-2" />
            {user ? (
              <button
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-base font-bold text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            ) : (
              <button
                onClick={() => {
                  loginWithGoogle();
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-base font-bold text-text-primary hover:bg-dark-hover transition-colors"
              >
                <LogIn className="w-5 h-5" />
                Sign In with Google
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

import Footer from './components/Footer';

const AppContent = () => {
  useSecurity();
  const location = useLocation();
  const isBuilder = location.pathname === '/builder';

  return (
    <div className="min-h-screen bg-dark-primary selection:bg-gamma-500/20 selection:text-gamma-400 flex flex-col">
      <Navigation />
      <main className={`${isBuilder ? 'w-full px-0 pt-0 pb-0' : 'max-w-7xl mx-auto px-4 md:px-8 pt-32 pb-20'} flex-1`}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/builder" element={<ResumeBuilder />} />
          <Route path="/analyzer" element={<Analyzer />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/export" element={<Export />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
