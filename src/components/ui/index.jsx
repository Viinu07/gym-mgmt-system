import { cn } from '../../lib/utils';

export const Button = ({ className, variant = 'primary', size = 'default', ...props }) => {
    const variants = {
        primary: 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25',
        secondary: 'bg-surface hover:bg-slate-700 text-white border border-slate-700',
        ghost: 'hover:bg-slate-800 text-slate-300 hover:text-white',
        destructive: 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/25',
    };

    const sizes = {
        sm: 'h-9 px-3 text-sm',
        default: 'h-11 px-6',
        lg: 'h-14 px-8 text-lg',
    };

    return (
        <button
            className={cn(
                "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        />
    );
};

export const Card = ({ className, children, ...props }) => (
    <div className={cn("bg-surface border border-slate-700/50 rounded-2xl p-6 shadow-xl", className)} {...props}>
        {children}
    </div>
);

export const Input = ({ className, icon: Icon, ...props }) => (
    <div className="relative">
        {Icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted">
                <Icon size={20} />
            </div>
        )}
        <input
            className={cn(
                "w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all",
                Icon && "pl-12",
                className
            )}
            {...props}
        />
    </div>
);
