import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const NotificationCenter: React.FC = () => {
  const [notifications] = useState([
    {
      id: 1,
      type: 'trade',
      title: 'New Trade Request',
      message: 'John Doe created a new trade request for $1,000 USD to EUR',
      time: '2 minutes ago',
      read: false,
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163630138_54f13460.webp',
      priority: 'high'
    },
    {
      id: 2,
      type: 'user',
      title: 'New User Registration',
      message: 'Mike Johnson registered a new account and is pending verification',
      time: '15 minutes ago',
      read: false,
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163634675_bdb4ea78.webp',
      priority: 'medium'
    },
    {
      id: 3,
      type: 'system',
      title: 'System Maintenance',
      message: 'Scheduled maintenance completed successfully',
      time: '1 hour ago',
      read: true,
      avatar: null,
      priority: 'low'
    },
    {
      id: 4,
      type: 'trade',
      title: 'Trade Completed',
      message: 'Sarah Wilson completed a trade for €850 to USD',
      time: '2 hours ago',
      read: true,
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163632568_dabb3fe9.webp',
      priority: 'medium'
    },
    {
      id: 5,
      type: 'user',
      title: 'Profile Update',
      message: 'Emma Davis updated her profile information',
      time: '3 hours ago',
      read: true,
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163636737_1fef9865.webp',
      priority: 'low'
    },
    {
      id: 6,
      type: 'security',
      title: 'Security Alert',
      message: 'Multiple failed login attempts detected for user alex.brown@email.com',
      time: '4 hours ago',
      read: false,
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163638826_cf552515.webp',
      priority: 'high'
    }
  ]);

  const getTypeIcon = (type: string) => {
    const icons = {
      trade: '💱',
      user: '👤',
      system: '⚙️',
      security: '🔒'
    };
    return icons[type as keyof typeof icons] || '📢';
  };

  const getPriorityBadge = (priority: string) => {
    const colors = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-green-100 text-green-800'
    };
    return <Badge className={colors[priority as keyof typeof colors]}>{priority}</Badge>;
  };

  const filterNotifications = (type: string) => {
    if (type === 'all') return notifications;
    if (type === 'unread') return notifications.filter(n => !n.read);
    return notifications.filter(n => n.type === type);
  };

  const renderNotification = (notification: any) => (
    <Card key={notification.id} className={`mb-4 ${!notification.read ? 'border-blue-200 bg-blue-50' : ''}`}>
      <CardContent className="p-4">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            {notification.avatar ? (
              <Avatar className="h-10 w-10">
                <AvatarImage src={notification.avatar} />
                <AvatarFallback>{notification.title[0]}</AvatarFallback>
              </Avatar>
            ) : (
              <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center text-lg">
                {getTypeIcon(notification.type)}
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-sm font-semibold text-gray-900">{notification.title}</h4>
              <div className="flex items-center space-x-2">
                {getPriorityBadge(notification.priority)}
                {!notification.read && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                )}
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">{notification.time}</span>
              <div className="flex space-x-2">
                {!notification.read && (
                  <Button size="sm" variant="outline" className="h-6 px-2 text-xs">
                    Mark Read
                  </Button>
                )}
                <Button size="sm" variant="outline" className="h-6 px-2 text-xs">
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Notification Center</h1>
        <div className="flex items-center space-x-3">
          <Badge variant="destructive">{unreadCount} Unread</Badge>
          <Button size="sm" variant="outline">
            Mark All Read
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
          <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
          <TabsTrigger value="trade">Trades</TabsTrigger>
          <TabsTrigger value="user">Users</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        {['all', 'unread', 'trade', 'user', 'system', 'security'].map(tab => (
          <TabsContent key={tab} value={tab} className="mt-6">
            <div className="space-y-4">
              {filterNotifications(tab).map(renderNotification)}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default NotificationCenter;