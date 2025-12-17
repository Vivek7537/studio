import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCardData } from '@/lib/types';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const StatCard = ({
  title,
  value,
  icon: Icon,
  change,
  changeType,
}: StatCardData) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <p
            className={cn('text-xs text-muted-foreground flex items-center gap-1', {
              'text-green-600': changeType === 'increase',
              'text-red-600': changeType === 'decrease',
            })}
          >
            {changeType === 'increase' && <ArrowUp className="h-3 w-3" />}
            {changeType === 'decrease' && <ArrowDown className="h-3 w-3" />}
            {change}
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;
