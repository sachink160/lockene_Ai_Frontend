import React, { useState } from 'react';
import { Plus, Search, Filter, Phone, Mail, Calendar } from 'lucide-react';
import Table, { TableRow, TableCell } from '../components/Table';
import Badge from '../components/Badge';

const MOCK_LEADS = [
    { id: 1, name: 'Sarah Connor', email: 'sarah@resistance.net', phone: '+1 555 0199', status: 'new', source: 'Web', score: 85 },
    { id: 2, name: 'John Doe', email: 'john@example.com', phone: '+1 555 0123', status: 'contacted', source: 'Referral', score: 60 },
    { id: 3, name: 'Jane Smith', email: 'jane@tech.co', phone: '+1 555 0124', status: 'qualified', source: 'LinkedIn', score: 92 },
    { id: 4, name: 'Kyle Reese', email: 'kyle@future.com', phone: '+1 555 0125', status: 'lost', source: 'Web', score: 20 },
    { id: 5, name: 'T-800', email: 'model101@skynet.ai', phone: '+1 555 0000', status: 'new', source: 'Direct', score: 99 },
];

const Leads = () => {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Leads</h1>
                    <p className="text-muted">Track and manage potential customers.</p>
                </div>
                <div className="flex gap-3">
                    <button className="btn-ghost border border-light flex items-center gap-2" style={{ borderColor: 'var(--border-light)' }}>
                        <Filter size={18} />
                        Filter
                    </button>
                    <button className="btn-primary flex items-center gap-2">
                        <Plus size={18} />
                        Add Lead
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="card p-4 flex items-center justify-between">
                    <div>
                        <p className="text-muted text-xs uppercase font-bold">Total Leads</p>
                        <p className="text-2xl font-bold mt-1">1,284</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Users size={20} />
                    </div>
                </div>
                <div className="card p-4 flex items-center justify-between">
                    <div>
                        <p className="text-muted text-xs uppercase font-bold">New Today</p>
                        <p className="text-2xl font-bold mt-1">+42</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                        <Calendar size={20} />
                    </div>
                </div>
                <div className="card p-4 flex items-center justify-between">
                    <div>
                        <p className="text-muted text-xs uppercase font-bold">Qualified</p>
                        <p className="text-2xl font-bold mt-1">38%</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                        <CheckCircle size={20} />
                    </div>
                </div>
                <div className="card p-4 flex items-center justify-between">
                    <div>
                        <p className="text-muted text-xs uppercase font-bold">Conversion Rate</p>
                        <p className="text-2xl font-bold mt-1">2.4%</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500">
                        <Activity size={20} />
                    </div>
                </div>
            </div>

            <Table headers={['Name', 'Contact', 'Status', 'Source', 'Score', 'Last Activity']}>
                {MOCK_LEADS.map((lead) => (
                    <TableRow key={lead.id}>
                        <TableCell>
                            <div className="font-medium text-main">{lead.name}</div>
                        </TableCell>
                        <TableCell>
                            <div className="space-y-1">
                                <div className="flex items-center gap-2 text-xs">
                                    <Mail size={12} /> {lead.email}
                                </div>
                                <div className="flex items-center gap-2 text-xs">
                                    <Phone size={12} /> {lead.phone}
                                </div>
                            </div>
                        </TableCell>
                        <TableCell>
                            <Badge variant={lead.status === 'qualified' ? 'success' : lead.status === 'lost' ? 'error' : 'default'}>
                                {lead.status}
                            </Badge>
                        </TableCell>
                        <TableCell>{lead.source}</TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <div className="w-16 h-2 bg-white/10 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary"
                                        style={{ width: `${lead.score}%` }}
                                    />
                                </div>
                                <span className="text-xs">{lead.score}</span>
                            </div>
                        </TableCell>
                        <TableCell>
                            <span className="text-muted">2h ago</span>
                        </TableCell>
                    </TableRow>
                ))}
            </Table>
        </div>
    );
};

import { Users, CheckCircle, Activity } from 'lucide-react';

export default Leads;
