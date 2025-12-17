import React from 'react';
import { orders as allOrders, users } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { OrderStatus } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';

const statusStyles: Record<OrderStatus, string> = {
  NEW: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
  ASSIGNED: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
  IN_PROGRESS: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
  REVIEW: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
  DONE: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
};


const RecentOrdersTable = () => {
  const recentOrders = allOrders.slice(0, 5);

  return (
    <div className="w-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Client</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Last Update</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {recentOrders.map((order) => {
            const designer = users.find(u => u.id === order.assignedDesignerId);
            return (
              <TableRow key={order.id}>
                <TableCell>
                  <div className="font-medium">{order.clientName}</div>
                  <div className="text-sm text-muted-foreground hidden sm:inline">{order.id}</div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn('border-0 font-semibold', statusStyles[order.status])}>
                    {order.status.replace('_', ' ')}
                  </Badge>
                </TableCell>
                <TableCell>{formatDistanceToNow(order.lastUpdatedAt, { addSuffix: true })}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default RecentOrdersTable;
