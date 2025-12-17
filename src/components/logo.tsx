import { cn } from '@/lib/utils';
import React from 'react';

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 2L2 10.75V21.25L16 30L30 21.25V10.75L16 2Z"
          className="fill-primary"
        />
        <path
          d="M16 16.5L30 8.75V21.25L16 29.5V16.5Z"
          className="fill-primary/70"
        />
        <path
          d="M2 10.75L16 18.5V30L2 21.25V10.75Z"
          fill="hsl(var(--accent))"
        />
      </svg>
      <span className="text-xl font-bold tracking-tight">MergeMoments</span>
    </div>
  );
};

export default Logo;
