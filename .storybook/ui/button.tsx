import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

export const buttonVariants = cva(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:outline-none focus-visible:ring-4',
    {
        variants: {
            variant: {
                default:
                    'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-700 focus-visible:ring-indigo-500/20',
                destructive:
                    'bg-red-600 text-white shadow-lg shadow-red-500/20 hover:bg-red-700 focus-visible:ring-red-500/20',
                outline:
                    'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus-visible:ring-slate-400/20',
                secondary:
                    'bg-slate-100 text-slate-900 hover:bg-slate-200 focus-visible:ring-slate-400/20',
                ghost:
                    'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-slate-400/20',
                link: 'text-indigo-600 underline-offset-4 hover:underline',
            },
            size: {
                default: 'h-10 rounded-xl px-4',
                sm: 'h-9 rounded-lg px-3',
                lg: 'h-12 rounded-xl px-5',
                icon: 'h-10 w-10 rounded-xl',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    },
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, type = 'button', ...props }, ref) => {
        const Component = asChild ? Slot : 'button';
        return (
            <Component
                ref={ref}
                type={asChild ? undefined : type}
                className={cn(buttonVariants({ variant, size }), className)}
                {...props}
            />
        );
    },
);

Button.displayName = 'Button';