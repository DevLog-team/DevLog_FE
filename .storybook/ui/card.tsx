import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export type CardSize = 'default' | 'lg';

export interface CardProps {
    children: React.ReactNode;
    size?: CardSize;
    className?: string;
}

export function Card({ children, size = 'default', className }: CardProps) {
    return (
        <div
            className={cn(
                'border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md',
                size === 'default'
                    ? 'rounded-2xl p-5'
                    : 'rounded-3xl p-8 shadow-xl shadow-slate-200/70',
                className,
            )}
        >
            {children}
        </div>
    );
}