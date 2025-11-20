import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Orchestrator from './pages/Orchestrator';
import Tenants from './pages/Tenants';
import Leads from './pages/Leads';
import Conversations from './pages/Conversations';
import Tickets from './pages/Tickets';
import VectorSearch from './pages/VectorSearch';
import Security from './pages/Security';
import PlaceholderPage from './components/PlaceholderPage';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="orchestrator" element={<Orchestrator />} />

                {/* Agents */}
                <Route path="agents/onboarding" element={<PlaceholderPage title="Onboarding Agent" />} />
                <Route path="agents/integration" element={<PlaceholderPage title="Integration Agent" />} />
                <Route path="agents/role" element={<PlaceholderPage title="Role Agent" />} />
                <Route path="agents/sales" element={<PlaceholderPage title="Sales Agent" />} />
                <Route path="agents/voice" element={<PlaceholderPage title="Voice SDR Agent" />} />
                <Route path="agents/support" element={<PlaceholderPage title="Support Agent" />} />
                <Route path="agents/kb" element={<PlaceholderPage title="Knowledge Base Agent" />} />
                <Route path="agents/sync" element={<PlaceholderPage title="CRM Sync Agent" />} />
                <Route path="agents/analytics" element={<PlaceholderPage title="Analytics Agent" />} />
                <Route path="agents/security" element={<Security />} />

                {/* Data & Ops */}
                <Route path="data/tenants" element={<Tenants />} />
                <Route path="data/leads" element={<Leads />} />
                <Route path="data/conversations" element={<Conversations />} />
                <Route path="data/tickets" element={<Tickets />} />
                <Route path="data/vector-search" element={<VectorSearch />} />
            </Route>
        </Routes>
    );
}

export default App;
