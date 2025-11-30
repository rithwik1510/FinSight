import { useState } from 'react';
import MagneticButton from './MagneticButton';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, TrendingDown, Plus, Calendar, DollarSign, Upload, Layers, Settings } from 'lucide-react';
import ExpenseUploader from './ExpenseUploader';
import InsightsView from './InsightsView';
import SwipeCategorizer from './SwipeCategorizer';
import SettingsModal from './SettingsModal';
import { useFinance } from '../context/FinanceContext.jsx';
import { parseCSV, categorizeTransaction } from '../utils/categorizer';
import '../styles/Dashboard.css';

const Dashboard = () => {
    const {
        currentView,
        setCurrentView,
        addTransaction,
        addTransactions,
        getStats,
        isSwipeMode,
        setIsSwipeMode,
        currency,
        transactions // Destructure transactions
    } = useFinance();

    const [isUploaderOpen, setIsUploaderOpen] = useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [analysisType, setAnalysisType] = useState('expense'); // State for Analysis toggle

    // New Entry State
    const [newEntryType, setNewEntryType] = useState('expense');
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    const stats = getStats();

    const handleUpload = (csvText) => {
        const txns = parseCSV(csvText);
        addTransactions(txns);
    };

    const handleAddTransaction = () => {
        if (!description || !amount) return;

        const category = newEntryType === 'income' ? 'Income' : categorizeTransaction(description, parseFloat(amount));

        const newTxn = {
            id: Date.now().toString(),
            date,
            description,
            amount: parseFloat(amount),
            type: newEntryType,
            category
        };

        addTransaction(newTxn);

        // Reset form
        setDescription('');
        setAmount('');
    };

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency
        }).format(val);
    };

    // Prepare Analysis Data
    const analysisData = transactions
        .filter(t => t.type === analysisType)
        .reduce((acc, t) => {
            const existing = acc.find(i => i.name === t.category);
            if (existing) {
                existing.value += t.amount;
            } else {
                acc.push({ name: t.category, value: t.amount });
            }
            return acc;
        }, [])
        .sort((a, b) => b.value - a.value)
        .slice(0, 5); // Top 5 categories

    // Recent Activity Data
    const recentTransactions = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

    return (
        <div className="dashboard-container">
            <ExpenseUploader
                isOpen={isUploaderOpen}
                onClose={() => setIsUploaderOpen(false)}
                onUpload={handleUpload}
            />

            <SettingsModal
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
            />

            {isSwipeMode && <SwipeCategorizer onClose={() => setIsSwipeMode(false)} />}

            {/* Header Section */}
            <header className="dashboard-header">
                <div className="logo-section">
                    <div className="logo-icon">
                        <TrendingUp size={24} color="white" />
                    </div>
                    <h1 className="app-title">Finsight</h1>
                </div>
                <div className="header-actions">
                    <button
                        className={`btn-pill ${currentView === 'overview' ? 'active' : ''}`}
                        onClick={() => setCurrentView('overview')}
                    >
                        Overview
                    </button>
                    <button
                        className={`btn-pill ${currentView === 'insights' ? 'active' : ''}`}
                        onClick={() => setCurrentView('insights')}
                    >
                        Insights
                    </button>
                </div>
                <div className="header-settings">
                    <button
                        className="btn-icon"
                        title="Categorize Mode"
                        onClick={() => setIsSwipeMode(true)}
                    >
                        <Layers size={20} />
                    </button>
                    <button
                        className="btn-icon"
                        title="Settings"
                        onClick={() => setIsSettingsOpen(true)}
                    >
                        <Settings size={20} />
                    </button>
                </div>
            </header>

            {/* Net Worth Banner */}
            <motion.section
                className="net-worth-banner glass-panel"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="net-worth-content">
                    <span className="label-sm">TOTAL NET WORTH</span>
                    <h2 className="net-worth-value">{formatCurrency(stats.netWorth)}</h2>
                </div>
                <div className="net-worth-stats">
                    <div className="stat-pill income">
                        <div className="stat-icon"><TrendingUp size={14} /></div>
                        <div className="stat-info">
                            <span className="stat-label">INCOME</span>
                            <span className="stat-value">{formatCurrency(stats.income)}</span>
                        </div>
                    </div>
                    <div className="stat-pill expense">
                        <div className="stat-icon"><TrendingDown size={14} /></div>
                        <div className="stat-info">
                            <span className="stat-label">EXPENSE</span>
                            <span className="stat-value">{formatCurrency(stats.expense)}</span>
                        </div>
                    </div>
                </div>
            </motion.section>

            {/* Main Grid */}
            <div className="dashboard-grid">
                {/* Left Column */}
                <div className="grid-column">
                    {/* New Entry */}
                    <motion.div
                        className="grid-card glass-panel"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <div className="card-header">
                            <h3>New Entry</h3>
                            <p className="card-subtitle">Track a new financial movement.</p>
                        </div>

                        <div className="entry-type-toggle">
                            <button
                                className={`type-btn ${newEntryType === 'expense' ? 'active' : ''}`}
                                onClick={() => setNewEntryType('expense')}
                            >
                                <TrendingDown size={16} /> Expense
                            </button>
                            <button
                                className={`type-btn ${newEntryType === 'income' ? 'active' : ''}`}
                                onClick={() => setNewEntryType('income')}
                            >
                                <TrendingUp size={16} /> Income
                            </button>
                        </div>

                        <div className="input-group">
                            <label>WHAT WAS IT?</label>
                            <input
                                type="text"
                                placeholder="e.g. Starbucks, Client Payment"
                                className="input-field"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>

                        <div className="row-inputs">
                            <div className="input-group">
                                <label>AMOUNT</label>
                                <div className="amount-input-wrapper">
                                    <DollarSign size={14} className="input-icon" />
                                    <input
                                        type="number"
                                        placeholder="0.00"
                                        className="input-field"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="input-group">
                                <label>DATE</label>
                                <div className="date-input-wrapper">
                                    <input
                                        type="date"
                                        className="input-field"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <MagneticButton
                            className="btn-primary"
                            onClick={handleAddTransaction}
                        >
                            <Plus size={18} /> Add Transaction
                        </MagneticButton>
                    </motion.div>

                    {/* Import Data Card */}
                    <motion.div
                        className="grid-card glass-panel compact-card"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 }}
                        style={{ marginTop: 'var(--spacing-lg)', minHeight: 'auto' }}
                    >
                        <div className="card-header row">
                            <h3>Import Data</h3>
                        </div>
                        <div className="import-area">
                            <p className="text-muted" style={{ fontSize: '12px', marginBottom: '12px' }}>
                                Upload your bank statement (CSV) to automatically categorize expenses.
                            </p>
                            <button className="btn-secondary" onClick={() => setIsUploaderOpen(true)}>
                                <Upload size={16} /> Upload CSV
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Center & Right Columns (Overview vs Insights) */}
                <AnimatePresence mode="wait">
                    {currentView === 'overview' ? (
                        <>
                            {/* Center Column: Analysis */}
                            <motion.div
                                key="overview-center"
                                className="grid-card glass-panel"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                transition={{ delay: 0.2 }}
                            >
                                <div className="card-header row">
                                    <h3>Analysis</h3>
                                    <div className="toggle-pill">
                                        <button
                                            className={analysisType === 'expense' ? 'active' : ''}
                                            onClick={() => setAnalysisType('expense')}
                                        >
                                            Expenses
                                        </button>
                                        <button
                                            className={analysisType === 'income' ? 'active' : ''}
                                            onClick={() => setAnalysisType('income')}
                                        >
                                            Income
                                        </button>
                                    </div>
                                </div>
                                <div className="chart-container" style={{ height: '300px', width: '100%' }}>
                                    {analysisData.length > 0 ? (
                                        <ul className="analysis-list">
                                            {analysisData.map((item, index) => (
                                                <li key={index} className="analysis-item" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', padding: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                                                    <span style={{ color: 'var(--text-secondary)' }}>{item.name}</span>
                                                    <span style={{ fontWeight: '600' }}>{formatCurrency(item.value)}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <div className="empty-state">
                                            <p>No data available for {analysisType}</p>
                                        </div>
                                    )}
                                </div>
                            </motion.div>

                            {/* Right Column: Recent Activity */}
                            <motion.div
                                key="overview-right"
                                className="grid-card glass-panel"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ delay: 0.3 }}
                            >
                                <div className="card-header row">
                                    <h3>Recent Activity</h3>
                                    <span className="badge">{transactions.length} Total</span>
                                </div>
                                <div className="activity-list" style={{ overflowY: 'auto', maxHeight: '400px' }}>
                                    {recentTransactions.length > 0 ? (
                                        recentTransactions.map((txn) => (
                                            <div key={txn.id} className="activity-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                <div style={{ display: 'flex', flexDirection: 'column' }}>
                                                    <span style={{ fontWeight: '500' }}>{txn.description}</span>
                                                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{txn.date} • {txn.category}</span>
                                                </div>
                                                <span style={{ color: txn.type === 'income' ? 'var(--success)' : 'var(--text-primary)', fontWeight: '600' }}>
                                                    {txn.type === 'income' ? '+' : '-'}{formatCurrency(txn.amount)}
                                                </span>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="empty-state">
                                            <div className="empty-icon">?</div>
                                            <p>No transactions yet.</p>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </>
                    ) : (
                        <div className="insights-wrapper" style={{ gridColumn: '2 / -1' }}>
                            <InsightsView />
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Dashboard;
