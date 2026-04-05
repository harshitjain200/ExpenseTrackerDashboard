import React from 'react';
import { FinanceProvider } from './context/FinanceContext';
import Header from './components/Header';
import Overview from './components/Overview';
import Insights from './components/Insights';
import Transactions from './components/Transactions';
import './App.css';

function App() {
  return (
    <FinanceProvider>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <div className="top-row">
            <Overview />
            <Insights />
          </div>
          <Transactions />
        </main>
      </div>
    </FinanceProvider>
  );
}

export default App;
