import * as React from 'react';

export interface FormFieldProps {
    label: string;
    htmlFor?: string;
    required?: boolean;
    errorMessage?: string;
    children: React.ReactNode;
}

export function FormField({ label, htmlFor, required, errorMessage, children }: FormFieldProps) {
    return (
        <div className="space-y-1.5">
            <label htmlFor={htmlFor} className="text-sm font-medium text-slate-700">
                {label}
                {required && <span className="ml-0.5 text-red-500">*</span>}
            </label>
            {children}
            {errorMessage && <p className="text-xs text-red-500">{errorMessage}</p>}
        </div>
    );
}