'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { AlertTriangle, Loader2, Sparkles, X } from 'lucide-react';
import type { Order } from '@/lib/types';
import { users } from '@/lib/data';
import { isPast } from 'date-fns';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { escalateNotification } from '@/ai/flows/escalate-notifications';
import { useToast } from '@/hooks/use-toast';

const EscalationTool = ({ order }: { order: Order }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ escalate: boolean; reason: string } | null>(null);
  const { toast } = useToast();

  const isOverdue = order.dueAt && isPast(order.dueAt) && order.status !== 'DONE';

  if (!isOverdue) {
    return null;
  }
  
  const designer = users.find(u => u.id === order.assignedDesignerId);

  const handleCheckEscalation = async () => {
    setLoading(true);
    setResult(null);

    if (!order.dueAt || !designer) {
        toast({
            variant: 'destructive',
            title: 'Missing Data',
            description: 'Cannot check escalation without a due date and assigned designer.',
        });
        setLoading(false);
        return;
    }

    try {
      const input = {
        orderId: order.id,
        clientName: order.clientName,
        orderType: order.orderType,
        status: order.status,
        assignedDesigner: designer.id,
        dueAt: order.dueAt.toISOString(),
        daysOverdue: Math.abs(Math.floor((new Date().getTime() - order.dueAt.getTime()) / (1000 * 3600 * 24))),
        designerWorkload: designer.activeOrders,
        historicalResolutionTime: designer.avgCompletionTime,
        notes: order.notes || '',
      };
      const escalationResult = await escalateNotification(input);
      setResult(escalationResult);
    } catch (error) {
      console.error('Escalation check failed:', error);
      toast({
        variant: 'destructive',
        title: 'AI Check Failed',
        description: 'Could not get an escalation recommendation.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-destructive/10 border-destructive/50">
      <CardHeader>
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-6 w-6 text-destructive flex-shrink-0" />
          <div>
            <CardTitle className="text-destructive">Order Overdue</CardTitle>
            <CardDescription className="text-destructive/80">
              This order requires attention. Use the AI tool to decide on escalation.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Button onClick={handleCheckEscalation} disabled={loading} className="w-full" variant="destructive">
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Check Escalation
        </Button>

        <AlertDialog open={!!result} onOpenChange={() => setResult(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI Escalation Recommendation
              </AlertDialogTitle>
              <AlertDialogDescription>
                {result?.reason}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className={`p-4 rounded-md ${result?.escalate ? 'bg-destructive/10 text-destructive' : 'bg-green-100 text-green-800'}`}>
                <p className="font-bold text-lg">{result?.escalate ? "Recommendation: ESCALATE" : "Recommendation: DO NOT ESCALATE"}</p>
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel>Close</AlertDialogCancel>
              {result?.escalate && <AlertDialogAction>Notify Leads</AlertDialogAction>}
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  );
};

export default EscalationTool;
