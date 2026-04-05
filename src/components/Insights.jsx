import React, { useMemo } from 'react';
import { useFinanceContext } from '../context/FinanceContext';
import { AlertCircle, TrendingUp, TrendingDown } from 'lucide-react';
import './Insights.css';

const Insights = () => {
  const { transactions } = useFinanceContext();

  const insights = useMemo(() => {
    if (transactions.length === 0) return [];

    const expenses = transactions.filter(t => t.type === 'expense');
    const income = transactions.filter(t => t.type === 'income');
    
    // Calculate highest spending category
    const categoryTotals = {};
    expenses.forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Number(t.amount);
    });
    
    let topCategory = '';
    let topCategoryAmount = 0;
    Object.entries(categoryTotals).forEach(([category, amount]) => {
      if (amount > topCategoryAmount) {
        topCategory = category;
        topCategoryAmount = amount;
      }
    });

    // Calculate largest single expense
    let largestExpense = expenses.length > 0 ? expenses[0] : null;
    expenses.forEach(t => {
      if (Number(t.amount) > Number(largestExpense?.amount || 0)) {
        largestExpense = t;
      }
    });

    const totalIncome = income.reduce((acc, t) => acc + Number(t.amount), 0);
    const totalExpense = expenses.reduce((acc, t) => acc + Number(t.amount), 0);
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) : 0;

    const insightsArr = [];

    if (topCategory) {
      insightsArr.push({
        id: 'top-category',
        type: 'warning',
        icon: <TrendingDown size={20} />,
        title: 'Top Spending Category',
        desc: `You spent the most on ${topCategory} ($${topCategoryAmount}). Consider setting a budget.`
      });
    }

    if (largestExpense) {
      insightsArr.push({
        id: 'largest-expense',
        type: 'info',
        icon: <AlertCircle size={20} />,
        title: 'Largest Expense',
        desc: `Your largest single expense was $${largestExpense.amount} for ${largestExpense.name}.`
      });
    }

    if (savingsRate > 0) {
      insightsArr.push({
        id: 'savings-rate',
        type: 'success',
        icon: <TrendingUp size={20} />,
        title: 'Healthy Savings',
        desc: `You are saving ${savingsRate}% of your income. Keep up the good work!`
      });
    } else if (totalExpense > totalIncome) {
      insightsArr.push({
        id: 'negative-savings',
        type: 'warning',
        icon: <TrendingDown size={20} />,
        title: 'Spending Alert',
        desc: `Your expenses currently exceed your income. Time to review your budget.`
      });
    }

    return insightsArr;
  }, [transactions]);

  return (
    <div className="insights-panel glass-panel" style={{ padding: '1.5rem' }}>
      <h3>Smart Insights</h3>
      <div className="insights-panel">
        {insights.length > 0 ? (
          insights.map(insight => (
            <div key={insight.id} className="insight-card">
              <div className={`insight-icon ${insight.type}`}>
                {insight.icon}
              </div>
              <div className="insight-content">
                <h4>{insight.title}</h4>
                <p>{insight.desc}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted">Not enough data to generate insights yet.</p>
        )}
      </div>
    </div>
  );
};

export default Insights;
