import React from 'react';
import { orders, users } from '@/lib/data';
import PageHeader from '@/components/page-header';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  ChevronLeft,
  Upload,
  User,
  Tag,
  Calendar,
  Clock,
  ClipboardList,
} from 'lucide-react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import ActivityLog from '@/components/orders/activity-log';
import EscalationTool from '@/components/orders/escalation-tool';

const OrderDetailsPage = ({ params }: { params: { id: string } }) => {
  const order = orders.find((o) => o.id === params.id);

  if (!order) {
    notFound();
  }

  const leadDesigner = users.find(
    (u) => u.id === order.assignedLeadDesignerId
  );
  const designer = users.find((u) => u.id === order.assignedDesignerId);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title={`Order ${order.id}`}>
        <Button asChild variant="outline" size="sm" className="ml-auto gap-1">
          <Link href="/orders">
            <ChevronLeft className="h-3.5 w-3.5" />
            Back to Orders
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
        <div className="grid auto-rows-max items-start gap-4 lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Order Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div className="grid gap-3">
                  <div className="font-semibold">Client Information</div>
                  <dl className="grid gap-3">
                    <div className="flex items-center justify-between">
                      <dt className="text-muted-foreground">Client</dt>
                      <dd>{order.clientName}</dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-muted-foreground">Country</dt>
                      <dd>{order.clientCountry}</dd>
                    </div>
                  </dl>
                </div>
                <Separator />
                <div className="grid gap-3">
                  <div className="font-semibold">Assignment</div>
                  <dl className="grid gap-3">
                     <div className="flex items-center justify-between">
                      <dt className="text-muted-foreground">Lead Designer</dt>
                      <dd>{leadDesigner?.name || 'Unassigned'}</dd>
                    </div>
                     <div className="flex items-center justify-between">
                      <dt className="text-muted-foreground">Designer</dt>
                      <dd>{designer?.name || 'Unassigned'}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Attachments</CardTitle>
              <CardDescription>
                Reference images uploaded by the client.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {order.attachments.map((att, index) => (
                  <div key={index} className="relative aspect-square">
                    <Image
                      src={att.url}
                      alt={att.name}
                      fill
                      className="rounded-md object-cover"
                      data-ai-hint={att.hint}
                    />
                  </div>
                ))}
                 <Button size="lg" variant="outline" className="aspect-square">
                    <Upload className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
            </CardContent>
          </Card>
           <ActivityLog activityLog={order.activityLog} />
        </div>
        <div className="grid auto-rows-max items-start gap-4 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex items-center gap-2 text-sm">
                <ClipboardList className="h-4 w-4 text-muted-foreground" />
                <span>{order.orderType}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Tag className="h-4 w-4 text-muted-foreground" />
                <Badge variant="outline">{order.status}</Badge>
              </div>
              <Separator />
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Created: {format(order.createdAt, 'MMM d, yyyy')}</span>
              </div>
              {order.dueAt &&
                <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>Due: {format(order.dueAt, 'MMM d, yyyy')}</span>
                </div>
              }
            </CardContent>
          </Card>
          <EscalationTool order={order} />
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsPage;
