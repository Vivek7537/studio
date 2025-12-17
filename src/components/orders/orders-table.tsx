'use client';

import React, { useState, useMemo } from 'react';
import type { Order, User, OrderStatus } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, ArrowUpDown } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import Image from 'next/image';
import { format, formatDistanceToNow, differenceInDays, isPast } from 'date-fns';
import { cn } from '@/lib/utils';
import { Input } from '../ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import Link from 'next/link';

const statusStyles: Record<OrderStatus, string> = {
  NEW: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
  ASSIGNED: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
  IN_PROGRESS: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
  REVIEW: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
  DONE: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
};

const OrdersTable = ({ orders, users }: { orders: Order[]; users: User[] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredOrders = useMemo(() => {
    return orders
      .filter((order) => {
        if (statusFilter !== 'all' && order.status !== statusFilter) {
          return false;
        }
        const search = searchTerm.toLowerCase();
        return (
          order.id.toLowerCase().includes(search) ||
          order.clientName.toLowerCase().includes(search)
        );
      })
      .map(order => {
        const isOverdue = order.dueAt && isPast(order.dueAt) && order.status !== 'DONE';
        return { ...order, isOverdue };
      });
  }, [orders, searchTerm, statusFilter]);

  const getDaysLeft = (dueAt: Date) => {
    const days = differenceInDays(dueAt, new Date());
    if (days > 0) return `${days} days left`;
    if (days === 0) return 'Due today';
    return `${Math.abs(days)} days overdue`;
  };

  return (
    <div>
        <div className="flex items-center gap-4 mb-4">
            <Input 
                placeholder="Search by Order ID or Client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm"
            />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="NEW">New</SelectItem>
                    <SelectItem value="ASSIGNED">Assigned</SelectItem>
                    <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                    <SelectItem value="REVIEW">Review</SelectItem>
                    <SelectItem value="DONE">Done</SelectItem>
                </SelectContent>
            </Select>
        </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only">Image</span>
              </TableHead>
              <TableHead>Order</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Designer</TableHead>
              <TableHead className="hidden md:table-cell">Due</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order) => {
              const designer = users.find(u => u.id === order.assignedDesignerId);
              return (
                <TableRow key={order.id}>
                  <TableCell className="hidden sm:table-cell">
                    {order.attachments.length > 0 ? (
                      <Image
                        alt="Order image"
                        className="aspect-square rounded-md object-cover"
                        height="64"
                        src={order.attachments[0].url}
                        width="64"
                        data-ai-hint={order.attachments[0].hint}
                      />
                    ) : (
                      <div className="h-16 w-16 bg-muted rounded-md flex items-center justify-center text-xs text-muted-foreground">
                        No Image
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="font-medium">
                    <div className="font-bold">{order.clientName}</div>
                    <div className="text-sm text-muted-foreground">{order.id}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("border-0 font-semibold", statusStyles[order.status])}>
                      {order.status.replace('_', ' ')}
                    </Badge>
                     {order.isOverdue && <div className="text-xs text-destructive mt-1">Overdue</div>}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {designer ? designer.name : <span className="text-muted-foreground">Unassigned</span>}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {order.dueAt ? (
                      <>
                        <div>{format(order.dueAt, 'MMM d, yyyy')}</div>
                        <div className="text-sm text-muted-foreground">{getDaysLeft(order.dueAt)}</div>
                      </>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem asChild><Link href={`/orders/${order.id}`}>View Details</Link></DropdownMenuItem>
                        <DropdownMenuItem>Assign Designer</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">Delete Order</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default OrdersTable;
