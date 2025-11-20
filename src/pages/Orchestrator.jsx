import React from 'react';
import {
    CheckCircle2,
    AlertCircle,
    XCircle,
    Activity,
    Cpu,
    Network,
    Shield,
    Clock
} from 'lucide-react';
import Badge from '../components/Badge';

const AGENTS = [
    { id: 'onboarding', name: 'Onboarding Agent', status: 'active', uptime: '99.9%', latency: '45ms', load: '12%' },
    { id: 'integration', name: 'Integration Agent', status: 'active', uptime: '99.8%', latency: '120ms', load: '8%' },
    { id: 'role', name: 'Role Agent', status: 'active', uptime: '100%', latency: '30ms', load: '2%' },
    { id: 'sales', name: 'Sales Agent', status: 'warning', uptime: '98.5%', latency: '450ms', load: '78%' },
    { id: 'voice', name: 'Voice SDR Agent', status: 'active', uptime: '99.5%', latency: '85ms', load: '45%' },
    { id: 'support', name: 'Support Agent', status: 'active', uptime: '99.9%', latency: '55ms', load: '23%' },
    { id: 'kb', name: 'Knowledge Base Agent', status: 'active', uptime: '99.9%', latency: '200ms', load: '15%' },
    { id: 'sync', name: 'CRM Sync Agent', status: 'error', uptime: '95.2%', latency: 'N/A', load: '0%' },
    { id: 'analytics', name: 'Analytics Agent', status: 'active', uptime: '99.9%', latency: '150ms', load: '34%' },
    { id: 'security', name: 'Security Agent', status: 'active', uptime: '100%', latency: '10ms', load: '5%' },
];

const StatusIcon = ({ status }) => {
    switch (status) {
        case 'active': return <CheckCircle2 className="text-green-500" size={20} />;
        case 'warning': return <AlertCircle className="text-yellow-500" size={20} />;
        case 'error': return <XCircle className="text-red-500" size={20} />;
        default: return <Activity className="text-gray-500" size={20} />;
    }
};

const AgentCard = ({ agent }) => (
    <div className="card p-6 hover:border-primary/50 transition-colors">
        <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
                <StatusIcon status={agent.status} />
                <div>
                    <h3 className="font-bold text-main">{agent.name}</h3>
                    <p className="text-xs text-muted font-mono">ID: {agent.id}</p>
                </div>
            </div>
            <Badge variant={agent.status === 'active' ? 'success' : agent.status === 'warning' ? 'warning' : 'error'}>
                {agent.status.toUpperCase()}
            </Badge>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center p-2 rounded-lg bg-white/5">
                <div className="text-xs text-muted mb-1 flex items-center justify-center gap-1">
                    <Clock size={10} /> Uptime
                </div>
                <div className="font-mono font-medium">{agent.uptime}</div>
            </div>
            <div className="text-center p-2 rounded-lg bg-white/5">
                <div className="text-xs text-muted mb-1 flex items-center justify-center gap-1">
                    <Network size={10} /> Latency
                </div>
                <div className="font-mono font-medium">{agent.latency}</div>
            </div>
            <div className="text-center p-2 rounded-lg bg-white/5">
                <div className="text-xs text-muted mb-1 flex items-center justify-center gap-1">
                    <Cpu size={10} /> Load
                </div>
                <div className="font-mono font-medium">{agent.load}</div>
            </div>
        </div>
    </div>
);

const Orchestrator = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Agent Orchestrator</h1>
                    <p className="text-muted">Real-time status and health monitoring of all autonomous agents.</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-sm font-medium">System Operational</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {AGENTS.map(agent => (
                    <AgentCard key={agent.id} agent={agent} />
                ))}
            </div>

            <div className="card p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Shield size={20} className="text-primary" />
                    System Logs
                </h2>
                <div className="space-y-2 font-mono text-sm">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex gap-4 p-2 hover:bg-white/5 rounded transition-colors border-b border-white/5 last:border-0">
                            <span className="text-muted">2023-10-27 14:30:{10 + i}</span>
                            <span className={i === 3 ? 'text-red-400' : 'text-green-400'}>
                                {i === 3 ? '[ERROR]' : '[INFO]'}
                            </span>
                            <span className="text-dim">
                                {i === 3
                                    ? 'CRM Sync Agent failed to connect to Salesforce API'
                                    : 'Voice SDR Agent successfully processed call #8823'}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Orchestrator;
