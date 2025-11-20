import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Bot,
    Settings,
    Shield,
    BarChart3,
    Database,
    Phone,
    MessageSquare,
    FileText,
    Search,
    Activity,
    Briefcase,
    UserPlus,
    Headphones
} from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        {
            category: 'Overview', items: [
                { name: 'Dashboard', path: '/', icon: LayoutDashboard },
                { name: 'Orchestrator', path: '/orchestrator', icon: Activity },
            ]
        },
        {
            category: 'Agents', items: [
                { name: 'Onboarding Agent', path: '/agents/onboarding', icon: UserPlus },
                { name: 'Integration Agent', path: '/agents/integration', icon: Settings },
                { name: 'Role Agent', path: '/agents/role', icon: Shield },
                { name: 'Sales Agent', path: '/agents/sales', icon: Briefcase },
                { name: 'Voice SDR Agent', path: '/agents/voice', icon: Phone },
                { name: 'Support Agent', path: '/agents/support', icon: Headphones },
                { name: 'Knowledge Base', path: '/agents/kb', icon: Database },
                { name: 'CRM Sync', path: '/agents/sync', icon: Activity },
                { name: 'Analytics Agent', path: '/agents/analytics', icon: BarChart3 },
                { name: 'Security Agent', path: '/agents/security', icon: Shield },
            ]
        },
        {
            category: 'Data & Ops', items: [
                { name: 'Tenants', path: '/data/tenants', icon: Users },
                { name: 'Leads', path: '/data/leads', icon: Users },
                { name: 'Conversations', path: '/data/conversations', icon: MessageSquare },
                { name: 'Tickets', path: '/data/tickets', icon: FileText },
                { name: 'Vector Search', path: '/data/vector-search', icon: Search },
            ]
        }
    ];

    return (
        <div className="w-64 h-screen bg-panel border-r border-light flex flex-col fixed left-0 top-0 overflow-y-auto" style={{ backgroundColor: 'var(--bg-panel)', borderRight: '1px solid var(--border-light)' }}>
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center" style={{ background: 'var(--primary)' }}>
                    <Bot size={20} style={{ color: 'white' }} />
                </div>
                <h1 className="text-xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-main)' }}>Lockene AI</h1>
            </div>

            <div className="flex-1 px-4 py-2 space-y-8">
                {navItems.map((section, idx) => (
                    <div key={idx}>
                        <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3 px-2" style={{ color: 'var(--text-muted)' }}>
                            {section.category}
                        </h3>
                        <div className="space-y-1">
                            {section.items.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        className="sidebar-link"
                                        style={({ isActive }) => ({
                                            backgroundColor: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                                            color: isActive ? 'var(--primary)' : 'var(--text-dim)',
                                        })}
                                    >
                                        <Icon size={18} style={{ color: 'inherit' }} />
                                        <span className="text-sm font-medium">{item.name}</span>
                                    </NavLink>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 border-t border-light" style={{ borderColor: 'var(--border-light)' }}>
                <div className="flex items-center gap-3 px-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary" style={{ background: 'linear-gradient(to right, var(--primary), var(--secondary))' }}></div>
                    <div>
                        <p className="text-sm font-medium text-main" style={{ color: 'var(--text-main)' }}>Admin User</p>
                        <p className="text-xs text-muted" style={{ color: 'var(--text-muted)' }}>admin@lockene.ai</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
