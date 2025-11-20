import React, { useState } from 'react';
import { Search, Database, FileText, Zap, ArrowRight } from 'lucide-react';

const MOCK_RESULTS = [
    { id: 1, score: 0.92, content: 'To reset your password, go to Settings > Security and click on "Reset Password". You will receive an email with instructions.', source: 'User Guide.pdf', page: 12 },
    { id: 2, score: 0.85, content: 'Password policies require at least 8 characters, one uppercase letter, one number, and one special character.', source: 'Security Policy.docx', page: 3 },
    { id: 3, score: 0.78, content: 'If you are unable to log in, please contact support@lockene.ai for assistance with account recovery.', source: 'FAQ.md', page: 1 },
];

const VectorSearch = () => {
    const [query, setQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [results, setResults] = useState([]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!query) return;

        setIsSearching(true);
        // Simulate API call
        setTimeout(() => {
            setResults(MOCK_RESULTS);
            setIsSearching(false);
        }, 1000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow">
                    <Database size={32} className="text-white" />
                </div>
                <h1 className="text-4xl font-bold">Vector Knowledge Search</h1>
                <p className="text-muted text-lg max-w-2xl mx-auto">
                    Test the semantic search capabilities of your knowledge base.
                    Queries are embedded and matched against the vector database.
                </p>
            </div>

            <form onSubmit={handleSearch} className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Search className="text-muted" size={24} />
                </div>
                <input
                    type="text"
                    placeholder="Ask a question or search for information..."
                    className="w-full bg-card border border-light rounded-xl pl-14 pr-32 py-6 text-lg text-main shadow-lg focus:outline-none focus:border-primary transition-all"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-light)', color: 'var(--text-main)' }}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button
                    type="submit"
                    disabled={isSearching || !query}
                    className="absolute right-3 top-3 bottom-3 btn-primary px-6 rounded-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSearching ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Searching
                        </>
                    ) : (
                        <>
                            Search <ArrowRight size={18} />
                        </>
                    )}
                </button>
            </form>

            {results.length > 0 && (
                <div className="space-y-6 animate-fade-in">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <Zap size={20} className="text-yellow-400" />
                            Top Results
                        </h2>
                        <span className="text-sm text-muted">Found {results.length} matches in 0.42s</span>
                    </div>

                    <div className="space-y-4">
                        {results.map((result) => (
                            <div key={result.id} className="card p-6 hover:border-primary/50 transition-colors group">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-2 text-sm text-primary font-medium bg-primary/10 px-2 py-1 rounded">
                                        <FileText size={14} />
                                        {result.source}
                                    </div>
                                    <span className="text-xs font-mono text-muted bg-white/5 px-2 py-1 rounded">
                                        Score: {result.score}
                                    </span>
                                </div>
                                <p className="text-lg text-main leading-relaxed mb-4">
                                    {result.content}
                                </p>
                                <div className="flex items-center justify-between text-sm text-muted">
                                    <span>Page {result.page}</span>
                                    <button className="text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 hover:underline">
                                        View Source <ArrowRight size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default VectorSearch;
