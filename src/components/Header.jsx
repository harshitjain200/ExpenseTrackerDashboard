import React from 'react';
import { useFinanceContext } from '../context/FinanceContext';
import { Moon, Sun, Wallet } from 'lucide-react';
import './Header.css';

const Header = () => {
  const { role, setRole, theme, setTheme } = useFinanceContext();

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="header">
      <div className="header-left">
        <Wallet className="logo-icon" size={28} />
        <h1 className="header-title">FinanceFlow</h1>
      </div>
      
      <div className="header-right">
        <div className="role-switcher">
          <label htmlFor="role-select" className="text-muted">Viewing as:</label>
          <select 
            id="role-select"
            className="role-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        
        <button 
          className="theme-toggle" 
          onClick={toggleTheme}
          aria-label="Toggle Theme"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
