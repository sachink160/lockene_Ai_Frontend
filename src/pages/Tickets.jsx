import React, { useState } from 'react';
import { Plus, Search, Filter, MessageCircle, Clock, AlertCircle } from 'lucide-react';
import Table, { TableRow, TableCell } from '../components/Table';
import Badge from '../components/Badge';

const MOCK_TICKETS = [
    { id: 'T-1001', subject: 'Login issues on mobile', customer: 'Acme Corp', priority: 'high', status: 'open', assigned: 'Support Agent', created: '2h ago' },
    { id: 'T-1002', subject: 'Billing question', customer: 'Globex Inc', priority: 'medium', status: 'pending', assigned: 'Billing Bot', created: '5h ago' },
    { id: 'T-1003', subject: 'Feature request: Dark mode', customer: 'Soylent Corp', priority: 'low', status: 'closed', assigned: 'Product Team', created: '1d ago' },
    { id: 'T-1004', subject: 'API Rate limiting', customer: 'Initech', priority: 'critical', status: 'open', assigned: 'Dev Support', created: '30m ago' },
    { id: 'T-1005', subject: 'Integration error with Salesforce', customer: 'Umbrella Corp', priority: 'high', status: 'open', assigned: 'Integration Agent', created: '1h ago' },
];

const Tickets = () => {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Support Tickets</h1>
                    <p className="text-muted">Manage and resolve customer inquiries.</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus size={18} />
                    New Ticket
                </button>
            </div>

            <div className="flex gap-4 mb-6">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                    <input
                        type="text"
                        placeholder="Search tickets..."
                        className="w-full bg-card border border-light rounded-lg pl-10 pr-4 py-2 text-main focus:outline-none focus:border-primary transition-colors"
                        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-light)', color: 'var(--text-main)' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="btn-ghost border border-light flex items-center gap-2" style={{ borderColor: 'var(--border-light)' }}>
                    <Filter size={18} />
                    Filter
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="card p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                        <MessageCircle size={24} />
                    </div>
                    <div>
                        <p className="text-muted text-xs uppercase font-bold">Open Tickets</p>
                        <p className="text-2xl font-bold">24</p>
                    </div>
                </div>
                <div className="card p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                        <Clock size={24} />
                    </div>
                    <div>
                        <p className="text-muted text-xs uppercase font-bold">Avg Response</p>
                        <p className="text-2xl font-bold">1.2h</p>
                    </div>
                </div>
                <div className="card p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                        <AlertCircle size={24} />
                    </div>
                    <div>
                        <p className="text-muted text-xs uppercase font-bold">Critical</p>
                        <p className="text-2xl font-bold">3</p>
                    </div>
                </div>
                <div className="card p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                        <CheckCircle size={24} />
                    </div>
                    <div>
                        <p className="text-muted text-xs uppercase font-bold">Resolved Today</p>
                        <p className="text-2xl font-bold">18</p>
                    </div>
                </div>
            </div>

            <Table headers={['ID', 'Subject', 'Customer', 'Priority', 'Status', 'Assigned To', 'Created']}>
                {MOCK_TICKETS.map((ticket) => (
                    <TableRow key={ticket.id}>
                        <TableCell>
                            <span className="font-mono text-xs text-muted">{ticket.id}</span>
                        </TableCell>
                        <TableCell>
                            <div className="font-medium text-main">{ticket.subject}</div>
                        </TableCell>
                        <TableCell>{ticket.customer}</TableCell>
                        <TableCell>
                            <Badge variant={ticket.priority === 'critical' ? 'error' : ticket.priority === 'high' ? 'warning' : 'default'}>
                                {ticket.priority}
                            </Badge>
                        </TableCell>
                        <TableCell>
                            <Badge variant={ticket.status === 'open' ? 'primary' : ticket.status === 'closed' ? 'success' : 'default'}>
                                {ticket.status}
                            </Badge>
                        </TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px]">
                                    {ticket.assigned.charAt(0)}
                                </div>
                                {ticket.assigned}
                            </div>
                        </TableCell>
                        <TableCell>
                            <span className="text-muted text-xs">{ticket.created}</span>
                        </TableCell>
                    </TableRow>
                ))}
            </Table>
        </div>
    );
};

import { CheckCircle } from 'lucide-react';

export default Tickets;
