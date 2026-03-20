let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {
  const text = document.getElementById("text").value;
  const amount = +document.getElementById("amount").value;

  if (text === "" || amount === 0) return;

  const transaction = {
    id: Date.now(),
    text,
    amount
  };

  transactions.push(transaction);

  updateLocalStorage();
  displayTransactions();
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateLocalStorage();
  displayTransactions();
}

function displayTransactions() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  transactions.forEach(t => {
    const li = document.createElement("li");
    li.className = t.amount > 0 ? "income" : "expense";

    li.innerHTML = `
      ${t.text} ₹${t.amount}
      <button onclick="deleteTransaction(${t.id})">X</button>
    `;

    list.appendChild(li);
  });

  updateBalance();
}

function updateBalance() {
  const balance = transactions.reduce((acc, t) => acc + t.amount, 0);
  document.getElementById("balance").innerText = balance;
}

function updateLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Load data on start
displayTransactions();