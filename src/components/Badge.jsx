import React from 'react';

const variants = {
    default: { bg: 'rgba(255, 255, 255, 0.1)', text: 'var(--text-main)' },
    success: { bg: 'rgba(74, 222, 128, 0.1)', text: '#4ade80' },
    warning: { bg: 'rgba(250, 204, 21, 0.1)', text: '#facc15' },
    error: { bg: 'rgba(248, 113, 113, 0.1)', text: '#f87171' },
    primary: { bg: 'rgba(99, 102, 241, 0.1)', text: 'var(--primary)' },
};

const Badge = ({ children, variant = 'default' }) => {
    const style = variants[variant] || variants.default;

    return (
        <span
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
            style={{ backgroundColor: style.bg, color: style.text }}
        >
            {children}
        </span>
    );
};

export default Badge;
