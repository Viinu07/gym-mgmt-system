import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard,
    Users,
    FileText,
    Settings,
    LogOut,
    BarChart3,
    Bell,
    Building
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

export const Sidebar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const adminLinks = [
        { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
        { name: 'Tenants', path: '/admin/tenants', icon: Building },
        { name: 'Reports', path: '/admin/reports', icon: BarChart3 },
    ];

    const tenantLinks = [
        { name: 'Dashboard', path: '/tenant', icon: LayoutDashboard },
        { name: 'Users', path: '/tenant/users', icon: Users },
        { name: 'Enquiries', path: '/tenant/enquiries', icon: FileText },
        { name: 'Renewals', path: '/tenant/renewals', icon: Bell },
        { name: 'Reports', path: '/tenant/reports', icon: BarChart3 },
        { name: 'Settings', path: '/tenant/settings', icon: Settings },
    ];

    const links = user?.role === 'admin' ? adminLinks : tenantLinks;

    return (
        <div className="h-screen w-64 bg-surface border-r border-slate-700 flex flex-col">
            <div className="p-6 border-b border-slate-700">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    GymForce
                </h1>
                <p className="text-xs text-muted mt-1 uppercase tracking-wider">
                    {user?.role === 'admin' ? 'Admin Portal' : user?.name}
                </p>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {links.map((link) => {
                    const isActive = location.pathname === link.path;
                    const Icon = link.icon;

                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                                isActive
                                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                                    : "text-muted hover:bg-slate-800 hover:text-white"
                            )}
                        >
                            <Icon size={20} />
                            <span className="font-medium">{link.name}</span>
                            {isActive && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-white/10"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-slate-700">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};
