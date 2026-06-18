import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export type BadgeVariant = 'active' | 'completed' | 'default';

export interface BadgeProps {
    variant?: BadgeVariant;
    children: React.ReactNode;
    className?: string;
}

const variantClassName: Record<BadgeVariant, string> = {
    active: 'bg-green-50 text-green-600',
    completed: 'bg-teal-50 text-teal-600',
    default: 'bg-slate-100 text-slate-600',
};

export function Badge({ variant = 'default', children, className }: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                variantClassName[variant],
                className,
            )}
        >
            {children}
        </span>
    );
}