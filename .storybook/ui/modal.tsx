import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export type ModalSize = 'sm' | 'md';

export interface ModalProps {
    onClose: () => void;
    children: React.ReactNode;
    size?: ModalSize;
}

const sizeMap: Record<ModalSize, string> = {
    sm: 'max-w-sm',
    md: 'max-w-md',
};

export function Modal({ onClose, children, size = 'md' }: ModalProps) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/30" onClick={onClose} />
            <div className={cn('relative z-10 w-full rounded-2xl bg-white p-6 shadow-xl', sizeMap[size])}>
                {children}
            </div>
        </div>
    );
}