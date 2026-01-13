import React, { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseChart from "./components/ExpenseChart";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem("expenses");
    if (data) {
      setExpenses(JSON.parse(data));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const balance = expenses.reduce(
    (total, item) => total + Number(item.amount),
    0
  );

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <h2>Balance: ₹{balance}</h2>

      <ExpenseForm onAdd={addExpense} />
      <ExpenseChart expenses={expenses} />
      <ExpenseList expenses={expenses} />
    </div>
  );
}

export default App;
