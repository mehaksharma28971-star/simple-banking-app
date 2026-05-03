let balance = 0;

function updateBalance() {
  document.getElementById("balance").innerText = balance;
}

function addTransaction(text) {
  const li = document.createElement("li");
  li.innerText = text;
  document.getElementById("historyList").appendChild(li);
}

function deposit() {
  let amount = Number(document.getElementById("amount").value);

  if (amount <= 0) {
    alert("Enter valid amount");
    return;
  }

  balance += amount;
  updateBalance();
  addTransaction("Deposited ₹" + amount);
}

function withdraw() {
  let amount = Number(document.getElementById("amount").value);

  if (amount <= 0 || amount > balance) {
    alert("Invalid withdrawal");
    return;
  }

  balance -= amount;
  updateBalance();
  addTransaction("Withdrew ₹" + amount);
}