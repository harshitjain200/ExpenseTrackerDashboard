import React, { useMemo } from 'react';
import { useFinanceContext } from '../context/FinanceContext';
import { DollarSign, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import './Overview.css';

const Overview = () => {
  const { transactions, theme } = useFinanceContext();

  const stats = useMemo(() => {
    let income = 0;
    let expenses = 0;
    
    transactions.forEach(t => {
      if (t.type === 'income') income += Number(t.amount);
      if (t.type === 'expense') expenses += Number(t.amount);
    });

    return {
      income,
      expenses,
      balance: income - expenses
    };
  }, [transactions]);

  const trendData = useMemo(() => {
    // Group by date to show balance trend
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    const data = [];
    let currentBalance = 0;
    
    const aggregatedByDate = {};
    sorted.forEach(t => {
      if (!aggregatedByDate[t.date]) aggregatedByDate[t.date] = { income: 0, expense: 0 };
      if (t.type === 'income') aggregatedByDate[t.date].income += Number(t.amount);
      if (t.type === 'expense') aggregatedByDate[t.date].expense += Number(t.amount);
    });

    Object.keys(aggregatedByDate).sort().forEach(date => {
      currentBalance += aggregatedByDate[date].income - aggregatedByDate[date].expense;
      data.push({
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        balance: currentBalance
      });
    });
    return data.length > 0 ? data : [{ date: 'Today', balance: 0 }];
  }, [transactions]);

  const categoryData = useMemo(() => {
    const expensesByCategory = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + Number(t.amount);
    });
    
    return Object.keys(expensesByCategory).map(name => ({
      name,
      value: expensesByCategory[name]
    })).sort((a, b) => b.value - a.value);
  }, [transactions]);

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
  const textColor = theme === 'dark' ? '#cbd5e1' : '#64748b';

  return (
    <div className="overview-section">
      <div className="summary-cards">
        <div className="summary-card glass-panel">
          <div className="summary-icon-wrapper balance">
            <DollarSign size={24} />
          </div>
          <div className="summary-details">
            <h3>Total Balance</h3>
            <p>${stats.balance.toLocaleString()}</p>
          </div>
        </div>
        
        <div className="summary-card glass-panel">
          <div className="summary-icon-wrapper income">
            <ArrowUpRight size={24} />
          </div>
          <div className="summary-details">
            <h3>Total Income</h3>
            <p>${stats.income.toLocaleString()}</p>
          </div>
        </div>

        <div className="summary-card glass-panel">
          <div className="summary-icon-wrapper expense">
            <ArrowDownRight size={24} />
          </div>
          <div className="summary-details">
            <h3>Total Expenses</h3>
            <p>${stats.expenses.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-card glass-panel">
          <h3>Balance Trend</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface-color)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Area type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card glass-panel">
          <h3>Spending by Category</h3>
          <div className="chart-container">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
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
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--surface-color)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    formatter={(value) => [`$${value}`, 'Amount']}
                  />
                  <Legend wrapperStyle={{ color: textColor, fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                No expense data available
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
