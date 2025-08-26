import React, { useState, useEffect } from 'react';
import AdminLogin from './AdminLogin';
import AdminSidebar from './AdminSidebar';
import AdminDashboard from './AdminDashboard';
import TradeManagement from './TradeManagement';
import UserManagement from './UserManagement';
import NotificationCenter from './NotificationCenter';
import UserActivities from './UserActivities';
import AdminSettings from './AdminSettings';

const AdminMain: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [notificationCount, setNotificationCount] = useState(12);

  useEffect(() => {
    // Check if admin is already authenticated
    const adminAuth = localStorage.getItem('adminAuth');
    if (adminAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (success: boolean) => {
    setIsAuthenticated(success);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'trades':
        return <TradeManagement />;
      case 'users':
        return <UserManagement />;
      case 'notifications':
        return <NotificationCenter />;
      case 'activities':
        return <UserActivities />;
      case 'settings':
        return <AdminSettings />;
      default:
        return <AdminDashboard />;
    }
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <AdminSidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        notificationCount={notificationCount}
      />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminMain;