import { cn } from '@/lib/utils';
import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn("bg-white rounded-xl shadow-sm border border-gray-100 p-5", className)}
      {...props}
    >
      {children}
    </div>
  );
}
