import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { useIsMobile } from '@/hooks/use-mobile';
import AdminMain from './admin/AdminMain';
import UserRegistration from './auth/UserRegistration';
import ForgotPassword from './auth/ForgotPassword';

const AppLayout: React.FC = () => {
  const { sidebarOpen, toggleSidebar } = useAppContext();
  const isMobile = useIsMobile();
  const [currentView, setCurrentView] = useState<'admin' | 'register' | 'forgot' | 'main'>('admin');

  const renderView = () => {
    switch (currentView) {
      case 'admin':
        return <AdminMain />;
      case 'register':
        return <UserRegistration onRegistrationComplete={() => setCurrentView('admin')} />;
      case 'forgot':
        return <ForgotPassword onBackToLogin={() => setCurrentView('admin')} />;
      default:
        return <AdminMain />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderView()}
      
      {/* Navigation buttons for demo purposes */}
      <div className="fixed bottom-4 right-4 flex space-x-2 z-50">
        <button
          onClick={() => setCurrentView('admin')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            currentView === 'admin' 
              ? 'bg-blue-600 text-white' 
              : 'bg-white text-gray-700 border border-gray-300'
          }`}
        >
          Admin
        </button>
        <button
          onClick={() => setCurrentView('register')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            currentView === 'register' 
              ? 'bg-blue-600 text-white' 
              : 'bg-white text-gray-700 border border-gray-300'
          }`}
        >
          Register
        </button>
        <button
          onClick={() => setCurrentView('forgot')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            currentView === 'forgot' 
              ? 'bg-blue-600 text-white' 
              : 'bg-white text-gray-700 border border-gray-300'
          }`}
        >
          Forgot
        </button>
      </div>
    </div>
  );
};

export default AppLayout;
