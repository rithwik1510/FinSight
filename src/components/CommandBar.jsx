import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, TrendingUp, Wallet } from 'lucide-react';
import '../styles/CommandBar.css';

const CommandBar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.ctrlKey && e.key === 'k') {
                e.preventDefault();
                setIsOpen(prev => !prev);
            }
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const actions = [
        { id: 'add', label: 'Add New Transaction', icon: <Plus size={18} />, shortcut: 'N' },
        { id: 'insights', label: 'View Insights', icon: <TrendingUp size={18} />, shortcut: 'I' },
        { id: 'budget', label: 'Check Budget', icon: <Wallet size={18} />, shortcut: 'B' },
    ];

    const filteredActions = actions.filter(action =>
        action.label.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="command-overlay" onClick={() => setIsOpen(false)}>
                    <motion.div
                        className="command-modal glass-panel"
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="command-input-wrapper">
                            <Search className="command-icon" size={20} />
                            <input
                                type="text"
                                placeholder="Type a command or search..."
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                                autoFocus
                                className="command-input"
                            />
                            <span className="command-shortcut">ESC</span>
                        </div>

                        <div className="command-list">
                            {filteredActions.map(action => (
                                <div key={action.id} className="command-item">
                                    <span className="command-item-icon">{action.icon}</span>
                                    <span className="command-item-label">{action.label}</span>
                                    <span className="command-item-shortcut">{action.shortcut}</span>
                                </div>
                            ))}
                            {filteredActions.length === 0 && (
                                <div className="command-empty">No results found</div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default CommandBar;
