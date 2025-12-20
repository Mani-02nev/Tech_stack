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
import { auth, loginWithGoogle, logout, onAuthStateChanged, type User } from './services/firebase';
import { useSecurity } from './hooks/useSecurity';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => setUser(u));
  }, []);

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/templates', label: 'Templates', icon: Palette },
    { path: '/builder', label: 'Editor', icon: FileText },
    { path: '/analyzer', label: 'AI Review', icon: Search },
    { path: '/export', label: 'Export', icon: Download },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[60] bg-white/80 backdrop-blur-xl border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 active:scale-95 transition-transform">
              <div className="bg-primary-600 p-2 rounded-2xl shadow-lg shadow-primary-200">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-slate-950 leading-none tracking-tight">KS Resume</span>
                <span className="text-[10px] font-black text-primary-600 uppercase tracking-widest mt-1">Builder AI</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold transition-all ${location.pathname === item.path
                  ? 'text-primary-600 bg-primary-50 shadow-sm'
                  : 'text-slate-500 hover:text-primary-600 hover:bg-slate-50'
                  }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            ))}
            <div className="w-px h-8 bg-slate-200 mx-4" />

            {user ? (
              <div className="flex items-center gap-4 pl-2">
                <Link to="/profile" className="flex items-center gap-3 group">
                  <div className="flex flex-col items-end mr-2">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Signed In</span>
                    <span className="text-xs font-bold text-slate-900 max-w-[150px] truncate group-hover:text-primary-600 transition-colors">{user.displayName}</span>
                  </div>
                  <img src={user.photoURL || ''} alt="" className="w-10 h-10 rounded-full border-2 border-white shadow-md ring-2 ring-slate-100 group-hover:ring-primary-100 transition-all" />
                </Link>
                <button
                  onClick={() => logout()}
                  className="p-2.5 rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => loginWithGoogle()}
                className="flex items-center gap-3 px-6 py-2.5 bg-slate-950 text-white rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 group"
              >
                <LogIn className="w-4 h-4 text-primary-400 group-hover:text-white transition-colors" />
                Sign In
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-4">
            {user && (
              <img src={user.photoURL || ''} alt="" className="w-8 h-8 rounded-full border border-slate-200" />
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 rounded-2xl text-slate-600 bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all"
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
            className="lg:hidden absolute top-24 left-4 right-4 bg-white rounded-[2rem] border border-slate-200 shadow-2xl p-4 space-y-2 z-[70]"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-4 px-6 py-4 rounded-2xl text-base font-bold transition-all ${location.pathname === item.path
                  ? 'text-primary-600 bg-primary-50'
                  : 'text-slate-600 hover:text-primary-600 hover:bg-slate-50'
                  }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            ))}
            <div className="h-px bg-slate-100 my-2" />
            {user ? (
              <button
                onClick={() => { logout(); setIsOpen(false); }}
                className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-base font-bold text-red-500 hover:bg-red-50 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            ) : (
              <button
                onClick={() => { loginWithGoogle(); setIsOpen(false); }}
                className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-base font-bold text-slate-900 hover:bg-slate-50 transition-colors"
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
    <div className="min-h-screen bg-slate-50 selection:bg-primary-100 selection:text-primary-700 flex flex-col">
      <Navigation />
      <main className={`${isBuilder ? 'w-full px-2 md:px-6 pt-24 pb-0' : 'max-w-7xl mx-auto px-4 md:px-8 pt-32 pb-20'} flex-1`}>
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
