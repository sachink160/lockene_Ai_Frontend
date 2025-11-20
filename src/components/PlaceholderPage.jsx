import React from 'react';
import { Construction } from 'lucide-react';

const PlaceholderPage = ({ title }) => {
    return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 animate-pulse">
                <Construction size={40} className="text-primary" />
            </div>
            <h1 className="text-3xl font-bold mb-2">{title}</h1>
            <p className="text-muted max-w-md">
                This module is currently under development. The {title} agent will be online shortly.
            </p>
        </div>
    );
};

export default PlaceholderPage;
