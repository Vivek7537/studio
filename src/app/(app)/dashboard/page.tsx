import React from 'react';
import {
  Package,
  Clock,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { StatCardData } from '@/lib/types';
import StatCard from '@/components/dashboard/stat-card';
import PageHeader from '@/components/page-header';
import PerformanceCharts from '@/components/dashboard/performance-charts';
import RecentOrdersTable from '@/components/dashboard/recent-orders-table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const statCards: StatCardData[] = [
  {
    title: 'Total Orders',
    value: '7',
    icon: Package,
    change: '+2 from last week',
    changeType: 'increase',
  },
  {
    title: 'Due Today',
    value: '1',
    icon: Clock,
  },
  {
    title: 'Overdue',
    value: '2',
    icon: AlertTriangle,
    change: '+1 from yesterday',
    changeType: 'increase',
  },
  {
    title: 'Done This Week',
    value: '1',
    icon: CheckCircle2,
    change: '-3 from last week',
    changeType: 'decrease',
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Dashboard" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
           <PerformanceCharts />
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>A quick look at the latest orders.</CardDescription>
            </CardHeader>
            <CardContent>
                <RecentOrdersTable />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
