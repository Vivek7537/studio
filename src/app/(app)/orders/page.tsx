import React from 'react';
import PageHeader from '@/components/page-header';
import OrdersTable from '@/components/orders/orders-table';
import { orders, users } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { File } from 'lucide-react';

const OrdersPage = () => {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Orders" description="Manage and track all customer orders.">
        <Button size="sm" variant="outline" className="h-8 gap-1">
          <File className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            Export
          </span>
        </Button>
      </PageHeader>
      <OrdersTable orders={orders} users={users} />
    </div>
  );
};

export default OrdersPage;
