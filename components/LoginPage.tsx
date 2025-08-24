
import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: () => void;
}

const XLogo: React.FC = () => (
  <svg viewBox="0 0 1200 1227" fill="currentColor" className="w-8 h-8">
    <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z" />
  </svg>
);

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLoginClick = () => {
    setIsLoggingIn(true);
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-x-darker">
      <div className="text-center p-8 max-w-md w-full">
        <div className="flex justify-center mb-6">
          <XLogo />
        </div>
        <h1 className="text-4xl font-bold mb-2">Dark History Cleaner</h1>
        <p className="text-x-light-gray mb-8">
          Log in to find, select, and delete your old posts from X.
        </p>
        <button
          onClick={handleLoginClick}
          disabled={isLoggingIn}
          className="bg-x-blue text-white font-bold py-3 px-6 rounded-full w-full flex items-center justify-center transition-opacity duration-300 hover:opacity-90 disabled:opacity-50 disabled:cursor-wait"
        >
          {isLoggingIn ? (
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <XLogo />
          )}
          <span className="ml-3">{isLoggingIn ? 'Redirecting...' : 'Login with X'}</span>
        </button>
        <div className="mt-8 text-xs text-x-dark-gray text-center max-w-xs mx-auto">
            <h2 className="font-bold mb-2">How it works:</h2>
            <p>
                In a real app, this button would redirect you to X for authorization.
                Since this is a demo, it uses mock data to simulate the experience without needing a real account or backend server.
            </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
