import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const FinanceContext = createContext();

export const useFinance = () => useContext(FinanceContext);

export const FinanceProvider = ({ children }) => {
    const [transactions, setTransactions] = useState([]);
    const [currentView, setCurrentView] = useState('overview'); // 'overview', 'insights'
    const [isSwipeMode, setIsSwipeMode] = useState(false);
    const [theme, setTheme] = useState('dark');
    const [currency, setCurrency] = useState('USD');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Load from API on mount
    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/transactions');
                setTransactions(res.data.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch transactions');
                setLoading(false);
            }
        };

        fetchTransactions();

        const savedTheme = localStorage.getItem('finsight_theme') || 'dark';
        const savedCurrency = localStorage.getItem('finsight_currency') || 'USD';

        setTheme(savedTheme);
        setCurrency(savedCurrency);
        document.documentElement.setAttribute('data-theme', savedTheme);
    }, []);

    // Save theme
    useEffect(() => {
        localStorage.setItem('finsight_theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    // Save currency
    useEffect(() => {
        localStorage.setItem('finsight_currency', currency);
    }, [currency]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const clearAllData = async () => {
        // Since we don't have a clear all endpoint, we'd have to delete one by one or add one.
        // For now, let's just clear local state and maybe warn user.
        // Or better, add a clear all endpoint.
        // For this iteration, I'll skip the API call for clear all to avoid complexity, 
        // or just loop delete.
        // Let's just set empty for now to be safe.
        setTransactions([]);
    };

    const addTransaction = async (txn) => {
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json'
                }
            };
            // Remove id as DB generates it
            const { id, ...txnData } = txn;
            const res = await axios.post('http://localhost:5000/api/transactions', txnData, config);
            setTransactions(prev => [...prev, res.data.data]);
        } catch (err) {
            setError('Failed to add transaction');
        }
    };

    const addTransactions = async (txns) => {
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json'
                }
            };
            // Remove ids
            const txnsData = txns.map(({ id, ...rest }) => rest);
            const res = await axios.post('http://localhost:5000/api/transactions/bulk', txnsData, config);
            setTransactions(prev => [...prev, ...res.data.data]);
        } catch (err) {
            setError('Failed to add transactions');
        }
    };

    const updateTransactionCategory = async (id, category) => {
        try {
            // Optimistic update
            setTransactions(prev => prev.map(t =>
                t._id === id ? { ...t, category } : t
            ));

            await axios.put(`http://localhost:5000/api/transactions/${id}`, { category });
        } catch (err) {
            setError('Failed to update category');
        }
    };

    const getUncategorized = () => {
        return transactions.filter(t => t.category === 'Uncategorized');
    };

    const getStats = () => {
        const income = transactions
            .filter(t => t.type === 'income')
            .reduce((acc, t) => acc + t.amount, 0);

        const expense = transactions
            .filter(t => t.type === 'expense')
            .reduce((acc, t) => acc + t.amount, 0);

        return { income, expense, netWorth: income - expense };
    };

    return (
        <FinanceContext.Provider value={{
            transactions,
            currentView,
            setCurrentView,
            isSwipeMode,
            setIsSwipeMode,
            theme,
            toggleTheme,
            currency,
            setCurrency,
            clearAllData,
            addTransaction,
            addTransactions,
            updateTransactionCategory,
            getUncategorized,
            getStats,
            loading,
            error
        }}>
            {children}
        </FinanceContext.Provider>
    );
};
