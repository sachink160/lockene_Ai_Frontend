import React, { useState } from 'react';
import { Plus, Search, MoreVertical, Building2, Globe, Users } from 'lucide-react';
import Table, { TableRow, TableCell } from '../components/Table';
import Badge from '../components/Badge';

const MOCK_TENANTS = [
    { id: 1, name: 'Acme Corp', domain: 'acme.com', users: 12, status: 'active', plan: 'Enterprise' },
    { id: 2, name: 'Globex Inc', domain: 'globex.com', users: 5, status: 'active', plan: 'Pro' },
    { id: 3, name: 'Soylent Corp', domain: 'soylent.green', users: 150, status: 'warning', plan: 'Enterprise' },
    { id: 4, name: 'Initech', domain: 'initech.com', users: 45, status: 'active', plan: 'Pro' },
    { id: 5, name: 'Umbrella Corp', domain: 'umbrella.bio', users: 890, status: 'error', plan: 'Custom' },
];

const Tenants = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTenants = MOCK_TENANTS.filter(t =>
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.domain.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Tenants</h1>
                    <p className="text-muted">Manage customer workspaces and subscriptions.</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus size={18} />
                    Add Tenant
                </button>
            </div>

            <div className="flex gap-4 mb-6">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                    <input
                        type="text"
                        placeholder="Search tenants..."
                        className="w-full bg-card border border-light rounded-lg pl-10 pr-4 py-2 text-main focus:outline-none focus:border-primary transition-colors"
                        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-light)', color: 'var(--text-main)' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <Table headers={['Tenant Name', 'Domain', 'Users', 'Plan', 'Status', 'Actions']}>
                {filteredTenants.map((tenant) => (
                    <TableRow key={tenant.id}>
                        <TableCell>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-muted">
                                    <Building2 size={20} />
                                </div>
                                <div>
                                    <div className="font-medium text-main">{tenant.name}</div>
                                    <div className="text-xs text-muted">ID: {tenant.id}</div>
                                </div>
                            </div>
                        </TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <Globe size={14} />
                                {tenant.domain}
                            </div>
                        </TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <Users size={14} />
                                {tenant.users}
                            </div>
                        </TableCell>
                        <TableCell>
                            <Badge variant="primary">{tenant.plan}</Badge>
                        </TableCell>
                        <TableCell>
                            <Badge variant={tenant.status === 'active' ? 'success' : tenant.status === 'warning' ? 'warning' : 'error'}>
                                {tenant.status.toUpperCase()}
                            </Badge>
                        </TableCell>
                        <TableCell>
                            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-muted hover:text-main">
                                <MoreVertical size={18} />
                            </button>
                        </TableCell>
                    </TableRow>
                ))}
            </Table>
        </div>
    );
};

export default Tenants;
