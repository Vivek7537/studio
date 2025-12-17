'use client';

import React from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Line, LineChart, ResponsiveContainer } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from '@/components/ui/chart';

const overdueData = [
  { designer: 'Brenda S.', overdue: 3 },
  { designer: 'Charlie B.', overdue: 5 },
  { designer: 'Diana P.', overdue: 2 },
];

const completionData = [
    { designer: 'Brenda S.', time: 3.1 },
    { designer: 'Charlie B.', time: 4.2 },
    { designer: 'Diana P.', time: 3.8 },
];

const chartConfig: ChartConfig = {
  overdue: {
    label: 'Overdue Orders',
    color: 'hsl(var(--destructive))',
  },
  time: {
    label: 'Avg. Completion (days)',
    color: 'hsl(var(--primary))',
  }
};

const PerformanceCharts = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Performance</CardTitle>
        <CardDescription>Overview of designer workload and efficiency.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h3 className="text-sm font-semibold mb-2 text-center">Overdue Orders by Designer</h3>
          <ChartContainer config={chartConfig} className="h-[200px] w-full">
            <BarChart accessibilityLayer data={overdueData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="designer"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="overdue" fill="var(--color-overdue)" radius={4} />
            </BarChart>
          </ChartContainer>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-2 text-center">Avg. Completion Time</h3>
           <ChartContainer config={chartConfig} className="h-[200px] w-full">
            <BarChart accessibilityLayer data={completionData}>
               <CartesianGrid vertical={false} />
              <XAxis
                dataKey="designer"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} dataKey="time" domain={[0, 'dataMax + 1']}/>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="time" fill="var(--color-time)" radius={4} />
            </BarChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default PerformanceCharts;
