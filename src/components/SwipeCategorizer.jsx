import { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { Check, X, Tag } from 'lucide-react';
import { useFinance } from '../context/FinanceContext.jsx';
import '../styles/SwipeCategorizer.css';

const SwipeCard = ({ transaction, onSwipe }) => {
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-30, 30]);
    const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);
    const background = useTransform(
        x,
        [-200, 0, 200],
        ['rgba(255, 0, 85, 0.2)', 'rgba(18, 18, 18, 0.8)', 'rgba(0, 255, 157, 0.2)']
    );

    const handleDragEnd = (event, info) => {
        if (info.offset.x > 100) {
            onSwipe('right');
        } else if (info.offset.x < -100) {
            onSwipe('left');
        }
    };

    return (
        <motion.div
            className="swipe-card glass-panel"
            style={{ x, rotate, opacity, background }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <div className="card-content">
                <span className="txn-date">{transaction.date}</span>
                <h2 className="txn-desc">{transaction.description}</h2>
                <h1 className="txn-amount">${transaction.amount.toFixed(2)}</h1>
                <div className="swipe-hint">
                    <span className="left-hint">Skip</span>
                    <span className="right-hint">Categorize</span>
                </div>
            </div>
        </motion.div>
    );
};

const SwipeCategorizer = ({ onClose }) => {
    const { getUncategorized, updateTransactionCategory } = useFinance();
    const [queue, setQueue] = useState(getUncategorized());
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleSwipe = (direction) => {
        if (direction === 'right') {
            // For now, just auto-assign 'Groceries' as a demo, in real app show category picker
            const txn = queue[currentIndex];
            updateTransactionCategory(txn.id, 'Groceries');
        }

        setTimeout(() => {
            setCurrentIndex(prev => prev + 1);
        }, 200);
    };

    if (currentIndex >= queue.length) {
        return (
            <div className="swipe-overlay">
                <div className="swipe-finished glass-panel">
                    <Check size={48} color="#00ff9d" />
                    <h2>All Caught Up!</h2>
                    <button onClick={onClose} className="btn-primary">Back to Dashboard</button>
                </div>
            </div>
        );
    }

    return (
        <div className="swipe-overlay">
            <div className="swipe-container">
                <div className="swipe-header">
                    <h3>Categorize Transactions</h3>
                    <button onClick={onClose}><X size={24} /></button>
                </div>
                <div className="cards-stack">
                    <AnimatePresence>
                        <SwipeCard
                            key={queue[currentIndex].id}
                            transaction={queue[currentIndex]}
                            onSwipe={handleSwipe}
                        />
                    </AnimatePresence>
                </div>
                <div className="swipe-controls">
                    <button onClick={() => handleSwipe('left')} className="btn-circle reject"><X /></button>
                    <button onClick={() => handleSwipe('right')} className="btn-circle accept"><Check /></button>
                </div>
            </div>
        </div>
    );
};

export default SwipeCategorizer;
