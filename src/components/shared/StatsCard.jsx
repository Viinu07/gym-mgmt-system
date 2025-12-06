import { Card } from '../ui';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

export const StatsCard = ({ title, value, icon: Icon, trend, color = 'primary' }) => {
    const colorStyles = {
        primary: 'bg-primary/10 text-primary',
        secondary: 'bg-secondary/10 text-secondary',
        accent: 'bg-accent/10 text-accent',
        success: 'bg-emerald-500/10 text-emerald-500',
        warning: 'bg-orange-500/10 text-orange-500',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
        >
            <Card className="hover:border-slate-600 transition-colors">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-sm font-medium text-muted">{title}</p>
                        <h3 className="text-2xl font-bold mt-2">{value}</h3>
                        {trend && (
                            <p className={cn("text-xs font-medium mt-1 flex items-center", trend > 0 ? "text-emerald-400" : "text-red-400")}>
                                {trend > 0 ? '+' : ''}{trend}% from last month
                            </p>
                        )}
                    </div>
                    <div className={cn("p-3 rounded-xl", colorStyles[color])}>
                        <Icon size={24} />
                    </div>
                </div>
            </Card>
        </motion.div>
    );
};
