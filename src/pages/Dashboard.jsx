import React from 'react';
import {
    Users,
    MessageSquare,
    Zap,
    Activity,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Mon', leads: 40, conversations: 24 },
    { name: 'Tue', leads: 30, conversations: 13 },
    { name: 'Wed', leads: 20, conversations: 98 },
    { name: 'Thu', leads: 27, conversations: 39 },
    { name: 'Fri', leads: 18, conversations: 48 },
    { name: 'Sat', leads: 23, conversations: 38 },
    { name: 'Sun', leads: 34, conversations: 43 },
];

const StatCard = ({ title, value, change, icon: Icon, trend }) => (
    <div className="card p-6" style={{ background: 'var(--bg-card)' }}>
        <div className="flex justify-between items-start mb-4">
            <div className="p-2 rounded-lg bg-primary/10" style={{ background: 'rgba(99, 102, 241, 0.1)' }}>
                <Icon size={24} style={{ color: 'var(--primary)' }} />
            </div>
            <span className="flex items-center text-sm font-medium" style={{ color: trend === 'up' ? '#4ade80' : '#f87171' }}>
                {change}
                {trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            </span>
        </div>
        <h3 className="text-muted text-sm font-medium mb-1" style={{ color: 'var(--text-muted)' }}>{title}</h3>
        <p className="text-2xl font-bold text-main" style={{ color: 'var(--text-main)' }}>{value}</p>
    </div>
);

const Dashboard = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-main)' }}>Command Center</h1>
                    <p className="text-muted" style={{ color: 'var(--text-muted)' }}>System overview and key performance metrics.</p>
                </div>
                <button className="btn-primary">
                    Generate Report
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Active Agents" value="12" change="+2" icon={Zap} trend="up" />
                <StatCard title="Total Leads" value="1,284" change="+12.5%" icon={Users} trend="up" />
                <StatCard title="Conversations" value="8,432" change="+5.2%" icon={MessageSquare} trend="up" />
                <StatCard title="System Health" value="99.9%" change="-0.1%" icon={Activity} trend="down" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 card p-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)' }}>
                    <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--text-main)' }}>Activity Overview</h2>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorConv" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
                                <XAxis 
                                    dataKey="name" 
                                    stroke="var(--text-dim)" 
                                    tickLine={false} 
                                    axisLine={false}
                                    style={{ fontSize: '12px' }}
                                />
                                <YAxis 
                                    stroke="var(--text-dim)" 
                                    tickLine={false} 
                                    axisLine={false}
                                    style={{ fontSize: '12px' }}
                                />
                                <Tooltip
                                    contentStyle={{ 
                                        backgroundColor: 'var(--bg-panel)', 
                                        borderColor: 'var(--border-light)', 
                                        borderRadius: '8px',
                                        color: 'var(--text-main)'
                                    }}
                                    itemStyle={{ color: 'var(--text-main)' }}
                                    labelStyle={{ color: 'var(--text-main)' }}
                                />
                                <Area type="monotone" dataKey="leads" stroke="#6366f1" fillOpacity={1} fill="url(#colorLeads)" />
                                <Area type="monotone" dataKey="conversations" stroke="#ec4899" fillOpacity={1} fill="url(#colorConv)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card p-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)' }}>
                    <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--text-main)' }}>Recent Alerts</h2>
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex gap-3 items-start p-3 rounded-lg hover:bg-white/5 transition-colors">
                                <div className="w-2 h-2 mt-2 rounded-full bg-secondary" style={{ backgroundColor: 'var(--secondary)' }}></div>
                                <div>
                                    <p className="text-sm font-medium text-main" style={{ color: 'var(--text-main)' }}>High latency detected in Voice Agent</p>
                                    <p className="text-xs text-muted mt-1" style={{ color: 'var(--text-muted)' }}>2 minutes ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
