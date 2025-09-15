import React, { useState, useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

const AddExpense = () => {
  const { addExpense, categories } = useContext(ExpenseContext);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount) return alert("Enter amount");

    addExpense({
      amount: parseFloat(amount),
      category,
      note,
      date: new Date().toISOString(),
    });

    setAmount("");
    setNote("");
  };

  return (
    <div className="card shadow p-4 my-3">
      <h4 className="mb-3">Add New Expense</h4>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Amount</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c, i) => (
              <option key={i} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Note (optional)</label>
          <input
            type="text"
            className="form-control"
            placeholder="Add a note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Add Expense
        </button>
      </form>
    </div>
  );
};

export default AddExpense;
