import { Bell, Send } from 'lucide-react';
import { Button } from '../../components/ui';
import { DataTable } from '../../components/shared/DataTable';
import { MOCK_MEMBERS } from '../../lib/mockData';

export const TenantRenewals = () => {
    // Filter members who are expiring soon or expired
    const renewals = MOCK_MEMBERS.filter(m =>
        m.status === 'Expiring Soon' || m.status === 'Expired'
    );

    const handleSendReminder = (member) => {
        alert(`Sending renewal reminder to ${member.name}`);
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
        { header: 'Plan', accessor: 'plan' },
        { header: 'Expiry Date', accessor: 'expiryDate' },
        {
            header: 'Status', accessor: 'status', render: (row) => (
                <span className={row.status === 'Expired' ? 'text-red-400 font-bold' : 'text-orange-400 font-bold'}>
                    {row.status}
                </span>
            )
        },
        {
            header: 'Days Overdue', accessor: 'id', render: (row) => (
                // Mock calculation
                <span className="text-sm text-muted">{row.status === 'Expired' ? '5 days' : 'Due in 3 days'}</span>
            )
        },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Renewal Alerts</h1>
                <p className="text-muted">Action required for the following memberships.</p>
            </div>

            <DataTable
                columns={columns}
                data={renewals}
                actions={(row) => (
                    <Button
                        size="sm"
                        variant="secondary"
                        className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border-emerald-500/20"
                        onClick={() => handleSendReminder(row)}
                    >
                        <Send size={14} className="mr-2" /> Send Reminder
                    </Button>
                )}
            />
        </div>
    );
};
