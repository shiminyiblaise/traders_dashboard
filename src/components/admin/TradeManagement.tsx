import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const TradeManagement: React.FC = () => {
  const [selectedTrade, setSelectedTrade] = useState<any>(null);

  const trades = {
    pending: [
      {
        id: 'T001',
        from: { name: 'John Doe', avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163630138_54f13460.webp', currency: 'USD', amount: 1000 },
        to: { name: 'Sarah Wilson', avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163632568_dabb3fe9.webp', currency: 'EUR', amount: 850 },
        created: '2024-01-15 10:30',
        status: 'pending'
      },
      {
        id: 'T002',
        from: { name: 'Mike Johnson', avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163634675_bdb4ea78.webp', currency: 'GBP', amount: 500 },
        to: { name: 'Emma Davis', avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163636737_1fef9865.webp', currency: 'USD', amount: 625 },
        created: '2024-01-15 11:15',
        status: 'pending'
      }
    ],
    processing: [
      {
        id: 'T003',
        from: { name: 'Alex Brown', avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163638826_cf552515.webp', currency: 'EUR', amount: 750 },
        to: { name: 'Lisa Chen', avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163640763_10138362.webp', currency: 'JPY', amount: 98500 },
        created: '2024-01-15 09:45',
        status: 'processing'
      }
    ],
    complete: [
      {
        id: 'T004',
        from: { name: 'David Wilson', avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163630138_54f13460.webp', currency: 'USD', amount: 2000 },
        to: { name: 'Maria Garcia', avatar: 'https://d64gsuwffb70l.cloudfront.net/68acede1c7e1521dd4656e76_1756163632568_dabb3fe9.webp', currency: 'EUR', amount: 1700 },
        created: '2024-01-14 16:20',
        completed: '2024-01-14 18:45',
        status: 'complete'
      }
    ]
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      complete: 'bg-green-100 text-green-800'
    };
    return <Badge className={colors[status as keyof typeof colors]}>{status}</Badge>;
  };

  const renderTradeCard = (trade: any) => (
    <Card key={trade.id} className="mb-4">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="font-semibold text-gray-900">Trade #{trade.id}</span>
          {getStatusBadge(trade.status)}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={trade.from.avatar} />
              <AvatarFallback>{trade.from.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-sm">{trade.from.name}</p>
              <p className="text-sm text-gray-600">{trade.from.amount} {trade.from.currency}</p>
            </div>
          </div>
          
          <div className="text-center">
            <span className="text-gray-400">→</span>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="font-medium text-sm">{trade.to.name}</p>
              <p className="text-sm text-gray-600">{trade.to.amount} {trade.to.currency}</p>
            </div>
            <Avatar className="h-10 w-10">
              <AvatarImage src={trade.to.avatar} />
              <AvatarFallback>{trade.to.name[0]}</AvatarFallback>
            </Avatar>
          </div>
        </div>
        
        <div className="mt-3 flex justify-between items-center text-xs text-gray-500">
          <span>Created: {trade.created}</span>
          {trade.completed && <span>Completed: {trade.completed}</span>}
        </div>
        
        <div className="mt-3 flex space-x-2">
          <Button size="sm" variant="outline" onClick={() => setSelectedTrade(trade)}>
            View Details
          </Button>
          {trade.status === 'pending' && (
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              Approve
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Trade Management</h1>
        <div className="flex space-x-2">
          <Badge variant="outline">Pending: {trades.pending.length}</Badge>
          <Badge variant="outline">Processing: {trades.processing.length}</Badge>
          <Badge variant="outline">Complete: {trades.complete.length}</Badge>
        </div>
      </div>

      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pending">Pending ({trades.pending.length})</TabsTrigger>
          <TabsTrigger value="processing">Processing ({trades.processing.length})</TabsTrigger>
          <TabsTrigger value="complete">Complete ({trades.complete.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="pending" className="mt-6">
          <div className="space-y-4">
            {trades.pending.map(renderTradeCard)}
          </div>
        </TabsContent>
        
        <TabsContent value="processing" className="mt-6">
          <div className="space-y-4">
            {trades.processing.map(renderTradeCard)}
          </div>
        </TabsContent>
        
        <TabsContent value="complete" className="mt-6">
          <div className="space-y-4">
            {trades.complete.map(renderTradeCard)}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TradeManagement;