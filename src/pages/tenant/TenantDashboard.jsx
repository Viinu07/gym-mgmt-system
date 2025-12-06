import { Users, UserPlus, Calendar, IndianRupee } from 'lucide-react';
import { StatsCard } from '../../components/shared/StatsCard';
import { Card, Button } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

export const TenantDashboard = () => {
    const { user } = useAuth();

    return (
        <div className="space-y-8">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-between"
            >
                <div>
                    <h1 className="text-3xl font-bold">Good morning, {user?.name}</h1>
                    <p className="text-muted">Here's what's happening at your gym today.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary">View Reports</Button>
                    <Button>+ New Member</Button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Active Members"
                    value="245"
                    icon={Users}
                    trend={12}
                    color="primary"
                />
                <StatsCard
                    title="New Enquiries"
                    value="15"
                    icon={UserPlus}
                    trend={5}
                    color="accent"
                />
                <StatsCard
                    title="Expiring Soon"
                    value="8"
                    icon={Calendar}
                    trend={-2}
                    color="warning"
                />
                <StatsCard
                    title="This Month's Revenue"
                    value="₹1,25,000"
                    icon={IndianRupee}
                    trend={18}
                    color="success"
                />
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold">Recent Members</h3>
                        <Button variant="ghost" size="sm">View All</Button>
                    </div>
                    <div className="space-y-4">
                        {['John Doe', 'Sarah Miller', 'Mike Ross', 'Rachel Green'].map((name, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/50 hover:bg-slate-800 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="size-10 rounded-full bg-slate-700 flex items-center justify-center font-bold">
                                        {name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">{name}</h4>
                                        <p className="text-xs text-muted">Personal Training • Exp: Dec 2024</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
                                        <IndianRupee size={14} />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="bg-gradient-to-br from-surface to-slate-900">
                    <h3 className="text-lg font-bold mb-6">Quick Actions</h3>
                    <div className="space-y-3">
                        <Button variant="secondary" className="w-full justify-start bg-slate-800 border-none hover:bg-slate-700">
                            <UserPlus size={18} className="mr-3 text-primary" /> Add New Enquiry
                        </Button>
                        <Button variant="secondary" className="w-full justify-start bg-slate-800 border-none hover:bg-slate-700">
                            <Calendar size={18} className="mr-3 text-accent" /> Check Attendance
                        </Button>
                        <Button variant="secondary" className="w-full justify-start bg-slate-800 border-none hover:bg-slate-700">
                            <IndianRupee size={18} className="mr-3 text-emerald-500" /> Record Payment
                        </Button>
                    </div>

                    <div className="mt-8 p-4 rounded-xl bg-primary/10 border border-primary/20">
                        <p className="text-sm font-medium text-primary mb-1">Tip of the day</p>
                        <p className="text-xs text-slate-400">Send WhatsApp reminders to members expiring in 3 days to increase retention by 20%.</p>
                    </div>
                </Card>
            </div>
        </div>
    );
};
