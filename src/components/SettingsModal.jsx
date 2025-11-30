import { motion, AnimatePresence } from 'framer-motion';
import { X, Moon, Sun, Trash2, Download, User, Shield } from 'lucide-react';
import { useFinance } from '../context/FinanceContext.jsx';
import '../styles/SettingsModal.css';

const SettingsModal = ({ isOpen, onClose }) => {
    const { theme, toggleTheme, clearAllData, currency, setCurrency } = useFinance();

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="settings-overlay" onClick={onClose}>
                    <motion.div
                        className="settings-modal glass-panel"
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="settings-header">
                            <h2>Settings</h2>
                            <button onClick={onClose} className="close-btn"><X size={20} /></button>
                        </div>

                        <div className="settings-content">
                            {/* Appearance Section */}
                            <section className="settings-section">
                                <h3>Appearance</h3>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <span className="setting-label">Theme Mode</span>
                                        <span className="setting-desc">Switch between Midnight Black and Day Light</span>
                                    </div>
                                    <div className="theme-toggle-wrapper">
                                        <button
                                            className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
                                            onClick={() => theme !== 'dark' && toggleTheme()}
                                        >
                                            <Moon size={16} /> Dark
                                        </button>
                                        <button
                                            className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
                                            onClick={() => theme !== 'light' && toggleTheme()}
                                        >
                                            <Sun size={16} /> Light
                                        </button>
                                    </div>
                                </div>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <span className="setting-label">Currency</span>
                                        <span className="setting-desc">Select your preferred currency</span>
                                    </div>
                                    <select
                                        className="currency-select"
                                        value={currency}
                                        onChange={(e) => setCurrency(e.target.value)}
                                    >
                                        <option value="USD">USD ($)</option>
                                        <option value="EUR">EUR (€)</option>
                                        <option value="GBP">GBP (£)</option>
                                        <option value="INR">INR (₹)</option>
                                        <option value="JPY">JPY (¥)</option>
                                        <option value="AUD">AUD (A$)</option>
                                        <option value="CAD">CAD (C$)</option>
                                        <option value="CNY">CNY (¥)</option>
                                    </select>
                                </div>
                            </section>

                            {/* Data Management */}
                            <section className="settings-section">
                                <h3>Data & Privacy</h3>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <span className="setting-label">Export Data</span>
                                        <span className="setting-desc">Download all your transactions as JSON</span>
                                    </div>
                                    <button className="btn-secondary small">
                                        <Download size={14} /> Export
                                    </button>
                                </div>
                                <div className="setting-item danger">
                                    <div className="setting-info">
                                        <span className="setting-label">Clear All Data</span>
                                        <span className="setting-desc">Permanently delete all local data</span>
                                    </div>
                                    <button className="btn-danger small" onClick={() => {
                                        if (confirm('Are you sure? This cannot be undone.')) clearAllData();
                                    }}>
                                        <Trash2 size={14} /> Clear
                                    </button>
                                </div>
                            </section>

                            {/* About */}
                            <section className="settings-section">
                                <h3>About</h3>
                                <div className="about-card">
                                    <Shield size={24} className="accent-icon" />
                                    <div>
                                        <h4>Privacy First</h4>
                                        <p>Finsight operates entirely on your device. No data is sent to any server.</p>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default SettingsModal;
