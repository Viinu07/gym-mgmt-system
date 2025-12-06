import { Plus, Search, Edit2, Trash, MoreHorizontal } from 'lucide-react';
import { Button, Input } from '../../components/ui';
import { DataTable } from '../../components/shared/DataTable';
import { MOCK_TENANTS } from '../../lib/mockData';
import { useState } from 'react';

export const AdminTenants = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTenants = MOCK_TENANTS.filter(t =>
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.owner.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const columns = [
        { header: 'Gym Name', accessor: 'name', render: (row) => <span className="font-semibold text-white">{row.name}</span> },
        { header: 'Owner', accessor: 'owner' },
        { header: 'Total Users', accessor: 'users' },
        {
            header: 'Status', accessor: 'status', render: (row) => (
                <span className={row.status === 'Active' ? 'text-emerald-400' : 'text-red-400'}>{row.status}</span>
            )
        },
        { header: 'Joined', accessor: 'joined' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Tenants Management</h1>
                    <p className="text-muted">Manage all registered gyms and their statuses.</p>
                </div>
                <Button><Plus size={20} className="mr-2" /> Add New Tenant</Button>
            </div>

            <div className="flex items-center gap-4 bg-surface p-4 rounded-xl border border-slate-700">
                <Input
                    icon={Search}
                    placeholder="Search tenants..."
                    className="bg-background border-slate-600 w-full md:w-80"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <DataTable
                columns={columns}
                data={filteredTenants}
                actions={(row) => (
                    <div className="flex justify-end gap-2">
                        <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white">
                            <Edit2 size={16} />
                        </button>
                        <button className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-slate-400 hover:text-red-400">
                            <Trash size={16} />
                        </button>
                    </div>
                )}
            />
        </div>
    );
};
