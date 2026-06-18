import * as React from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
    ({ className, ...props }, ref) => {
        return (
            <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                    ref={ref}
                    className={cn(
                        'h-10 rounded-xl border border-slate-200 bg-white pl-9 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10',
                        className,
                    )}
                    {...props}
                />
            </div>
        );
    },
);

SearchInput.displayName = 'SearchInput';