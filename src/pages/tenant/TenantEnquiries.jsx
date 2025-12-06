import { Plus, Search, MessageSquare, UserPlus } from 'lucide-react';
import { Button, Input } from '../../components/ui';
import { DataTable } from '../../components/shared/DataTable';
import { MOCK_ENQUIRIES } from '../../lib/mockData';
import { useState } from 'react';

export const TenantEnquiries = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredEnquiries = MOCK_ENQUIRIES.filter(e =>
        e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.phone.includes(searchTerm)
    );

    const handleSendOffer = (enquiry) => {
        alert(`Sending offer to ${enquiry.name} via WhatsApp`);
    };

    const handleConvert = (enquiry) => {
        alert(`Converting ${enquiry.name} to subscribed user`);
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
        { header: 'Interest', accessor: 'interest' },
        { header: 'Enquiry Date', accessor: 'date' },
        {
            header: 'Status', accessor: 'status', render: (row) => {
                const colors = {
                    'New': 'text-blue-400',
                    'Followed Up': 'text-orange-400',
                    'Converted': 'text-emerald-400',
                };
                return <span className={colors[row.status] || 'text-muted'}>{row.status}</span>;
            }
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Enquiries</h1>
                    <p className="text-muted">Track and manage potential leads.</p>
                </div>
                <Button><Plus size={20} className="mr-2" /> New Lead</Button>
            </div>

            <div className="bg-surface p-4 rounded-xl border border-slate-700">
                <Input
                    icon={Search}
                    placeholder="Search enquiries..."
                    className="bg-background border-slate-600 w-full md:w-80"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <DataTable
                columns={columns}
                data={filteredEnquiries}
                actions={(row) => (
                    <div className="flex justify-end gap-2">
                        <button
                            className="p-2 hover:bg-emerald-500/10 rounded-lg transition-colors text-slate-400 hover:text-emerald-400"
                            title="Send Offer"
                            onClick={() => handleSendOffer(row)}
                        >
                            <MessageSquare size={16} />
                        </button>
                        <button
                            className="p-2 hover:bg-primary/10 rounded-lg transition-colors text-slate-400 hover:text-primary"
                            title="Convert to Member"
                            onClick={() => handleConvert(row)}
                        >
                            <UserPlus size={16} />
                        </button>
                    </div>
                )}
            />
        </div>
    );
};
