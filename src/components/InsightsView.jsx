import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Lightbulb, TrendingUp, AlertTriangle } from 'lucide-react';
import { useFinance } from '../context/FinanceContext.jsx';
import '../styles/InsightsView.css';

const COLORS = ['#00f3ff', '#7000ff', '#ff0055', '#00ff9d', '#ffb800'];

const InsightsView = () => {
    const { transactions } = useFinance();

    // Prepare data for charts
    const categoryData = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => {
            const existing = acc.find(i => i.name === t.category);
            if (existing) {
                existing.value += t.amount;
            } else {
                acc.push({ name: t.category, value: t.amount });
            }
            return acc;
        }, [])
        .sort((a, b) => b.value - a.value);

    // Real trend data from transactions
    const trendData = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => {
            const dateStr = new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            const existing = acc.find(i => i.name === dateStr);
            if (existing) {
                existing.amount += t.amount;
            } else {
                acc.push({ name: dateStr, amount: t.amount, dateObj: new Date(t.date) });
            }
            return acc;
        }, [])
        .sort((a, b) => a.dateObj - b.dateObj)
        .map(({ name, amount }) => ({ name, amount }));

    // Fallback if no data
    if (trendData.length === 0) {
        trendData.push({ name: 'No Data', amount: 0 });
    }

    return (
        <motion.div
            className="insights-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
        >
            <div className="insights-grid">
                {/* Main Chart */}
                <div className="insight-card glass-panel wide">
                    <h3>Spending Trend</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={trendData}>
                                <defs>
                                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#00f3ff" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="name" stroke="#505050" />
                                <YAxis stroke="#505050" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#121212', border: '1px solid #333' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="amount" stroke="#00f3ff" fillOpacity={1} fill="url(#colorAmount)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Category Breakdown */}
                <div className="insight-card glass-panel">
                    <h3>Where Your Money Goes</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={categoryData.length > 0 ? categoryData : [{ name: 'No Data', value: 1 }]}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="legend">
                        {categoryData.slice(0, 3).map((entry, index) => (
                            <div key={index} className="legend-item">
                                <div className="dot" style={{ background: COLORS[index % COLORS.length] }} />
                                <span>{entry.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* AI Insights */}
                <div className="insight-card glass-panel">
                    <h3><Lightbulb size={18} className="icon-glow" /> AI Coach</h3>
                    <div className="ai-tips">
                        <div className="tip-item">
                            <AlertTriangle size={16} color="#ffb800" />
                            <p>You've spent <strong>20% more</strong> on Dining this month compared to last month.</p>
                        </div>
                        <div className="tip-item">
                            <TrendingUp size={16} color="#00ff9d" />
                            <p>Great job! You're on track to save <strong>$500</strong> this month.</p>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default InsightsView;
