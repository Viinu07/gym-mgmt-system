import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button, Input, Card } from '../../components/ui';
import { User, Lock, Loader2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        await new Promise(resolve => setTimeout(resolve, 1000));

        const result = login(username, password);
        if (result.success) {
            navigate(result.role === 'admin' ? '/admin' : '/tenant');
        } else {
            setError(result.message);
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            <div className="flex items-center justify-center p-8 bg-background relative">
                <Card className="w-full max-w-md bg-transparent border-none shadow-none">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold mb-2">Welcome back</h1>
                        <p className="text-muted">Enter your credentials to access your account.</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Username</label>
                            <Input
                                icon={User}
                                placeholder="admin"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Password</label>
                            <Input
                                icon={Lock}
                                type="password"
                                placeholder="••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-3 rounded-lg bg-red-500/10 text-red-400 text-sm border border-red-500/20"
                            >
                                {error}
                            </motion.div>
                        )}

                        <Button className="w-full" disabled={loading}>
                            {loading ? <Loader2 className="animate-spin" /> : 'Sign In'} <ArrowRight className="ml-2" size={18} />
                        </Button>

                        <div className="mt-6 p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-muted">
                            <p className="font-semibold text-slate-400 mb-2">Test Credentials:</p>
                            <div className="grid grid-cols-2 gap-2">
                                <div>Admin: <code>admin / admin123</code></div>
                                <div>Tenant 1: <code>tenant1 / pass</code></div>
                                <div>Tenant 2: <code>tenant2 / pass</code></div>
                            </div>
                        </div>
                    </form>
                </Card>
            </div>

            <div className="hidden lg:flex flex-col justify-center p-12 bg-surface relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/10" />
                <div className="absolute top-[-20%] right-[-20%] w-[800px] h-[800px] bg-primary/20 rounded-full blur-[150px]" />

                <div className="relative z-10 max-w-lg">
                    <h2 className="text-4xl font-bold mb-6">Manage your fitness empire with confidence.</h2>
                    <p className="text-xl text-slate-400 leading-relaxed">
                        "GymForce has revolutionized how we manage our 500+ members. The automated WhatsApp reminders alone have saved us hours every week."
                    </p>
                    <div className="mt-8 flex items-center gap-4">
                        <div className="size-12 rounded-full bg-slate-700" />
                        <div>
                            <div className="font-bold">Alex Johnson</div>
                            <div className="text-sm text-slate-400">Owner, Iron Paradise</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
