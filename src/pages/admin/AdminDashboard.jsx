import { Users, Building, Activity, DollarSign } from 'lucide-react';
import { StatsCard } from '../../components/shared/StatsCard';
import { Card } from '../../components/ui';

export const AdminDashboard = () => {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <p className="text-muted">System-wide overview and analytics.</p>
                </div>
                <div className="text-sm text-muted">
                    Last updated: Today, 12:00 PM
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Tenants"
                    value="12"
                    icon={Building}
                    trend={8}
                    color="primary"
                />
                <StatsCard
                    title="Total End Users"
                    value="1,245"
                    icon={Users}
                    trend={12}
                    color="secondary"
                />
                <StatsCard
                    title="Active Subscriptions"
                    value="892"
                    icon={Activity}
                    trend={-2}
                    color="accent"
                />
                <StatsCard
                    title="Monthly Revenue"
                    value="$45,231"
                    icon={DollarSign}
                    trend={15}
                    color="success"
                />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                <Card className="bg-surface/50">
                    <h3 className="text-lg font-bold mb-4">Recent Tenant Signups</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-surface hover:bg-slate-700/50 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="size-10 rounded-full bg-slate-700 flex items-center justify-center font-bold">
                                        G{i}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Gym Name {i}</h4>
                                        <p className="text-xs text-muted">Joined 2 days ago</p>
                                    </div>
                                </div>
                                <span className="text-xs px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-medium">
                                    Active
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="bg-surface/50">
                    <h3 className="text-lg font-bold mb-4">System Health</h3>
                    <div className="space-y-4">
                        <div className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                            <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-1">
                                <Activity size={18} /> All Systems Operational
                            </div>
                            <p className="text-sm text-muted">API Latency: 45ms</p>
                        </div>
                        <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                            <div className="flex items-center gap-2 text-primary font-semibold mb-1">
                                <Users size={18} /> High Traffic Volume
                            </div>
                            <p className="text-sm text-muted">Currently handling 150 concurrent requests.</p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};
