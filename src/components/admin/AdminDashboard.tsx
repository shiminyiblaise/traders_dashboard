import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const AdminDashboard: React.FC = () => {
  const stats = [
    { title: 'Total Users', value: '1,247', change: '+12%', color: 'text-blue-600' },
    { title: 'Active Trades', value: '89', change: '+5%', color: 'text-green-600' },
    { title: 'Completed Trades', value: '2,156', change: '+18%', color: 'text-purple-600' },
    { title: 'Total Revenue', value: '$45,892', change: '+24%', color: 'text-orange-600' },
  ];

  const recentActivities = [
    { user: 'John Doe', action: 'Created new trade request', time: '2 mins ago', avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163630138_54f13460.webp' },
    { user: 'Sarah Wilson', action: 'Completed USD to EUR trade', time: '5 mins ago', avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163632568_dabb3fe9.webp' },
    { user: 'Mike Johnson', action: 'Registered new account', time: '12 mins ago', avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163634675_bdb4ea78.webp' },
    { user: 'Emma Davis', action: 'Updated profile information', time: '18 mins ago', avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163636737_1fef9865.webp' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <Badge variant="secondary" className="px-3 py-1">
          Live Data
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
                <span className={`text-sm font-medium ${stat.color}`}>
                  {stat.change}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={activity.avatar} />
                    <AvatarFallback>{activity.user[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {activity.user}
                    </p>
                    <p className="text-sm text-gray-500 truncate">
                      {activity.action}
                    </p>
                  </div>
                  <span className="text-xs text-gray-400">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Server Status</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  Online
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Database</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  Connected
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Email Service</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  Active
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Last Backup</span>
                <span className="text-sm text-gray-900">2 hours ago</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;