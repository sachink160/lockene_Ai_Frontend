import React from 'react';

const Table = ({ headers, children }) => {
    return (
        <div className="w-full overflow-x-auto rounded-xl border border-light bg-card/50 backdrop-blur-sm" style={{ borderColor: 'var(--border-light)', backgroundColor: 'rgba(28, 31, 51, 0.5)' }}>
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-light" style={{ borderColor: 'var(--border-light)' }}>
                        {headers.map((header, idx) => (
                            <th key={idx} className="p-4 text-xs font-semibold text-muted uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-light" style={{ borderColor: 'var(--border-light)' }}>
                    {children}
                </tbody>
            </table>
        </div>
    );
};

export const TableRow = ({ children, onClick }) => (
    <tr
        onClick={onClick}
        className="group hover:bg-white/5 transition-colors cursor-pointer"
    >
        {children}
    </tr>
);

export const TableCell = ({ children, className = '' }) => (
    <td className={`p-4 text-sm text-dim group-hover:text-main transition-colors ${className}`} style={{ color: 'var(--text-dim)' }}>
        {children}
    </td>
);

export default Table;
