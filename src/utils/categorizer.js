export const categorizeTransaction = (description, amount) => {
    const desc = description.toLowerCase();

    // Rules
    const categories = {
        'Groceries': ['mart', 'grocery', 'supermarket', 'whole foods', 'trader joes', 'costco', 'kroger'],
        'Dining': ['restaurant', 'cafe', 'coffee', 'starbucks', 'mcdonalds', 'burger', 'pizza', 'sushi', 'eats', 'doordash', 'uber eats'],
        'Transport': ['uber', 'lyft', 'gas', 'shell', 'bp', 'exxon', 'parking', 'metro', 'train', 'bus', 'airline', 'flight'],
        'Shopping': ['amazon', 'target', 'walmart', 'clothing', 'nike', 'zara', 'h&m', 'mall', 'store'],
        'Entertainment': ['netflix', 'spotify', 'hulu', 'disney', 'cinema', 'movie', 'ticket', 'game', 'steam', 'nintendo'],
        'Utilities': ['electric', 'water', 'gas', 'internet', 'wifi', 'phone', 'att', 'verizon', 't-mobile', 'comcast'],
        'Health': ['pharmacy', 'cvs', 'walgreens', 'doctor', 'hospital', 'gym', 'fitness', 'health'],
        'Income': ['payroll', 'salary', 'deposit', 'transfer from', 'refund']
    };

    for (const [category, keywords] of Object.entries(categories)) {
        if (keywords.some(keyword => desc.includes(keyword))) {
            return category;
        }
    }

    return 'Uncategorized';
};

export const parseCSV = (csvText) => {
    const lines = csvText.split('\n');
    const transactions = [];

    // Basic parsing assuming standard columns (Date, Description, Amount)
    // This is a simplified parser. In a real app, we'd use a library or smarter detection.

    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        const parts = line.split(',');
        if (parts.length >= 3) {
            // Attempt to identify columns loosely
            const date = parts[0];
            const description = parts[1];
            const amount = parseFloat(parts[2].replace(/[^0-9.-]+/g, ''));

            if (!isNaN(amount)) {
                transactions.push({
                    id: `txn-${i}`,
                    date,
                    description,
                    amount: Math.abs(amount),
                    type: amount < 0 ? 'expense' : 'income',
                    category: categorizeTransaction(description, amount)
                });
            }
        }
    }

    return transactions;
};
