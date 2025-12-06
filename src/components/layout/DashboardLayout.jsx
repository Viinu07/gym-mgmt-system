import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export const DashboardLayout = () => {
    return (
        <div className="flex h-screen bg-background overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-8 relative">
                <div className="absolute inset-0 bg-background z-[-1]" />
                <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1] opacity-30">
                    <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-primary rounded-full blur-[100px]" />
                    <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] bg-secondary rounded-full blur-[100px]" />
                </div>
                <Outlet />
            </main>
        </div>
    );
};
