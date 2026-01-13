import React from "react";

function ExpenseList({ expenses }) {
  return (
    <ul>
      {expenses.map((item) => (
        <li key={item.id}>
          {item.text} ({item.category})
          <span>₹{item.amount}</span>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;
