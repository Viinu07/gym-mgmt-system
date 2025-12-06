import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui';
import { Dumbbell, ShieldCheck, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';

export const LandingPage = () => {
    return (
        <div className="min-h-screen bg-background text-white selection:bg-primary/30">
            <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="size-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                            <Dumbbell className="text-white" size={24} />
                        </div>
                        <span className="text-xl font-bold tracking-tight">GymForce</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link to="/login">
                            <Button variant="ghost" className="font-semibold">Sign In</Button>
                        </Link>
                        <Link to="/login">
                            <Button>Get Started <ArrowRight size={18} className="ml-2" /></Button>
                        </Link>
                    </div>
                </div>
            </nav>

            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-8">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            v2.0 is now live
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
                            Manage your gym <br />
                            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                                like a pro
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10">
                            The all-in-one platform for modern fitness centers. Manage members, track subscriptions, and automate renewals effortlessly.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/login">
                                <Button size="lg" className="rounded-full px-8">Start Free Trial</Button>
                            </Link>
                            <Button variant="secondary" size="lg" className="rounded-full px-8 bg-surface border-slate-700">
                                Watch Demo
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="py-24 bg-surface/30 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={Zap}
                            title="Lightning Fast"
                            description="Optimized for speed. Load member updates and reports in milliseconds."
                        />
                        <FeatureCard
                            icon={ShieldCheck}
                            title="Bank-Grade Security"
                            description="Your data is encrypted and protected with enterprise-level security protocols."
                        />
                        <FeatureCard
                            icon={CheckCircle2}
                            title="Automated Workflows"
                            description="Set up automatic reminders for renewals and payments via WhatsApp."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon: Icon, title, description }) => (
    <div className="p-8 rounded-3xl bg-surface/50 border border-white/5 hover:border-primary/50 transition-colors">
        <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
            <Icon className="text-primary" size={24} />
        </div>
        <h3 className="text-xl font-bold mb-3">{title}</h3>
        <p className="text-muted leading-relaxed">{description}</p>
    </div>
);
