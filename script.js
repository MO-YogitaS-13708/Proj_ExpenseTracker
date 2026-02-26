let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

const form = document.getElementById('expenseForm');
const tableBody = document.getElementById('expenseTableBody');
const totalAmountEl = document.getElementById('totalAmount');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const expense = {
        id: Date.now(),
        category: document.getElementById('category').value,
        amount: parseFloat(document.getElementById('amount').value),
        description: document.getElementById('description').value,
        date: document.getElementById('date').value
    };
    
    expenses.push(expense);
    saveExpenses();
    renderExpenses();
    form.reset();
});

function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

function renderExpenses() {
    tableBody.innerHTML = '';
    
    expenses.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(expense => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${expense.date}</td>
            <td><span class="category-badge category-${expense.category}">${expense.category}</span></td>
            <td>${expense.description}</td>
            <td>$${expense.amount.toFixed(2)}</td>
            <td><button class="btn-delete" onclick="deleteExpense(${expense.id})">Delete</button></td>
        `;
        tableBody.appendChild(row);
    });
    
    updateTotal();
}

function deleteExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    saveExpenses();
    renderExpenses();
}

function updateTotal() {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    totalAmountEl.textContent = total.toFixed(2);
}

document.getElementById('date').valueAsDate = new Date();
renderExpenses();
