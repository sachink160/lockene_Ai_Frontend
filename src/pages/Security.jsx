import React from 'react';
import { Shield, AlertTriangle, Lock, Eye, FileText, CheckCircle } from 'lucide-react';
import Table, { TableRow, TableCell } from '../components/Table';
import Badge from '../components/Badge';

const MOCK_ALERTS = [
    { id: 'SEC-001', type: 'Anomaly', severity: 'high', description: 'Unusual login pattern detected from IP 192.168.1.1', time: '10 mins ago', status: 'active' },
    { id: 'SEC-002', type: 'Violation', severity: 'critical', description: 'API Rate limit exceeded for Tenant: Acme Corp', time: '1 hour ago', status: 'resolved' },
    { id: 'SEC-003', type: 'Log', severity: 'low', description: 'New admin user created', time: '2 hours ago', status: 'info' },
    { id: 'SEC-004', type: 'Anomaly', severity: 'medium', description: 'Large data export initiated', time: '5 hours ago', status: 'investigating' },
];

const Security = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Security Center</h1>
                    <p className="text-muted">Monitor threats, anomalies, and system integrity.</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500">
                        <Shield size={18} />
                        <span className="text-sm font-medium">System Secure</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="card p-6 border-l-4 border-l-green-500">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-muted text-xs uppercase font-bold">Security Score</p>
                            <p className="text-3xl font-bold mt-1">98</p>
                        </div>
                        <Shield className="text-green-500" size={24} />
                    </div>
                    <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                        <div className="bg-green-500 h-full" style={{ width: '98%' }}></div>
                    </div>
                </div>

                <div className="card p-6 border-l-4 border-l-red-500">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-muted text-xs uppercase font-bold">Active Threats</p>
                            <p className="text-3xl font-bold mt-1">1</p>
                        </div>
                        <AlertTriangle className="text-red-500" size={24} />
                    </div>
                    <p className="text-xs text-red-400">1 critical alert requires attention</p>
                </div>

                <div className="card p-6 border-l-4 border-l-blue-500">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-muted text-xs uppercase font-bold">Auth Events</p>
                            <p className="text-3xl font-bold mt-1">1.2k</p>
                        </div>
                        <Lock className="text-blue-500" size={24} />
                    </div>
                    <p className="text-xs text-muted">24h monitoring window</p>
                </div>

                <div className="card p-6 border-l-4 border-l-purple-500">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-muted text-xs uppercase font-bold">Data Access</p>
                            <p className="text-3xl font-bold mt-1">Normal</p>
                        </div>
                        <Eye className="text-purple-500" size={24} />
                    </div>
                    <p className="text-xs text-muted">No unauthorized access detected</p>
                </div>
            </div>

            <div className="card p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <FileText size={20} className="text-primary" />
                    Recent Security Events
                </h2>
                <Table headers={['ID', 'Type', 'Severity', 'Description', 'Time', 'Status']}>
                    {MOCK_ALERTS.map((alert) => (
                        <TableRow key={alert.id}>
                            <TableCell>
                                <span className="font-mono text-xs text-muted">{alert.id}</span>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    {alert.type === 'Anomaly' ? <AlertTriangle size={14} className="text-yellow-500" /> :
                                        alert.type === 'Violation' ? <Shield size={14} className="text-red-500" /> :
                                            <FileText size={14} className="text-blue-500" />}
                                    {alert.type}
                                </div>
                            </TableCell>
                            <TableCell>
                                <Badge variant={alert.severity === 'critical' ? 'error' : alert.severity === 'high' ? 'warning' : 'default'}>
                                    {alert.severity}
                                </Badge>
                            </TableCell>
                            <TableCell>{alert.description}</TableCell>
                            <TableCell>
                                <span className="text-muted text-xs">{alert.time}</span>
                            </TableCell>
                            <TableCell>
                                <Badge variant={alert.status === 'active' ? 'error' : alert.status === 'resolved' ? 'success' : 'default'}>
                                    {alert.status}
                                </Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </Table>
            </div>
        </div>
    );
};

export default Security;
