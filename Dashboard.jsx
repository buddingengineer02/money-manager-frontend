import React, { useState, useEffect } from "react";
import API from "../services/api";
import AddTransaction from "./AddTransaction";
  

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [backendStatus, setBackendStatus] = useState("");

  // Fetch transactions and check backend
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await API.get("/transactions");
        setTransactions(res.data);
        setBackendStatus("Connected to backend ✅");
        console.log("Backend response:", res.data);
      } catch (err) {
        console.error("Error fetching transactions:", err);
        setBackendStatus("Failed to connect to backend ❌");
      }
    };

    fetchTransactions();
  }, []);

  const handleAddTransaction = (tx) => {
    setTransactions([...transactions, tx]);
  };

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Money Manager Dashboard</h1>

      {/* Backend connection status */}
      <p className="mb-4 font-semibold">
        Backend status: <span>{backendStatus}</span>
      </p>

      <AddTransaction onAdd={handleAddTransaction} />

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-500 text-white p-4 rounded">
          <h2>Income</h2>
          <p className="text-2xl font-bold">₹{income}</p>
        </div>

        <div className="bg-red-500 text-white p-4 rounded">
          <h2>Expense</h2>
          <p className="text-2xl font-bold">₹{expense}</p>
        </div>

        <div className="bg-blue-500 text-white p-4 rounded">
          <h2>Balance</h2>
          <p className="text-2xl font-bold">₹{income - expense}</p>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Transactions</h2>

        {transactions.length === 0 ? (
          <p className="text-gray-500">No transactions yet</p>
        ) : (
          <ul>
            {transactions.map((t, i) => (
              <li key={i} className="flex justify-between border-b py-2">
                <span>{t.category}</span>
                <span
                  className={
                    t.type === "income" ? "text-green-600" : "text-red-600"
                  }
                >
                  {t.type === "income" ? "+" : "-"}₹{t.amount}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
