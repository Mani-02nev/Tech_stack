import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import FormPage from './components/FormPage';
import DisplayPage from './components/DisplayPage';
import './App.css';

function App() {
  // Initialize from localStorage or empty array
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('studentDatabase');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever userData changes
  useEffect(() => {
    localStorage.setItem('studentDatabase', JSON.stringify(userData));
  }, [userData]);

  // Listen for delete events
  useEffect(() => {
    const handleDelete = (event) => {
      const index = event.detail;
      setUserData(prev => prev.filter((_, i) => i !== index));
    };

    window.addEventListener('deleteRecord', handleDelete);
    return () => window.removeEventListener('deleteRecord', handleDelete);
  }, []);

  const handleFormSubmit = (data) => {
    // Check if registration number already exists
    const isDuplicate = userData.some(record => record.regno === data.regno);

    if (isDuplicate) {
      return false; // Indicate failure due to duplicate
    }

    setUserData(prev => [...prev, data]);
    return true; // Indicate success
  };

  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<FormPage onSubmit={handleFormSubmit} />} />
          <Route path="/display" element={<DisplayPage userData={userData} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
