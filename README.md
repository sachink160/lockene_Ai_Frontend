# Lockene Autonomous CRM Agent System

A fully autonomous AI CRM platform built with React, Vite, and Tailwind CSS.

## Features

- **Dashboard**: Real-time metrics and system health monitoring.
- **Orchestrator**: Status page for all autonomous agents (Onboarding, Sales, Support, etc.).
- **Tenant Management**: Multi-tenant CRUD operations.
- **Lead Management**: Lead tracking with scoring and status.
- **Conversations**: Unified inbox for SMS, Email, and WhatsApp.
- **Support Tickets**: Ticket management with priority and status.
- **Vector Search**: Testing UI for knowledge base semantic search.
- **Security Center**: Monitoring of anomalies, violations, and logs.

## Tech Stack

- **Frontend**: React, Vite
- **Styling**: Custom CSS variables (Premium Dark Theme), Tailwind CSS (utility classes)
- **Icons**: Lucide React
- **Charts**: Recharts
- **Routing**: React Router DOM

## Getting Started

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run the development server:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/components`: Reusable UI components (Layout, Sidebar, Table, Badge, etc.)
- `src/pages`: Main application pages (Dashboard, Tenants, Leads, Orchestrator, etc.)
- `src/index.css`: Global styles and theme variables.
