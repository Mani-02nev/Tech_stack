import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import RegistrationPage from './pages/RegistrationPage';
import ConfirmationPage from './pages/ConfirmationPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-950 text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
        </Routes>

        {/* Footer */}
        <footer className="border-t border-white/10 py-8 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-gray-400 text-sm">
                © 2026 Times Tech Learning Platform. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-2">
                Built with React, Vite, Tailwind CSS, and Framer Motion
              </p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
