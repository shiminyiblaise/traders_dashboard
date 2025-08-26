import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

interface AdminSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  notificationCount: number;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ 
  activeSection, 
  onSectionChange, 
  notificationCount 
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'trades', label: 'Trade Management', icon: '💱' },
    { id: 'users', label: 'User Management', icon: '👥' },
    { id: 'notifications', label: 'Notifications', icon: '🔔', badge: notificationCount },
    { id: 'activities', label: 'User Activities', icon: '📈' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    window.location.reload();
  };

  return (
    <div className="w-64 bg-gray-900 text-white h-screen flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src="https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163607611_713ac046.webp" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold">Admin Panel</h3>
            <p className="text-sm text-gray-400">Trading Platform</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <Button
                variant={activeSection === item.id ? 'secondary' : 'ghost'}
                className="w-full justify-start text-left"
                onClick={() => onSectionChange(item.id)}
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
                {item.badge && item.badge > 0 && (
                  <Badge variant="destructive" className="ml-auto">
                    {item.badge}
                  </Badge>
                )}
              </Button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-700">
        <Button variant="outline" className="w-full" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </div>
  );
};

export default AdminSidebar;