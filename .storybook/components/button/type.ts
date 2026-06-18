import type { VariantProps } from 'class-variance-authority';
import type { buttonVariants, ButtonProps } from '@ds/ui/button';

export type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>['variant']>;
export type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>['size']>;
export type { ButtonProps };