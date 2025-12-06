import { Plus, Search, Filter, Phone, Eye, RefreshCw } from 'lucide-react';
import { Button, Input } from '../../components/ui';
import { DataTable } from '../../components/shared/DataTable';
import { MOCK_MEMBERS } from '../../lib/mockData';
import { useState } from 'react';

export const TenantUsers = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');

    const filteredMembers = MOCK_MEMBERS.filter(m => {
        const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterType === 'All' || m.type === filterType;
        return matchesSearch && matchesFilter;
    });

    const handleWhatsApp = (member) => {
        alert(`Sending WhatsApp reminder to ${member.name} (${member.phone})`);
    };

    const columns = [
        {
            header: 'Name', accessor: 'name', render: (row) => (
                <div>
                    <p className="font-semibold text-white">{row.name}</p>
                    <p className="text-xs text-muted">{row.phone}</p>
                </div>
            )
        },
        {
            header: 'Training Type', accessor: 'type', render: (row) => (
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${row.type === 'Personal' ? 'bg-purple-500/10 text-purple-400' : 'bg-blue-500/10 text-blue-400'}`}>
                    {row.type}
                </span>
            )
        },
        { header: 'Plan', accessor: 'plan' },
        { header: 'Expiry Date', accessor: 'expiryDate' },
        {
            header: 'Status', accessor: 'status', render: (row) => {
                const colors = {
                    'Active': 'text-emerald-400',
                    'Expiring Soon': 'text-orange-400',
                    'Expired': 'text-red-400',
                };
                return <span className={colors[row.status] || 'text-muted'}>{row.status}</span>;
            }
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Subscribed Users</h1>
                    <p className="text-muted">Manage your members and their subscriptions.</p>
                </div>
                <Button><Plus size={20} className="mr-2" /> Add New Member</Button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 bg-surface p-4 rounded-xl border border-slate-700">
                <Input
                    icon={Search}
                    placeholder="Search members..."
                    className="bg-background border-slate-600 w-full md:w-80"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    autoFocus={true}
                />

                <div className="flex gap-2 bg-slate-900/50 p-1 rounded-lg border border-slate-600">
                    {['All', 'Personal', 'General'].map((type) => (
                        <button
                            key={type}
                            onClick={() => setFilterType(type)}
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${filterType === type ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            <DataTable
                columns={columns}
                data={filteredMembers}
                actions={(row) => (
                    <div className="flex justify-end gap-2">
                        <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white" title="View Profile">
                            <Eye size={16} />
                        </button>
                        <button
                            className="p-2 hover:bg-emerald-500/10 rounded-lg transition-colors text-slate-400 hover:text-emerald-400"
                            title="Send WhatsApp"
                            onClick={() => handleWhatsApp(row)}
                        >
                            <Phone size={16} />
                        </button>
                        <button className="p-2 hover:bg-primary/10 rounded-lg transition-colors text-slate-400 hover:text-primary" title="Renew Subscription">
                            <RefreshCw size={16} />
                        </button>
                    </div>
                )}
            />
        </div>
    );
};
