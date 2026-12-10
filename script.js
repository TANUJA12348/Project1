
const form = document.getElementById("transactionForm");

const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");

const transactionList = document.getElementById("transactionList");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateDashboard() {

    let income = 0;
    let expense = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

    });

    balanceElement.innerText = "₹" + (income - expense);
    incomeElement.innerText = "₹" + income;
    expenseElement.innerText = "₹" + expense;

}

function displayTransactions() {

    transactionList.innerHTML = "";

    transactions.forEach(function(transaction) {

        const div = document.createElement("div");
        div.className = "transaction";

        const details = document.createElement("span");
        details.textContent = transaction.title + " (" + transaction.category + ")";

        const amount = document.createElement("span");

        const sign = transaction.type === "income" ? "+" : "-";
        amount.textContent = sign + "₹" + transaction.amount;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

            transactions = transactions.filter(function(item) {
                return item.id !== transaction.id;
            });

            saveData();

        });

        div.append(details, amount, deleteButton);

        transactionList.appendChild(div);

    });

}

function saveData() {

    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateDashboard();
    displayTransactions();

}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);

    if (!title || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid details");
        return;
    }

    const transaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        type: typeInput.value,
        category: categoryInput.value
    };

    transactions.push(transaction);

    saveData();

    form.reset();

});

updateDashboard();
displayTransactions();
