import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const UserActivities: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activityFilter, setActivityFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('today');

  const activities = [
    {
      id: 1,
      user: 'John Doe',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163630138_54f13460.webp',
      action: 'Created trade request',
      details: 'USD 1,000 → EUR 850',
      timestamp: '2024-01-15 14:30:25',
      ip: '192.168.1.100',
      device: 'Chrome on Windows',
      type: 'trade'
    },
    {
      id: 2,
      user: 'Sarah Wilson',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163632568_dabb3fe9.webp',
      action: 'Logged in',
      details: 'Successful login',
      timestamp: '2024-01-15 14:25:10',
      ip: '203.0.113.45',
      device: 'Safari on macOS',
      type: 'auth'
    },
    {
      id: 3,
      user: 'Mike Johnson',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163634675_bdb4ea78.webp',
      action: 'Account registration',
      details: 'New user signup',
      timestamp: '2024-01-15 14:20:45',
      ip: '198.51.100.78',
      device: 'Firefox on Ubuntu',
      type: 'account'
    },
    {
      id: 4,
      user: 'Emma Davis',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163636737_1fef9865.webp',
      action: 'Profile updated',
      details: 'Changed phone number',
      timestamp: '2024-01-15 14:15:30',
      ip: '192.0.2.123',
      device: 'Chrome on Android',
      type: 'profile'
    },
    {
      id: 5,
      user: 'Alex Brown',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163638826_cf552515.webp',
      action: 'Trade completed',
      details: 'EUR 750 → JPY 98,500',
      timestamp: '2024-01-15 14:10:15',
      ip: '203.0.113.89',
      device: 'Edge on Windows',
      type: 'trade'
    },
    {
      id: 6,
      user: 'Lisa Chen',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163640763_10138362.webp',
      action: 'Password reset',
      details: 'Requested password reset',
      timestamp: '2024-01-15 14:05:00',
      ip: '198.51.100.234',
      device: 'Chrome on iOS',
      type: 'auth'
    },
    {
      id: 7,
      user: 'David Wilson',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163630138_54f13460.webp',
      action: 'Failed login attempt',
      details: 'Invalid password',
      timestamp: '2024-01-15 14:00:45',
      ip: '192.168.1.200',
      device: 'Chrome on Windows',
      type: 'security'
    }
  ];

  const getTypeBadge = (type: string) => {
    const colors = {
      trade: 'bg-blue-100 text-blue-800',
      auth: 'bg-green-100 text-green-800',
      account: 'bg-purple-100 text-purple-800',
      profile: 'bg-orange-100 text-orange-800',
      security: 'bg-red-100 text-red-800'
    };
    return <Badge className={colors[type as keyof typeof colors]}>{type}</Badge>;
  };

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.action.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = activityFilter === 'all' || activity.type === activityFilter;
    return matchesSearch && matchesType;
  });

  const exportToPDF = () => {
    // Simulate PDF export
    alert('Activity report exported to PDF successfully!');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">User Activities</h1>
        <Button onClick={exportToPDF} className="bg-green-600 hover:bg-green-700">
          📄 Export PDF
        </Button>
      </div>

      <div className="flex space-x-4">
        <div className="flex-1">
          <Input
            placeholder="Search by user or activity..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={activityFilter} onValueChange={setActivityFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Activities</SelectItem>
            <SelectItem value="trade">Trade</SelectItem>
            <SelectItem value="auth">Authentication</SelectItem>
            <SelectItem value="account">Account</SelectItem>
            <SelectItem value="profile">Profile</SelectItem>
            <SelectItem value="security">Security</SelectItem>
          </SelectContent>
        </Select>
        <Select value={dateFilter} onValueChange={setDateFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by date" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="all">All Time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activity Log ({filteredActivities.length} entries)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={activity.avatar} />
                    <AvatarFallback>{activity.user[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center space-x-3 mb-1">
                      <span className="font-medium text-gray-900">{activity.user}</span>
                      {getTypeBadge(activity.type)}
                    </div>
                    <p className="text-sm text-gray-600">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.details}</p>
                  </div>
                </div>
                <div className="text-right text-sm text-gray-500">
                  <p>{activity.timestamp}</p>
                  <p className="text-xs">IP: {activity.ip}</p>
                  <p className="text-xs">{activity.device}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserActivities;