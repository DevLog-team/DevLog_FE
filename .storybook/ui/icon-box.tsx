import * as React from 'react';
import { cn } from '@/lib/utils/cn';
import type { LucideIcon } from 'lucide-react';

export type IconBoxSize = 'sm' | 'md' | 'lg';

export interface IconBoxProps {
    icon: LucideIcon;
    bg: string;
    color: string;
    size?: IconBoxSize;
    className?: string;
}

const sizeMap: Record<IconBoxSize, { box: string; icon: string }> = {
    sm: { box: 'h-10 w-10', icon: 'h-5 w-5' },
    md: { box: 'h-12 w-12', icon: 'h-6 w-6' },
    lg: { box: 'h-14 w-14', icon: 'h-7 w-7' },
};

export function IconBox({ icon: Icon, bg, color, size = 'sm', className }: IconBoxProps) {
    const { box, icon } = sizeMap[size];
    return (
        <div className={cn('flex items-center justify-center rounded-xl', box, bg, className)}>
            <Icon className={cn(icon, color)} />
        </div>
    );
}