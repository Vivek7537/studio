import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import type { ActivityLogEntry } from '@/lib/types';
import { users } from '@/lib/data';
import { formatDistanceToNow } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const ActivityLog = ({ activityLog }: { activityLog: ActivityLogEntry[] }) => {
  const sortedLog = [...activityLog].sort((a,b) => b.timestamp.getTime() - a.timestamp.getTime());

  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Log</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative pl-6">
          <div className="absolute left-0 top-0 h-full w-px bg-border translate-x-[7.5px]"></div>
          {sortedLog.map((entry, index) => {
            const user = users.find((u) => u.id === entry.userId);
            return (
              <div key={entry.id} className="relative flex items-start gap-4 mb-6">
                <div className="absolute left-0 top-1 h-4 w-4 rounded-full bg-primary border-4 border-background"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">
                      {user?.name || 'System'}
                      <span className="font-normal text-muted-foreground">
                        {' '}- {entry.activity}
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(entry.timestamp, { addSuffix: true })}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default ActivityLog;
