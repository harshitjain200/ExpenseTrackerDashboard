import React, { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext();

const initialTransactions = [
  { id: '1', date: '2023-11-01', amount: 4500, category: 'Salary', type: 'income', name: 'Tech Corp Inc' },
  { id: '2', date: '2023-11-02', amount: 1200, category: 'Housing', type: 'expense', name: 'Monthly Rent' },
  { id: '3', date: '2023-11-05', amount: 65, category: 'Food', type: 'expense', name: 'Groceries' },
  { id: '4', date: '2023-11-10', amount: 150, category: 'Utilities', type: 'expense', name: 'Electric Bill' },
  { id: '5', date: '2023-11-12', amount: 45, category: 'Transport', type: 'expense', name: 'Gas Station' },
  { id: '6', date: '2023-11-15', amount: 800, category: 'Freelance', type: 'income', name: 'Web Design Project' },
  { id: '7', date: '2023-11-20', amount: 120, category: 'Entertainment', type: 'expense', name: 'Concert Tickets' },
  { id: '8', date: '2023-11-25', amount: 55, category: 'Food', type: 'expense', name: 'Restaurant out' },
  { id: '9', date: '2023-11-28', amount: 15, category: 'Entertainment', type: 'expense', name: 'Streaming Services' }
];

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem('finance_role') || 'viewer';
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('finance_theme') || 'light';
  });

  // Persist state
  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finance_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('finance_theme', theme);
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [theme]);

  // Actions
  const addTransaction = (transaction) => {
    setTransactions([{ ...transaction, id: Date.now().toString() }, ...transactions]);
  };

  const editTransaction = (updatedTransaction) => {
    setTransactions(transactions.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <FinanceContext.Provider value={{
      transactions,
      role,
      setRole,
      theme,
      setTheme,
      addTransaction,
      editTransaction,
      deleteTransaction
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinanceContext = () => useContext(FinanceContext);
