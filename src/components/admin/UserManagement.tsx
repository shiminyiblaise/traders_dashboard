import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const UserManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const users = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+1-555-0123',
      country: 'United States',
      city: 'New York',
      profession: 'Software Engineer',
      status: 'active',
      verified: true,
      joinDate: '2024-01-10',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163630138_54f13460.webp',
      trades: 15,
      message: 'Looking for reliable trading partners'
    },
    {
      id: 2,
      name: 'Sarah Wilson',
      email: 'sarah.wilson@email.com',
      phone: '+44-20-7946-0958',
      country: 'United Kingdom',
      city: 'London',
      profession: 'Financial Analyst',
      status: 'active',
      verified: true,
      joinDate: '2024-01-08',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163632568_dabb3fe9.webp',
      trades: 23,
      message: ''
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike.johnson@email.com',
      phone: '+1-555-0456',
      country: 'Canada',
      city: 'Toronto',
      profession: 'Business Owner',
      status: 'pending',
      verified: false,
      joinDate: '2024-01-15',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163634675_bdb4ea78.webp',
      trades: 0,
      message: 'New to currency trading'
    },
    {
      id: 4,
      name: 'Emma Davis',
      email: 'emma.davis@email.com',
      phone: '+61-2-9876-5432',
      country: 'Australia',
      city: 'Sydney',
      profession: 'Marketing Manager',
      status: 'suspended',
      verified: true,
      joinDate: '2024-01-05',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163636737_1fef9865.webp',
      trades: 8,
      message: 'Experienced trader'
    }
  ];

  const getStatusBadge = (status: string) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      suspended: 'bg-red-100 text-red-800'
    };
    return <Badge className={colors[status as keyof typeof colors]}>{status}</Badge>;
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
        <div className="flex space-x-2">
          <Badge variant="outline">Total: {users.length}</Badge>
          <Badge variant="outline">Active: {users.filter(u => u.status === 'active').length}</Badge>
          <Badge variant="outline">Pending: {users.filter(u => u.status === 'pending').length}</Badge>
        </div>
      </div>

      <div className="flex space-x-4">
        <div className="flex-1">
          <Input
            placeholder="Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6">
        {filteredUsers.map((user) => (
          <Card key={user.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
                      {getStatusBadge(user.status)}
                      {user.verified && (
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          ✓ Verified
                        </Badge>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                      <div>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Phone:</strong> {user.phone}</p>
                        <p><strong>Location:</strong> {user.city}, {user.country}</p>
                      </div>
                      <div>
                        <p><strong>Profession:</strong> {user.profession}</p>
                        <p><strong>Joined:</strong> {user.joinDate}</p>
                        <p><strong>Total Trades:</strong> {user.trades}</p>
                      </div>
                    </div>
                    {user.message && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-700"><strong>Message:</strong> {user.message}</p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    View Profile
                  </Button>
                  {user.status === 'pending' && (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      Approve
                    </Button>
                  )}
                  {user.status === 'active' && (
                    <Button size="sm" variant="destructive">
                      Suspend
                    </Button>
                  )}
                  {user.status === 'suspended' && (
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      Reactivate
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default UserManagement;