import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import WasteLogger from './components/WasteLogger';
import Community from './components/Community';
import Education from './components/Education';
import LocalServices from './components/LocalServices';
import AuthModal from './components/AuthModal';
import Hero from './components/Hero';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData: any) => {
    setIsAuthenticated(true);
    setUser(userData);
    setShowAuthModal(false);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCurrentPage('home');
  };

  const renderCurrentPage = () => {
    if (!isAuthenticated && currentPage !== 'home') {
      return <Hero onGetStarted={() => setShowAuthModal(true)} />;
    }

    switch (currentPage) {
      case 'home':
        return <Hero onGetStarted={() => setShowAuthModal(true)} />;
      case 'dashboard':
        return <Dashboard />;
      case 'logger':
        return <WasteLogger />;
      case 'community':
        return <Community />;
      case 'education':
        return <Education />;
      case 'services':
        return <LocalServices />;
      default:
        return <Hero onGetStarted={() => setShowAuthModal(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isAuthenticated={isAuthenticated}
        user={user}
        onLogin={() => setShowAuthModal(true)}
        onLogout={handleLogout}
      />
      
      <main className="pt-16">
        {renderCurrentPage()}
      </main>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
        />
      )}
    </div>
  );
}

export default App;