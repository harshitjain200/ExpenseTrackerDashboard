import React, { useState, useMemo } from 'react';
import { useFinanceContext } from '../context/FinanceContext';
import { Search, Plus, Edit2, Trash2, X } from 'lucide-react';
import './Transactions.css';

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>
        {children}
      </div>
    </div>
  );
};

const Transactions = () => {
  const { transactions, role, addTransaction, editTransaction, deleteTransaction } = useFinanceContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '', amount: '', category: '', type: 'expense', date: new Date().toISOString().split('T')[0]
  });

  const filteredAndSorted = useMemo(() => {
    let result = transactions.filter(t => 
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      t.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    result.sort((a, b) => {
      if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'amount-desc') return Number(b.amount) - Number(a.amount);
      if (sortBy === 'amount-asc') return Number(a.amount) - Number(b.amount);
      return 0;
    });

    return result;
  }, [transactions, searchTerm, sortBy]);

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({ ...item });
    } else {
      setEditingItem(null);
      setFormData({ name: '', amount: '', category: '', type: 'expense', date: new Date().toISOString().split('T')[0] });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingItem) {
      editTransaction({ ...formData, id: editingItem.id, amount: Number(formData.amount) });
    } else {
      addTransaction({ ...formData, amount: Number(formData.amount) });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="transactions-section glass-panel">
      <div className="transactions-header">
        <h3>Recent Transactions</h3>
        <div className="transactions-controls">
          <div className="search-box">
            <Search size={18} className="text-muted" />
            <input 
              type="text" 
              placeholder="Search by name or category..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="sort-select" 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Amount (High to Low)</option>
            <option value="amount-asc">Amount (Low to High)</option>
          </select>
          {role === 'admin' && (
            <button className="btn btn-primary" onClick={() => handleOpenModal()}>
              <Plus size={18} /> Add New
            </button>
          )}
        </div>
      </div>

      <div className="table-container">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Name</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              {role === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredAndSorted.length > 0 ? (
              filteredAndSorted.map(t => (
                <tr key={t.id}>
                  <td>{new Date(t.date).toLocaleDateString()}</td>
                  <td><strong>{t.name}</strong></td>
                  <td>{t.category}</td>
                  <td>
                    <span className={`badge`} style={{
                      backgroundColor: t.type === 'income' ? 'var(--success-bg)' : 'var(--danger-bg)',
                      color: t.type === 'income' ? 'var(--success-color)' : 'var(--danger-color)'
                    }}>
                      {t.type}
                    </span>
                  </td>
                  <td className={t.type === 'income' ? 'text-success' : 'text-danger'}>
                    {t.type === 'income' ? '+' : '-'}${Number(t.amount).toLocaleString()}
                  </td>
                  {role === 'admin' && (
                    <td>
                      <div className="action-buttons">
                        <button className="icon-btn" onClick={() => handleOpenModal(t)}>
                          <Edit2 size={16} />
                        </button>
                        <button className="icon-btn delete" onClick={() => deleteTransaction(t.id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={role === 'admin' ? 6 : 5} style={{ textAlign: 'center', padding: '2rem' }} className="text-muted">
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingItem ? 'Edit Transaction' : 'Add Transaction'}>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" className="input-field" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Grocery Store" />
          </div>
          <div className="form-group">
            <label>Amount ($)</label>
            <input type="number" step="0.01" min="0" className="input-field" required value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Category</label>
            <input type="text" className="input-field" required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} placeholder="e.g. Food" />
          </div>
          <div className="form-group">
            <label>Type</label>
            <select className="select-field" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div className="form-group">
            <label>Date</label>
            <input type="date" className="input-field" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">{editingItem ? 'Save Changes' : 'Add Transaction'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Transactions;
