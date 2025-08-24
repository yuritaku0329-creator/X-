
import React, { useState, useEffect, useCallback } from 'react';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/DashboardPage';
import { type User } from './types';
import { mockCheckLogin, mockLogin, mockLogout } from './services/xApi';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const handleLogin = async () => {
    setIsLoading(true);
    const loggedInUser = await mockLogin();
    setUser(loggedInUser);
    setIsLoading(false);
  };

  const handleLogout = async () => {
    await mockLogout();
    setUser(null);
  };
  
  const checkAuthStatus = useCallback(async () => {
    setIsLoading(true);
    try {
      const loggedInUser = await mockCheckLogin();
      setUser(loggedInUser);
    } catch (error) {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-x-darker flex flex-col items-center justify-center">
        <LoadingSpinner />
        <p className="mt-4 text-x-light-gray">Authenticating...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-x-darker">
      {user ? (
        <DashboardPage user={user} onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  );
};

export default App;
