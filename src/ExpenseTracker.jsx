import React, { useState, useEffect } from 'react';
import './ExpenseTracker.css';

const ExpenseTracker = () => {
  const [expenses, setExpenses] = useState(() => 
    JSON.parse(localStorage.getItem('expenses')) || []
  );
  const [form, setForm] = useState({
    category: '',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setExpenses([...expenses, { ...form, id: Date.now(), amount: parseFloat(form.amount) }]);
    setForm({ category: '', amount: '', description: '', date: new Date().toISOString().split('T')[0] });
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="container">
      <h1>Daily Expense Manager</h1>
      
      <div className="expense-form">
        <h2>Add New Expense</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Category</label>
            <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} required>
              <option value="">Select Category</option>
              <option value="Travel">Travel for Job</option>
              <option value="Food">Food Expense</option>
              <option value="Medical">Medical Expense</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Amount</label>
            <input type="number" step="0.01" min="0" value={form.amount} 
              onChange={(e) => setForm({...form, amount: e.target.value})} required />
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <input type="text" value={form.description} 
              onChange={(e) => setForm({...form, description: e.target.value})} required />
          </div>
          
          <div className="form-group">
            <label>Date</label>
            <input type="date" value={form.date} 
              onChange={(e) => setForm({...form, date: e.target.value})} required />
          </div>
          
          <button type="submit" className="btn-add">Add Expense</button>
        </form>
      </div>
      
      <div className="expense-summary">
        <h2>Total Expenses: ${total.toFixed(2)}</h2>
      </div>
      
      <div className="expense-list">
        <h2>Expense History</h2>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {expenses.sort((a, b) => new Date(b.date) - new Date(a.date)).map(exp => (
              <tr key={exp.id}>
                <td>{exp.date}</td>
                <td><span className={`category-badge category-${exp.category}`}>{exp.category}</span></td>
                <td>{exp.description}</td>
                <td>${exp.amount.toFixed(2)}</td>
                <td><button className="btn-delete" onClick={() => deleteExpense(exp.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpenseTracker;
